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

export const RRSetRoutingPolicyLoadBalancerTargetSchema = Type.Object(
  {
    ipAddress: Type.Optional(
      Type.String({ description: 'The frontend IP address of the load balancer to health check.' }),
    ),
    ipProtocol: Type.Optional(
      Type.Union([Type.Literal('UNDEFINED'), Type.Literal('TCP'), Type.Literal('UDP')], {
        description: 'The protocol of the load balancer to health check.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#rRSetRoutingPolicyLoadBalancerTarget' })),
    loadBalancerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NONE'),
          Type.Literal('GLOBAL_L7ILB'),
          Type.Literal('REGIONAL_L4ILB'),
          Type.Literal('REGIONAL_L7ILB'),
        ],
        {
          description:
            "The type of load balancer specified by this target. This value must match the configuration of the load balancer located at the LoadBalancerTarget's IP address, port, and region. Use the following: - *regionalL4ilb*: for a regional internal passthrough Network Load Balancer. - *regionalL7ilb*: for a regional internal Application Load Balancer. - *globalL7ilb*: for a global internal Application Load Balancer. ",
        },
      ),
    ),
    networkUrl: Type.Optional(
      Type.String({
        description:
          'The fully qualified URL of the network that the load balancer is attached to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} .',
      }),
    ),
    port: Type.Optional(Type.String({ description: 'The configured port of the load balancer.' })),
    project: Type.Optional(
      Type.String({ description: 'The project ID in which the load balancer is located.' }),
    ),
    region: Type.Optional(
      Type.String({ description: 'The region in which the load balancer is located.' }),
    ),
  },
  {
    ref: 'RRSetRoutingPolicyLoadBalancerTarget',
    description: 'The configuration for an individual load balancer to health check.',
  },
)

export type RRSetRoutingPolicyLoadBalancerTarget = Static<
  typeof RRSetRoutingPolicyLoadBalancerTargetSchema
>

export const RRSetRoutingPolicyHealthCheckTargetsSchema = Type.Object(
  {
    externalEndpoints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Internet IP addresses to be health checked. The format matches the format of ResourceRecordSet.rrdata as defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1)',
      }),
    ),
    internalLoadBalancers: Type.Optional(
      Type.Array(RRSetRoutingPolicyLoadBalancerTargetSchema, {
        description: 'Configuration for internal load balancers to be health checked.',
      }),
    ),
  },
  {
    ref: 'RRSetRoutingPolicyHealthCheckTargets',
    description:
      'HealthCheckTargets describes endpoints to health-check when responding to Routing Policy queries. Only the healthy endpoints will be included in the response. Only one of internal_load_balancer and external_endpoints should be set.',
  },
)

export type RRSetRoutingPolicyHealthCheckTargets = Static<
  typeof RRSetRoutingPolicyHealthCheckTargetsSchema
>

export const RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema = Type.Object(
  {
    healthCheckedTargets: Type.Optional(RRSetRoutingPolicyHealthCheckTargetsSchema),
    kind: Type.Optional(Type.String({ default: 'dns#rRSetRoutingPolicyGeoPolicyGeoPolicyItem' })),
    location: Type.Optional(
      Type.String({
        description:
          'The geo-location granularity is a GCP region. This location string should correspond to a GCP region. e.g. "us-east1", "southamerica-east1", "asia-east1", etc.',
      }),
    ),
    rrdatas: Type.Optional(Type.Array(Type.String())),
    signatureRrdatas: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "DNSSEC generated signatures for all the rrdata within this item. If health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
      }),
    ),
  },
  {
    ref: 'RRSetRoutingPolicyGeoPolicyGeoPolicyItem',
    description: 'ResourceRecordSet data for one geo location.',
  },
)

export type RRSetRoutingPolicyGeoPolicyGeoPolicyItem = Static<
  typeof RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema
>

export const RRSetRoutingPolicyGeoPolicySchema = Type.Object(
  {
    enableFencing: Type.Optional(
      Type.Boolean({
        description:
          "Without fencing, if health check fails for all configured items in the current geo bucket, we failover to the next nearest geo bucket. With fencing, if health checking is enabled, as long as some targets in the current geo bucket are healthy, we return only the healthy targets. However, if all targets are unhealthy, we don't failover to the next nearest bucket; instead, we return all the items in the current bucket even when all targets are unhealthy.",
      }),
    ),
    items: Type.Optional(
      Type.Array(RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema, {
        description:
          'The primary geo routing configuration. If there are multiple items with the same location, an error is returned instead.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#rRSetRoutingPolicyGeoPolicy' })),
  },
  {
    ref: 'RRSetRoutingPolicyGeoPolicy',
    description:
      'Configures a RRSetRoutingPolicy that routes based on the geo location of the querying user.',
  },
)

export type RRSetRoutingPolicyGeoPolicy = Static<typeof RRSetRoutingPolicyGeoPolicySchema>

export const RRSetRoutingPolicyPrimaryBackupPolicySchema = Type.Object(
  {
    backupGeoTargets: Type.Optional(RRSetRoutingPolicyGeoPolicySchema),
    kind: Type.Optional(Type.String({ default: 'dns#rRSetRoutingPolicyPrimaryBackupPolicy' })),
    primaryTargets: Type.Optional(RRSetRoutingPolicyHealthCheckTargetsSchema),
    trickleTraffic: Type.Optional(
      Type.Number({
        description:
          'When serving state is PRIMARY, this field provides the option of sending a small percentage of the traffic to the backup targets.',
      }),
    ),
  },
  {
    ref: 'RRSetRoutingPolicyPrimaryBackupPolicy',
    description:
      'Configures a RRSetRoutingPolicy such that all queries are responded with the primary_targets if they are healthy. And if all of them are unhealthy, then we fallback to a geo localized policy.',
  },
)

export type RRSetRoutingPolicyPrimaryBackupPolicy = Static<
  typeof RRSetRoutingPolicyPrimaryBackupPolicySchema
>

export const RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema = Type.Object(
  {
    healthCheckedTargets: Type.Optional(RRSetRoutingPolicyHealthCheckTargetsSchema),
    kind: Type.Optional(Type.String({ default: 'dns#rRSetRoutingPolicyWrrPolicyWrrPolicyItem' })),
    rrdatas: Type.Optional(Type.Array(Type.String())),
    signatureRrdatas: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "DNSSEC generated signatures for all the rrdata within this item. Note that if health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
      }),
    ),
    weight: Type.Optional(
      Type.Number({
        description:
          "The weight corresponding to this WrrPolicyItem object. When multiple WrrPolicyItem objects are configured, the probability of returning an WrrPolicyItem object's data is proportional to its weight relative to the sum of weights configured for all items. This weight must be non-negative.",
      }),
    ),
  },
  {
    ref: 'RRSetRoutingPolicyWrrPolicyWrrPolicyItem',
    description: 'A routing block which contains the routing information for one WRR item.',
  },
)

export type RRSetRoutingPolicyWrrPolicyWrrPolicyItem = Static<
  typeof RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema
>

export const RRSetRoutingPolicyWrrPolicySchema = Type.Object(
  {
    items: Type.Optional(Type.Array(RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema)),
    kind: Type.Optional(Type.String({ default: 'dns#rRSetRoutingPolicyWrrPolicy' })),
  },
  {
    ref: 'RRSetRoutingPolicyWrrPolicy',
    description: 'Configures a RRSetRoutingPolicy that routes in a weighted round robin fashion.',
  },
)

export type RRSetRoutingPolicyWrrPolicy = Static<typeof RRSetRoutingPolicyWrrPolicySchema>

export const RRSetRoutingPolicySchema = Type.Object(
  {
    geo: Type.Optional(RRSetRoutingPolicyGeoPolicySchema),
    healthCheck: Type.Optional(
      Type.String({
        description:
          'The selfLink attribute of the HealthCheck resource to use for this RRSetRoutingPolicy. https://cloud.google.com/compute/docs/reference/rest/v1/healthChecks',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#rRSetRoutingPolicy' })),
    primaryBackup: Type.Optional(RRSetRoutingPolicyPrimaryBackupPolicySchema),
    wrr: Type.Optional(RRSetRoutingPolicyWrrPolicySchema),
  },
  {
    ref: 'RRSetRoutingPolicy',
    description:
      'A RRSetRoutingPolicy represents ResourceRecordSet data that is returned dynamically with the response varying based on configured properties such as geolocation or by weighted random selection.',
  },
)

export type RRSetRoutingPolicy = Static<typeof RRSetRoutingPolicySchema>

export const ResourceRecordSetSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#resourceRecordSet' })),
    name: Type.Optional(Type.String({ description: 'For example, www.example.com.' })),
    routingPolicy: Type.Optional(RRSetRoutingPolicySchema),
    rrdatas: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
      }),
    ),
    signatureRrdatas: Type.Optional(
      Type.Array(Type.String(), { description: 'As defined in RFC 4034 (section 3.2).' }),
    ),
    ttl: Type.Optional(
      Type.Integer({
        description: 'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The identifier of a supported record type. See the list of Supported DNS record types.',
      }),
    ),
  },
  { ref: 'ResourceRecordSet', description: 'A unit of data that is returned by the DNS servers.' },
)

export type ResourceRecordSet = Static<typeof ResourceRecordSetSchema>

export const ChangeSchema = Type.Object(
  {
    additions: Type.Optional(
      Type.Array(ResourceRecordSetSchema, { description: 'Which ResourceRecordSets to add?' }),
    ),
    deletions: Type.Optional(
      Type.Array(ResourceRecordSetSchema, {
        description: 'Which ResourceRecordSets to remove? Must match existing data exactly.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    isServing: Type.Optional(
      Type.Boolean({ description: 'If the DNS queries for the zone will be served.' }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#change' })),
    startTime: Type.Optional(
      Type.String({
        description:
          'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('DONE')], {
        description:
          'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
      }),
    ),
  },
  {
    ref: 'Change',
    description:
      'A Change represents a set of ResourceRecordSet additions and deletions applied atomically to a ManagedZone. ResourceRecordSets within a ManagedZone are modified by creating a new Change element in the Changes collection. In turn the Changes collection also records the past modifications to the ResourceRecordSets in a ManagedZone. The current state of the ManagedZone is the sum effect of applying all Change elements in the Changes collection in sequence.',
  },
)

export type Change = Static<typeof ChangeSchema>

export const ResponseHeaderSchema = Type.Object(
  {
    operationId: Type.Optional(
      Type.String({
        description:
          'For mutating operation requests that completed successfully. This is the client_operation_id if the client specified it, otherwise it is generated by the server (output only).',
      }),
    ),
  },
  { ref: 'ResponseHeader', description: 'Elements common to every response.' },
)

export type ResponseHeader = Static<typeof ResponseHeaderSchema>

export const ChangesListResponseSchema = Type.Object(
  {
    changes: Type.Optional(Type.Array(ChangeSchema, { description: 'The requested changes.' })),
    header: Type.Optional(ResponseHeaderSchema),
    kind: Type.Optional(
      Type.String({ description: 'Type of resource.', default: 'dns#changesListResponse' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a "snapshot" of collections larger than the maximum page size.',
      }),
    ),
  },
  {
    ref: 'ChangesListResponse',
    description:
      'The response to a request to enumerate Changes to a ResourceRecordSets collection.',
  },
)

export type ChangesListResponse = Static<typeof ChangesListResponseSchema>

export const DnsKeyDigestSchema = Type.Object(
  {
    digest: Type.Optional(
      Type.String({
        description:
          'The base-16 encoded bytes of this digest. Suitable for use in a DS resource record.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('SHA1'), Type.Literal('SHA256'), Type.Literal('SHA384')], {
        description: 'Specifies the algorithm used to calculate this digest.',
      }),
    ),
  },
  { ref: 'DnsKeyDigest' },
)

export type DnsKeyDigest = Static<typeof DnsKeyDigestSchema>

export const DnsKeySchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('RSASHA1'),
          Type.Literal('RSASHA256'),
          Type.Literal('RSASHA512'),
          Type.Literal('ECDSAP256SHA256'),
          Type.Literal('ECDSAP384SHA384'),
        ],
        {
          description:
            'String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time.',
        },
      ),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.",
      }),
    ),
    digests: Type.Optional(
      Type.Array(DnsKeyDigestSchema, {
        description:
          'Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    isActive: Type.Optional(
      Type.Boolean({
        description:
          'Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.',
      }),
    ),
    keyLength: Type.Optional(
      Type.Integer({
        description: 'Length of the key in bits. Specified at creation time, and then immutable.',
      }),
    ),
    keyTag: Type.Optional(
      Type.Integer({
        description:
          "The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.",
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#dnsKey' })),
    publicKey: Type.Optional(
      Type.String({ description: 'Base64 encoded public half of this key. Output only.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('KEY_SIGNING'), Type.Literal('ZONE_SIGNING')], {
        description:
          'One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time.',
      }),
    ),
  },
  { ref: 'DnsKey', description: 'A DNSSEC key pair.' },
)

export type DnsKey = Static<typeof DnsKeySchema>

export const DnsKeySpecSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('RSASHA1'),
          Type.Literal('RSASHA256'),
          Type.Literal('RSASHA512'),
          Type.Literal('ECDSAP256SHA256'),
          Type.Literal('ECDSAP384SHA384'),
        ],
        { description: 'String mnemonic specifying the DNSSEC algorithm of this key.' },
      ),
    ),
    keyLength: Type.Optional(Type.Integer({ description: 'Length of the keys in bits.' })),
    keyType: Type.Optional(
      Type.Union([Type.Literal('KEY_SIGNING'), Type.Literal('ZONE_SIGNING')], {
        description:
          'Specifies whether this is a key signing key (KSK) or a zone signing key (ZSK). Key signing keys have the Secure Entry Point flag set and, when active, are only used to sign resource record sets of type DNSKEY. Zone signing keys do not have the Secure Entry Point flag set and are used to sign all other types of resource record sets.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#dnsKeySpec' })),
  },
  {
    ref: 'DnsKeySpec',
    description:
      'Parameters for DnsKey key generation. Used for generating initial keys for a new ManagedZone and as default when adding a new DnsKey.',
  },
)

export type DnsKeySpec = Static<typeof DnsKeySpecSchema>

export const DnsKeysListResponseSchema = Type.Object(
  {
    dnsKeys: Type.Optional(Type.Array(DnsKeySchema, { description: 'The requested resources.' })),
    header: Type.Optional(ResponseHeaderSchema),
    kind: Type.Optional(
      Type.String({ description: 'Type of resource.', default: 'dns#dnsKeysListResponse' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. In this way you can retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. There is no way to retrieve a "snapshot" of collections larger than the maximum page size.',
      }),
    ),
  },
  {
    ref: 'DnsKeysListResponse',
    description: 'The response to a request to enumerate DnsKeys in a ManagedZone.',
  },
)

export type DnsKeysListResponse = Static<typeof DnsKeysListResponseSchema>

export const ExprSchema = Type.Object(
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
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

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

export const GoogleIamV1BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { ref: 'GoogleIamV1Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type GoogleIamV1Binding = Static<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1GetPolicyOptions',
    description: 'Encapsulates settings provided to GetIamPolicy.',
  },
)

export type GoogleIamV1GetPolicyOptions = Static<typeof GoogleIamV1GetPolicyOptionsSchema>

export const GoogleIamV1GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GoogleIamV1GetPolicyOptionsSchema) },
  {
    ref: 'GoogleIamV1GetIamPolicyRequest',
    description: 'Request message for `GetIamPolicy` method.',
  },
)

export type GoogleIamV1GetIamPolicyRequest = Static<typeof GoogleIamV1GetIamPolicyRequestSchema>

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
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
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

export const ManagedZoneCloudLoggingConfigSchema = Type.Object(
  {
    enableLogging: Type.Optional(
      Type.Boolean({
        description:
          'If set, enable query logging for this ManagedZone. False by default, making logging opt-in.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#managedZoneCloudLoggingConfig' })),
  },
  {
    ref: 'ManagedZoneCloudLoggingConfig',
    description: 'Cloud Logging configurations for publicly visible zones.',
  },
)

export type ManagedZoneCloudLoggingConfig = Static<typeof ManagedZoneCloudLoggingConfigSchema>

export const ManagedZoneDnsSecConfigSchema = Type.Object(
  {
    defaultKeySpecs: Type.Optional(
      Type.Array(DnsKeySpecSchema, {
        description:
          'Specifies parameters for generating initial DnsKeys for this ManagedZone. Can only be changed while the state is OFF.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#managedZoneDnsSecConfig' })),
    nonExistence: Type.Optional(
      Type.Union([Type.Literal('NSEC'), Type.Literal('NSEC3')], {
        description:
          'Specifies the mechanism for authenticated denial-of-existence responses. Can only be changed while the state is OFF.',
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('OFF'), Type.Literal('ON'), Type.Literal('TRANSFER')], {
        description: 'Specifies whether DNSSEC is enabled, and what mode it is in.',
      }),
    ),
  },
  { ref: 'ManagedZoneDnsSecConfig' },
)

export type ManagedZoneDnsSecConfig = Static<typeof ManagedZoneDnsSecConfigSchema>

export const ManagedZoneForwardingConfigNameServerTargetSchema = Type.Object(
  {
    forwardingPath: Type.Optional(
      Type.Union([Type.Literal('DEFAULT'), Type.Literal('PRIVATE')], {
        description:
          'Forwarding path for this NameServerTarget. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on IP address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
      }),
    ),
    ipv4Address: Type.Optional(
      Type.String({ description: 'IPv4 address of a target name server.' }),
    ),
    ipv6Address: Type.Optional(
      Type.String({
        description:
          'IPv6 address of a target name server. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ default: 'dns#managedZoneForwardingConfigNameServerTarget' }),
    ),
  },
  { ref: 'ManagedZoneForwardingConfigNameServerTarget' },
)

export type ManagedZoneForwardingConfigNameServerTarget = Static<
  typeof ManagedZoneForwardingConfigNameServerTargetSchema
>

export const ManagedZoneForwardingConfigSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#managedZoneForwardingConfig' })),
    targetNameServers: Type.Optional(
      Type.Array(ManagedZoneForwardingConfigNameServerTargetSchema, {
        description:
          'List of target name servers to forward to. Cloud DNS selects the best available name server if more than one target is given.',
      }),
    ),
  },
  { ref: 'ManagedZoneForwardingConfig' },
)

export type ManagedZoneForwardingConfig = Static<typeof ManagedZoneForwardingConfigSchema>

export const ManagedZonePeeringConfigTargetNetworkSchema = Type.Object(
  {
    deactivateTime: Type.Optional(
      Type.String({
        description:
          'The time at which the zone was deactivated, in RFC 3339 date-time format. An empty string indicates that the peering connection is active. The producer network can deactivate a zone. The zone is automatically deactivated if the producer network that the zone targeted is deleted. Output only.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#managedZonePeeringConfigTargetNetwork' })),
    networkUrl: Type.Optional(
      Type.String({
        description:
          'The fully qualified URL of the VPC network to forward queries to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      }),
    ),
  },
  { ref: 'ManagedZonePeeringConfigTargetNetwork' },
)

export type ManagedZonePeeringConfigTargetNetwork = Static<
  typeof ManagedZonePeeringConfigTargetNetworkSchema
>

export const ManagedZonePeeringConfigSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#managedZonePeeringConfig' })),
    targetNetwork: Type.Optional(ManagedZonePeeringConfigTargetNetworkSchema),
  },
  { ref: 'ManagedZonePeeringConfig' },
)

export type ManagedZonePeeringConfig = Static<typeof ManagedZonePeeringConfigSchema>

export const ManagedZonePrivateVisibilityConfigGKEClusterSchema = Type.Object(
  {
    gkeClusterName: Type.Optional(
      Type.String({
        description:
          'The resource name of the cluster to bind this ManagedZone to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
      }),
    ),
    kind: Type.Optional(
      Type.String({ default: 'dns#managedZonePrivateVisibilityConfigGKECluster' }),
    ),
  },
  { ref: 'ManagedZonePrivateVisibilityConfigGKECluster' },
)

export type ManagedZonePrivateVisibilityConfigGKECluster = Static<
  typeof ManagedZonePrivateVisibilityConfigGKEClusterSchema
>

export const ManagedZonePrivateVisibilityConfigNetworkSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#managedZonePrivateVisibilityConfigNetwork' })),
    networkUrl: Type.Optional(
      Type.String({
        description:
          'The fully qualified URL of the VPC network to bind to. Format this URL like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      }),
    ),
  },
  { ref: 'ManagedZonePrivateVisibilityConfigNetwork' },
)

export type ManagedZonePrivateVisibilityConfigNetwork = Static<
  typeof ManagedZonePrivateVisibilityConfigNetworkSchema
>

export const ManagedZonePrivateVisibilityConfigSchema = Type.Object(
  {
    gkeClusters: Type.Optional(
      Type.Array(ManagedZonePrivateVisibilityConfigGKEClusterSchema, {
        description: 'The list of Google Kubernetes Engine clusters that can see this zone.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#managedZonePrivateVisibilityConfig' })),
    networks: Type.Optional(
      Type.Array(ManagedZonePrivateVisibilityConfigNetworkSchema, {
        description: 'The list of VPC networks that can see this zone.',
      }),
    ),
  },
  { ref: 'ManagedZonePrivateVisibilityConfig' },
)

export type ManagedZonePrivateVisibilityConfig = Static<
  typeof ManagedZonePrivateVisibilityConfigSchema
>

export const ManagedZoneReverseLookupConfigSchema = Type.Object(
  { kind: Type.Optional(Type.String({ default: 'dns#managedZoneReverseLookupConfig' })) },
  { ref: 'ManagedZoneReverseLookupConfig' },
)

export type ManagedZoneReverseLookupConfig = Static<typeof ManagedZoneReverseLookupConfigSchema>

export const ManagedZoneServiceDirectoryConfigNamespaceSchema = Type.Object(
  {
    deletionTime: Type.Optional(
      Type.String({
        description:
          'The time that the namespace backing this zone was deleted; an empty string if it still exists. This is in RFC3339 text format. Output only.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#managedZoneServiceDirectoryConfigNamespace' })),
    namespaceUrl: Type.Optional(
      Type.String({
        description:
          'The fully qualified URL of the namespace associated with the zone. Format must be https://servicedirectory.googleapis.com/v1/projects/{project}/locations/{location}/namespaces/{namespace}',
      }),
    ),
  },
  { ref: 'ManagedZoneServiceDirectoryConfigNamespace' },
)

export type ManagedZoneServiceDirectoryConfigNamespace = Static<
  typeof ManagedZoneServiceDirectoryConfigNamespaceSchema
>

export const ManagedZoneServiceDirectoryConfigSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#managedZoneServiceDirectoryConfig' })),
    namespace: Type.Optional(ManagedZoneServiceDirectoryConfigNamespaceSchema),
  },
  {
    ref: 'ManagedZoneServiceDirectoryConfig',
    description: 'Contains information about Service Directory-backed zones.',
  },
)

export type ManagedZoneServiceDirectoryConfig = Static<
  typeof ManagedZoneServiceDirectoryConfigSchema
>

export const ManagedZoneSchema = Type.Object(
  {
    cloudLoggingConfig: Type.Optional(ManagedZoneCloudLoggingConfigSchema),
    creationTime: Type.Optional(
      Type.String({
        description:
          'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
      }),
    ),
    dnsName: Type.Optional(
      Type.String({
        description: 'The DNS name of this managed zone, for instance "example.com.".',
      }),
    ),
    dnssecConfig: Type.Optional(ManagedZoneDnsSecConfigSchema),
    forwardingConfig: Type.Optional(ManagedZoneForwardingConfigSchema),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the resource; defined by the server (output only)',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#managedZone' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'User labels.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
      }),
    ),
    nameServerSet: Type.Optional(
      Type.String({
        description:
          'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
      }),
    ),
    nameServers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
      }),
    ),
    peeringConfig: Type.Optional(ManagedZonePeeringConfigSchema),
    privateVisibilityConfig: Type.Optional(ManagedZonePrivateVisibilityConfigSchema),
    reverseLookupConfig: Type.Optional(ManagedZoneReverseLookupConfigSchema),
    serviceDirectoryConfig: Type.Optional(ManagedZoneServiceDirectoryConfigSchema),
    visibility: Type.Optional(
      Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE')], {
        description:
          "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
      }),
    ),
  },
  {
    ref: 'ManagedZone',
    description:
      'A zone is a subtree of the DNS namespace under one administrative responsibility. A ManagedZone is a resource that represents a DNS zone hosted by the Cloud DNS service.',
  },
)

export type ManagedZone = Static<typeof ManagedZoneSchema>

export const OperationDnsKeyContextSchema = Type.Object(
  { newValue: Type.Optional(DnsKeySchema), oldValue: Type.Optional(DnsKeySchema) },
  { ref: 'OperationDnsKeyContext' },
)

export type OperationDnsKeyContext = Static<typeof OperationDnsKeyContextSchema>

export const OperationManagedZoneContextSchema = Type.Object(
  { newValue: Type.Optional(ManagedZoneSchema), oldValue: Type.Optional(ManagedZoneSchema) },
  { ref: 'OperationManagedZoneContext' },
)

export type OperationManagedZoneContext = Static<typeof OperationManagedZoneContextSchema>

export const OperationSchema = Type.Object(
  {
    dnsKeyContext: Type.Optional(OperationDnsKeyContextSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the resource. This is the client_operation_id if the client specified it when the mutation was initiated, otherwise, it is generated by the server. The name must be 1-63 characters long and match the regular expression [-a-z0-9]? (output only)',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#operation' })),
    startTime: Type.Optional(
      Type.String({
        description:
          'The time that this operation was started by the server. This is in RFC3339 text format (output only).',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('DONE')], {
        description:
          'Status of the operation. Can be one of the following: "PENDING" or "DONE" (output only). A status of "DONE" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of the operation. Operations include insert, update, and delete (output only).',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'User who requested the operation, for example: user@example.com. cloud-dns-system for operations automatically done by the system. (output only)',
      }),
    ),
    zoneContext: Type.Optional(OperationManagedZoneContextSchema),
  },
  {
    ref: 'Operation',
    description:
      'An operation represents a successful mutation performed on a Cloud DNS resource. Operations provide: - An audit log of server resource mutations. - A way to recover/retry API calls in the case where the response is never received by the caller. Use the caller specified client_operation_id.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ManagedZoneOperationsListResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    kind: Type.Optional(Type.String({ default: 'dns#managedZoneOperationsListResponse' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, { description: 'The operation resources.' }),
    ),
  },
  { ref: 'ManagedZoneOperationsListResponse' },
)

export type ManagedZoneOperationsListResponse = Static<
  typeof ManagedZoneOperationsListResponseSchema
>

export const ManagedZonesListResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    kind: Type.Optional(
      Type.String({ description: 'Type of resource.', default: 'dns#managedZonesListResponse' }),
    ),
    managedZones: Type.Optional(
      Type.Array(ManagedZoneSchema, { description: 'The managed zone resources.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      }),
    ),
  },
  { ref: 'ManagedZonesListResponse' },
)

export type ManagedZonesListResponse = Static<typeof ManagedZonesListResponseSchema>

export const PolicyAlternativeNameServerConfigTargetNameServerSchema = Type.Object(
  {
    forwardingPath: Type.Optional(
      Type.Union([Type.Literal('DEFAULT'), Type.Literal('PRIVATE')], {
        description:
          'Forwarding path for this TargetNameServer. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
      }),
    ),
    ipv4Address: Type.Optional(Type.String({ description: 'IPv4 address to forward queries to.' })),
    ipv6Address: Type.Optional(
      Type.String({
        description:
          'IPv6 address to forward to. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ default: 'dns#policyAlternativeNameServerConfigTargetNameServer' }),
    ),
  },
  { ref: 'PolicyAlternativeNameServerConfigTargetNameServer' },
)

export type PolicyAlternativeNameServerConfigTargetNameServer = Static<
  typeof PolicyAlternativeNameServerConfigTargetNameServerSchema
>

export const PolicyAlternativeNameServerConfigSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#policyAlternativeNameServerConfig' })),
    targetNameServers: Type.Optional(
      Type.Array(PolicyAlternativeNameServerConfigTargetNameServerSchema, {
        description:
          'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
      }),
    ),
  },
  { ref: 'PolicyAlternativeNameServerConfig' },
)

export type PolicyAlternativeNameServerConfig = Static<
  typeof PolicyAlternativeNameServerConfigSchema
>

export const PolicyNetworkSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#policyNetwork' })),
    networkUrl: Type.Optional(
      Type.String({
        description:
          'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      }),
    ),
  },
  { ref: 'PolicyNetwork' },
)

export type PolicyNetwork = Static<typeof PolicyNetworkSchema>

export const PolicySchema = Type.Object(
  {
    alternativeNameServerConfig: Type.Optional(PolicyAlternativeNameServerConfigSchema),
    description: Type.Optional(
      Type.String({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
      }),
    ),
    enableInboundForwarding: Type.Optional(
      Type.Boolean({
        description:
          'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
      }),
    ),
    enableLogging: Type.Optional(
      Type.Boolean({
        description:
          'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#policy' })),
    name: Type.Optional(Type.String({ description: 'User-assigned name for this policy.' })),
    networks: Type.Optional(
      Type.Array(PolicyNetworkSchema, {
        description: 'List of network names specifying networks to which this policy is applied.',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'A policy is a collection of DNS rules applied to one or more Virtual Private Cloud resources.',
  },
)

export type Policy = Static<typeof PolicySchema>

export const PoliciesListResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    kind: Type.Optional(
      Type.String({ description: 'Type of resource.', default: 'dns#policiesListResponse' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      }),
    ),
    policies: Type.Optional(Type.Array(PolicySchema, { description: 'The policy resources.' })),
  },
  { ref: 'PoliciesListResponse' },
)

export type PoliciesListResponse = Static<typeof PoliciesListResponseSchema>

export const PoliciesPatchResponseSchema = Type.Object(
  { header: Type.Optional(ResponseHeaderSchema), policy: Type.Optional(PolicySchema) },
  { ref: 'PoliciesPatchResponse' },
)

export type PoliciesPatchResponse = Static<typeof PoliciesPatchResponseSchema>

export const PoliciesUpdateResponseSchema = Type.Object(
  { header: Type.Optional(ResponseHeaderSchema), policy: Type.Optional(PolicySchema) },
  { ref: 'PoliciesUpdateResponse' },
)

export type PoliciesUpdateResponse = Static<typeof PoliciesUpdateResponseSchema>

export const QuotaSchema = Type.Object(
  {
    dnsKeysPerManagedZone: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of DnsKeys per ManagedZone.' }),
    ),
    gkeClustersPerManagedZone: Type.Optional(
      Type.Integer({
        description:
          'Maximum allowed number of GKE clusters to which a privately scoped zone can be attached.',
      }),
    ),
    gkeClustersPerPolicy: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of GKE clusters per policy.' }),
    ),
    gkeClustersPerResponsePolicy: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of GKE clusters per response policy.' }),
    ),
    itemsPerRoutingPolicy: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of items per routing policy.' }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#quota' })),
    managedZones: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of managed zones in the project.' }),
    ),
    managedZonesPerGkeCluster: Type.Optional(
      Type.Integer({
        description:
          'Maximum allowed number of managed zones which can be attached to a GKE cluster.',
      }),
    ),
    managedZonesPerNetwork: Type.Optional(
      Type.Integer({
        description: 'Maximum allowed number of managed zones which can be attached to a network.',
      }),
    ),
    nameserversPerDelegation: Type.Optional(
      Type.Integer({
        description: 'Maximum number of nameservers per delegation, meant to prevent abuse',
      }),
    ),
    networksPerManagedZone: Type.Optional(
      Type.Integer({
        description:
          'Maximum allowed number of networks to which a privately scoped zone can be attached.',
      }),
    ),
    networksPerPolicy: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of networks per policy.' }),
    ),
    networksPerResponsePolicy: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of networks per response policy.' }),
    ),
    peeringZonesPerTargetNetwork: Type.Optional(
      Type.Integer({
        description:
          'Maximum allowed number of consumer peering zones per target network owned by this producer project',
      }),
    ),
    policies: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of policies per project.' }),
    ),
    resourceRecordsPerRrset: Type.Optional(
      Type.Integer({
        description: 'Maximum allowed number of ResourceRecords per ResourceRecordSet.',
      }),
    ),
    responsePolicies: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of response policies per project.' }),
    ),
    responsePolicyRulesPerResponsePolicy: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of rules per response policy.' }),
    ),
    rrsetAdditionsPerChange: Type.Optional(
      Type.Integer({
        description:
          'Maximum allowed number of ResourceRecordSets to add per ChangesCreateRequest.',
      }),
    ),
    rrsetDeletionsPerChange: Type.Optional(
      Type.Integer({
        description:
          'Maximum allowed number of ResourceRecordSets to delete per ChangesCreateRequest.',
      }),
    ),
    rrsetsPerManagedZone: Type.Optional(
      Type.Integer({
        description: 'Maximum allowed number of ResourceRecordSets per zone in the project.',
      }),
    ),
    targetNameServersPerManagedZone: Type.Optional(
      Type.Integer({
        description: 'Maximum allowed number of target name servers per managed forwarding zone.',
      }),
    ),
    targetNameServersPerPolicy: Type.Optional(
      Type.Integer({
        description: 'Maximum allowed number of alternative target name servers per policy.',
      }),
    ),
    totalRrdataSizePerChange: Type.Optional(
      Type.Integer({
        description: 'Maximum allowed size for total rrdata in one ChangesCreateRequest in bytes.',
      }),
    ),
    whitelistedKeySpecs: Type.Optional(
      Type.Array(DnsKeySpecSchema, {
        description: 'DNSSEC algorithm and key length types that can be used for DnsKeys.',
      }),
    ),
  },
  { ref: 'Quota', description: 'Limits associated with a Project.' },
)

export type Quota = Static<typeof QuotaSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'User assigned unique identifier for the resource (output only).',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#project' })),
    number: Type.Optional(
      Type.String({
        description:
          'Unique numeric identifier for the resource; defined by the server (output only).',
      }),
    ),
    quota: Type.Optional(QuotaSchema),
  },
  {
    ref: 'Project',
    description:
      'A project resource. The project is a top level container for resources including Cloud DNS ManagedZones. Projects can be created only in the APIs console. Next tag: 7.',
  },
)

export type Project = Static<typeof ProjectSchema>

export const ResourceRecordSetsListResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    kind: Type.Optional(
      Type.String({
        description: 'Type of resource.',
        default: 'dns#resourceRecordSetsListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even larger collections, one page at a time. However, if the collection changes between paginated list requests, the set of elements returned is an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      }),
    ),
    rrsets: Type.Optional(
      Type.Array(ResourceRecordSetSchema, { description: 'The resource record set resources.' }),
    ),
  },
  { ref: 'ResourceRecordSetsListResponse' },
)

export type ResourceRecordSetsListResponse = Static<typeof ResourceRecordSetsListResponseSchema>

export const ResponsePolicyGKEClusterSchema = Type.Object(
  {
    gkeClusterName: Type.Optional(
      Type.String({
        description:
          'The resource name of the cluster to bind this response policy to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#responsePolicyGKECluster' })),
  },
  { ref: 'ResponsePolicyGKECluster' },
)

export type ResponsePolicyGKECluster = Static<typeof ResponsePolicyGKEClusterSchema>

export const ResponsePolicyNetworkSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ default: 'dns#responsePolicyNetwork' })),
    networkUrl: Type.Optional(
      Type.String({
        description:
          'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      }),
    ),
  },
  { ref: 'ResponsePolicyNetwork' },
)

export type ResponsePolicyNetwork = Static<typeof ResponsePolicyNetworkSchema>

export const ResponsePolicySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'User-provided description for this Response Policy.' }),
    ),
    gkeClusters: Type.Optional(
      Type.Array(ResponsePolicyGKEClusterSchema, {
        description:
          'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#responsePolicy' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'User labels.' }),
    ),
    networks: Type.Optional(
      Type.Array(ResponsePolicyNetworkSchema, {
        description: 'List of network names specifying networks to which this policy is applied.',
      }),
    ),
    responsePolicyName: Type.Optional(
      Type.String({ description: 'User assigned name for this Response Policy.' }),
    ),
  },
  {
    ref: 'ResponsePolicy',
    description:
      'A Response Policy is a collection of selectors that apply to queries made against one or more Virtual Private Cloud networks.',
  },
)

export type ResponsePolicy = Static<typeof ResponsePolicySchema>

export const ResponsePoliciesListResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that more results exist following your last page of results in pagination order. To fetch them, make another list request by using this value as your page token. This lets you view the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      }),
    ),
    responsePolicies: Type.Optional(
      Type.Array(ResponsePolicySchema, { description: 'The Response Policy resources.' }),
    ),
  },
  { ref: 'ResponsePoliciesListResponse' },
)

export type ResponsePoliciesListResponse = Static<typeof ResponsePoliciesListResponseSchema>

export const ResponsePoliciesPatchResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    responsePolicy: Type.Optional(ResponsePolicySchema),
  },
  { ref: 'ResponsePoliciesPatchResponse' },
)

export type ResponsePoliciesPatchResponse = Static<typeof ResponsePoliciesPatchResponseSchema>

export const ResponsePoliciesUpdateResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    responsePolicy: Type.Optional(ResponsePolicySchema),
  },
  { ref: 'ResponsePoliciesUpdateResponse' },
)

export type ResponsePoliciesUpdateResponse = Static<typeof ResponsePoliciesUpdateResponseSchema>

export const ResponsePolicyRuleLocalDataSchema = Type.Object(
  {
    localDatas: Type.Optional(
      Type.Array(ResourceRecordSetSchema, {
        description:
          'All resource record sets for this selector, one per resource record type. The name must match the dns_name.',
      }),
    ),
  },
  { ref: 'ResponsePolicyRuleLocalData' },
)

export type ResponsePolicyRuleLocalData = Static<typeof ResponsePolicyRuleLocalDataSchema>

export const ResponsePolicyRuleSchema = Type.Object(
  {
    behavior: Type.Optional(
      Type.Union([Type.Literal('BEHAVIOR_UNSPECIFIED'), Type.Literal('BYPASS_RESPONSE_POLICY')], {
        description: 'Answer this query with a behavior rather than DNS data.',
      }),
    ),
    dnsName: Type.Optional(
      Type.String({
        description:
          'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
      }),
    ),
    kind: Type.Optional(Type.String({ default: 'dns#responsePolicyRule' })),
    localData: Type.Optional(ResponsePolicyRuleLocalDataSchema),
    ruleName: Type.Optional(
      Type.String({
        description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
      }),
    ),
  },
  {
    ref: 'ResponsePolicyRule',
    description:
      'A Response Policy Rule is a selector that applies its behavior to queries that match the selector. Selectors are DNS names, which may be wildcards or exact matches. Each DNS query subject to a Response Policy matches at most one ResponsePolicyRule, as identified by the dns_name field with the longest matching suffix.',
  },
)

export type ResponsePolicyRule = Static<typeof ResponsePolicyRuleSchema>

export const ResponsePolicyRulesListResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      }),
    ),
    responsePolicyRules: Type.Optional(
      Type.Array(ResponsePolicyRuleSchema, { description: 'The Response Policy Rule resources.' }),
    ),
  },
  { ref: 'ResponsePolicyRulesListResponse' },
)

export type ResponsePolicyRulesListResponse = Static<typeof ResponsePolicyRulesListResponseSchema>

export const ResponsePolicyRulesPatchResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    responsePolicyRule: Type.Optional(ResponsePolicyRuleSchema),
  },
  { ref: 'ResponsePolicyRulesPatchResponse' },
)

export type ResponsePolicyRulesPatchResponse = Static<typeof ResponsePolicyRulesPatchResponseSchema>

export const ResponsePolicyRulesUpdateResponseSchema = Type.Object(
  {
    header: Type.Optional(ResponseHeaderSchema),
    responsePolicyRule: Type.Optional(ResponsePolicyRuleSchema),
  },
  { ref: 'ResponsePolicyRulesUpdateResponse' },
)

export type ResponsePolicyRulesUpdateResponse = Static<
  typeof ResponsePolicyRulesUpdateResponseSchema
>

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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/ndev.clouddns.readonly':
          'View your DNS records hosted by Google Cloud DNS',
        'https://www.googleapis.com/auth/ndev.clouddns.readwrite':
          'View and manage your DNS records hosted by Google Cloud DNS',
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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/ndev.clouddns.readonly':
          'View your DNS records hosted by Google Cloud DNS',
        'https://www.googleapis.com/auth/ndev.clouddns.readwrite':
          'View and manage your DNS records hosted by Google Cloud DNS',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
