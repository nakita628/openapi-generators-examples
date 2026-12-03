import { t } from 'elysia'

export const RRSetRoutingPolicyLoadBalancerTargetSchema = t.Object(
  {
    ipAddress: t.Optional(
      t.String({ description: 'The frontend IP address of the load balancer to health check.' }),
    ),
    ipProtocol: t.Optional(
      t.UnionEnum(['UNDEFINED', 'TCP', 'UDP'], {
        description: 'The protocol of the load balancer to health check.',
        default: undefined,
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#rRSetRoutingPolicyLoadBalancerTarget' })),
    loadBalancerType: t.Optional(
      t.UnionEnum(['NONE', 'GLOBAL_L7ILB', 'REGIONAL_L4ILB', 'REGIONAL_L7ILB'], {
        description:
          "The type of load balancer specified by this target. This value must match the configuration of the load balancer located at the LoadBalancerTarget's IP address, port, and region. Use the following: - *regionalL4ilb*: for a regional internal passthrough Network Load Balancer. - *regionalL7ilb*: for a regional internal Application Load Balancer. - *globalL7ilb*: for a global internal Application Load Balancer. ",
        default: undefined,
      }),
    ),
    networkUrl: t.Optional(
      t.String({
        description:
          'The fully qualified URL of the network that the load balancer is attached to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} .',
      }),
    ),
    port: t.Optional(t.String({ description: 'The configured port of the load balancer.' })),
    project: t.Optional(
      t.String({ description: 'The project ID in which the load balancer is located.' }),
    ),
    region: t.Optional(
      t.String({ description: 'The region in which the load balancer is located.' }),
    ),
  },
  { description: 'The configuration for an individual load balancer to health check.' },
)

export const RRSetRoutingPolicyHealthCheckTargetsSchema = t.Object(
  {
    externalEndpoints: t.Optional(
      t.Array(t.String(), {
        description:
          'The Internet IP addresses to be health checked. The format matches the format of ResourceRecordSet.rrdata as defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1)',
      }),
    ),
    internalLoadBalancers: t.Optional(
      t.Array(RRSetRoutingPolicyLoadBalancerTargetSchema, {
        description: 'Configuration for internal load balancers to be health checked.',
      }),
    ),
  },
  {
    description:
      'HealthCheckTargets describes endpoints to health-check when responding to Routing Policy queries. Only the healthy endpoints will be included in the response. Only one of internal_load_balancer and external_endpoints should be set.',
  },
)

export const RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema = t.Object(
  {
    healthCheckedTargets: t.Optional(RRSetRoutingPolicyHealthCheckTargetsSchema),
    kind: t.Optional(t.String({ default: 'dns#rRSetRoutingPolicyGeoPolicyGeoPolicyItem' })),
    location: t.Optional(
      t.String({
        description:
          'The geo-location granularity is a GCP region. This location string should correspond to a GCP region. e.g. "us-east1", "southamerica-east1", "asia-east1", etc.',
      }),
    ),
    rrdatas: t.Optional(t.Array(t.String())),
    signatureRrdatas: t.Optional(
      t.Array(t.String(), {
        description:
          "DNSSEC generated signatures for all the rrdata within this item. If health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
      }),
    ),
  },
  { description: 'ResourceRecordSet data for one geo location.' },
)

export const RRSetRoutingPolicyGeoPolicySchema = t.Object(
  {
    enableFencing: t.Optional(
      t.Boolean({
        description:
          "Without fencing, if health check fails for all configured items in the current geo bucket, we failover to the next nearest geo bucket. With fencing, if health checking is enabled, as long as some targets in the current geo bucket are healthy, we return only the healthy targets. However, if all targets are unhealthy, we don't failover to the next nearest bucket; instead, we return all the items in the current bucket even when all targets are unhealthy.",
      }),
    ),
    items: t.Optional(
      t.Array(RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema, {
        description:
          'The primary geo routing configuration. If there are multiple items with the same location, an error is returned instead.',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#rRSetRoutingPolicyGeoPolicy' })),
  },
  {
    description:
      'Configures a RRSetRoutingPolicy that routes based on the geo location of the querying user.',
  },
)

export const RRSetRoutingPolicyPrimaryBackupPolicySchema = t.Object(
  {
    backupGeoTargets: t.Optional(RRSetRoutingPolicyGeoPolicySchema),
    kind: t.Optional(t.String({ default: 'dns#rRSetRoutingPolicyPrimaryBackupPolicy' })),
    primaryTargets: t.Optional(RRSetRoutingPolicyHealthCheckTargetsSchema),
    trickleTraffic: t.Optional(
      t.Number({
        format: 'double',
        description:
          'When serving state is PRIMARY, this field provides the option of sending a small percentage of the traffic to the backup targets.',
      }),
    ),
  },
  {
    description:
      'Configures a RRSetRoutingPolicy such that all queries are responded with the primary_targets if they are healthy. And if all of them are unhealthy, then we fallback to a geo localized policy.',
  },
)

export const RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema = t.Object(
  {
    healthCheckedTargets: t.Optional(RRSetRoutingPolicyHealthCheckTargetsSchema),
    kind: t.Optional(t.String({ default: 'dns#rRSetRoutingPolicyWrrPolicyWrrPolicyItem' })),
    rrdatas: t.Optional(t.Array(t.String())),
    signatureRrdatas: t.Optional(
      t.Array(t.String(), {
        description:
          "DNSSEC generated signatures for all the rrdata within this item. Note that if health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
      }),
    ),
    weight: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The weight corresponding to this WrrPolicyItem object. When multiple WrrPolicyItem objects are configured, the probability of returning an WrrPolicyItem object's data is proportional to its weight relative to the sum of weights configured for all items. This weight must be non-negative.",
      }),
    ),
  },
  { description: 'A routing block which contains the routing information for one WRR item.' },
)

export const RRSetRoutingPolicyWrrPolicySchema = t.Object(
  {
    items: t.Optional(t.Array(RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema)),
    kind: t.Optional(t.String({ default: 'dns#rRSetRoutingPolicyWrrPolicy' })),
  },
  { description: 'Configures a RRSetRoutingPolicy that routes in a weighted round robin fashion.' },
)

export const RRSetRoutingPolicySchema = t.Object(
  {
    geo: t.Optional(RRSetRoutingPolicyGeoPolicySchema),
    healthCheck: t.Optional(
      t.String({
        description:
          'The selfLink attribute of the HealthCheck resource to use for this RRSetRoutingPolicy. https://cloud.google.com/compute/docs/reference/rest/v1/healthChecks',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#rRSetRoutingPolicy' })),
    primaryBackup: t.Optional(RRSetRoutingPolicyPrimaryBackupPolicySchema),
    wrr: t.Optional(RRSetRoutingPolicyWrrPolicySchema),
  },
  {
    description:
      'A RRSetRoutingPolicy represents ResourceRecordSet data that is returned dynamically with the response varying based on configured properties such as geolocation or by weighted random selection.',
  },
)

export const ResourceRecordSetSchema = t.Object(
  {
    kind: t.Optional(t.String({ default: 'dns#resourceRecordSet' })),
    name: t.Optional(t.String({ description: 'For example, www.example.com.' })),
    routingPolicy: t.Optional(RRSetRoutingPolicySchema),
    rrdatas: t.Optional(
      t.Array(t.String(), {
        description:
          'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
      }),
    ),
    signatureRrdatas: t.Optional(
      t.Array(t.String(), { description: 'As defined in RFC 4034 (section 3.2).' }),
    ),
    ttl: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The identifier of a supported record type. See the list of Supported DNS record types.',
      }),
    ),
  },
  { description: 'A unit of data that is returned by the DNS servers.' },
)

export const ChangeSchema = t.Object(
  {
    additions: t.Optional(
      t.Array(ResourceRecordSetSchema, { description: 'Which ResourceRecordSets to add?' }),
    ),
    deletions: t.Optional(
      t.Array(ResourceRecordSetSchema, {
        description: 'Which ResourceRecordSets to remove? Must match existing data exactly.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    isServing: t.Optional(
      t.Boolean({ description: 'If the DNS queries for the zone will be served.' }),
    ),
    kind: t.Optional(t.String({ default: 'dns#change' })),
    startTime: t.Optional(
      t.String({
        description:
          'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'DONE'], {
        description:
          'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A Change represents a set of ResourceRecordSet additions and deletions applied atomically to a ManagedZone. ResourceRecordSets within a ManagedZone are modified by creating a new Change element in the Changes collection. In turn the Changes collection also records the past modifications to the ResourceRecordSets in a ManagedZone. The current state of the ManagedZone is the sum effect of applying all Change elements in the Changes collection in sequence.',
  },
)

export const ResponseHeaderSchema = t.Object(
  {
    operationId: t.Optional(
      t.String({
        description:
          'For mutating operation requests that completed successfully. This is the client_operation_id if the client specified it, otherwise it is generated by the server (output only).',
      }),
    ),
  },
  { description: 'Elements common to every response.' },
)

export const ChangesListResponseSchema = t.Object(
  {
    changes: t.Optional(t.Array(ChangeSchema, { description: 'The requested changes.' })),
    header: t.Optional(ResponseHeaderSchema),
    kind: t.Optional(
      t.String({ description: 'Type of resource.', default: 'dns#changesListResponse' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a "snapshot" of collections larger than the maximum page size.',
      }),
    ),
  },
  {
    description:
      'The response to a request to enumerate Changes to a ResourceRecordSets collection.',
  },
)

export const DnsKeyDigestSchema = t.Object({
  digest: t.Optional(
    t.String({
      description:
        'The base-16 encoded bytes of this digest. Suitable for use in a DS resource record.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['SHA1', 'SHA256', 'SHA384'], {
      description: 'Specifies the algorithm used to calculate this digest.',
      default: undefined,
    }),
  ),
})

export const DnsKeySchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(['RSASHA1', 'RSASHA256', 'RSASHA512', 'ECDSAP256SHA256', 'ECDSAP384SHA384'], {
        description:
          'String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time.',
        default: undefined,
      }),
    ),
    creationTime: t.Optional(
      t.String({
        description:
          'The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.",
      }),
    ),
    digests: t.Optional(
      t.Array(DnsKeyDigestSchema, {
        description:
          'Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    isActive: t.Optional(
      t.Boolean({
        description:
          'Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.',
      }),
    ),
    keyLength: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Length of the key in bits. Specified at creation time, and then immutable.',
      }),
    ),
    keyTag: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.",
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#dnsKey' })),
    publicKey: t.Optional(
      t.String({ description: 'Base64 encoded public half of this key. Output only.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['KEY_SIGNING', 'ZONE_SIGNING'], {
        description:
          'One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time.',
        default: undefined,
      }),
    ),
  },
  { description: 'A DNSSEC key pair.' },
)

export const DnsKeySpecSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(['RSASHA1', 'RSASHA256', 'RSASHA512', 'ECDSAP256SHA256', 'ECDSAP384SHA384'], {
        description: 'String mnemonic specifying the DNSSEC algorithm of this key.',
        default: undefined,
      }),
    ),
    keyLength: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Length of the keys in bits.',
      }),
    ),
    keyType: t.Optional(
      t.UnionEnum(['KEY_SIGNING', 'ZONE_SIGNING'], {
        description:
          'Specifies whether this is a key signing key (KSK) or a zone signing key (ZSK). Key signing keys have the Secure Entry Point flag set and, when active, are only used to sign resource record sets of type DNSKEY. Zone signing keys do not have the Secure Entry Point flag set and are used to sign all other types of resource record sets.',
        default: undefined,
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#dnsKeySpec' })),
  },
  {
    description:
      'Parameters for DnsKey key generation. Used for generating initial keys for a new ManagedZone and as default when adding a new DnsKey.',
  },
)

export const DnsKeysListResponseSchema = t.Object(
  {
    dnsKeys: t.Optional(t.Array(DnsKeySchema, { description: 'The requested resources.' })),
    header: t.Optional(ResponseHeaderSchema),
    kind: t.Optional(
      t.String({ description: 'Type of resource.', default: 'dns#dnsKeysListResponse' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. In this way you can retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. There is no way to retrieve a "snapshot" of collections larger than the maximum page size.',
      }),
    ),
  },
  { description: 'The response to a request to enumerate DnsKeys in a ManagedZone.' },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const GoogleIamV1AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const GoogleIamV1AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const GoogleIamV1GetPolicyOptionsSchema = t.Object(
  {
    requestedPolicyVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export const GoogleIamV1GetIamPolicyRequestSchema = t.Object(
  { options: t.Optional(GoogleIamV1GetPolicyOptionsSchema) },
  { description: 'Request message for `GetIamPolicy` method.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(GoogleIamV1PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const ManagedZoneCloudLoggingConfigSchema = t.Object(
  {
    enableLogging: t.Optional(
      t.Boolean({
        description:
          'If set, enable query logging for this ManagedZone. False by default, making logging opt-in.',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#managedZoneCloudLoggingConfig' })),
  },
  { description: 'Cloud Logging configurations for publicly visible zones.' },
)

export const ManagedZoneDnsSecConfigSchema = t.Object({
  defaultKeySpecs: t.Optional(
    t.Array(DnsKeySpecSchema, {
      description:
        'Specifies parameters for generating initial DnsKeys for this ManagedZone. Can only be changed while the state is OFF.',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#managedZoneDnsSecConfig' })),
  nonExistence: t.Optional(
    t.UnionEnum(['NSEC', 'NSEC3'], {
      description:
        'Specifies the mechanism for authenticated denial-of-existence responses. Can only be changed while the state is OFF.',
      default: undefined,
    }),
  ),
  state: t.Optional(
    t.UnionEnum(['OFF', 'ON', 'TRANSFER'], {
      description: 'Specifies whether DNSSEC is enabled, and what mode it is in.',
      default: undefined,
    }),
  ),
})

export const ManagedZoneForwardingConfigNameServerTargetSchema = t.Object({
  forwardingPath: t.Optional(
    t.UnionEnum(['DEFAULT', 'PRIVATE'], {
      description:
        'Forwarding path for this NameServerTarget. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on IP address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
      default: undefined,
    }),
  ),
  ipv4Address: t.Optional(t.String({ description: 'IPv4 address of a target name server.' })),
  ipv6Address: t.Optional(
    t.String({
      description:
        'IPv6 address of a target name server. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#managedZoneForwardingConfigNameServerTarget' })),
})

export const ManagedZoneForwardingConfigSchema = t.Object({
  kind: t.Optional(t.String({ default: 'dns#managedZoneForwardingConfig' })),
  targetNameServers: t.Optional(
    t.Array(ManagedZoneForwardingConfigNameServerTargetSchema, {
      description:
        'List of target name servers to forward to. Cloud DNS selects the best available name server if more than one target is given.',
    }),
  ),
})

export const ManagedZonePeeringConfigTargetNetworkSchema = t.Object({
  deactivateTime: t.Optional(
    t.String({
      description:
        'The time at which the zone was deactivated, in RFC 3339 date-time format. An empty string indicates that the peering connection is active. The producer network can deactivate a zone. The zone is automatically deactivated if the producer network that the zone targeted is deleted. Output only.',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#managedZonePeeringConfigTargetNetwork' })),
  networkUrl: t.Optional(
    t.String({
      description:
        'The fully qualified URL of the VPC network to forward queries to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export const ManagedZonePeeringConfigSchema = t.Object({
  kind: t.Optional(t.String({ default: 'dns#managedZonePeeringConfig' })),
  targetNetwork: t.Optional(ManagedZonePeeringConfigTargetNetworkSchema),
})

export const ManagedZonePrivateVisibilityConfigGKEClusterSchema = t.Object({
  gkeClusterName: t.Optional(
    t.String({
      description:
        'The resource name of the cluster to bind this ManagedZone to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#managedZonePrivateVisibilityConfigGKECluster' })),
})

export const ManagedZonePrivateVisibilityConfigNetworkSchema = t.Object({
  kind: t.Optional(t.String({ default: 'dns#managedZonePrivateVisibilityConfigNetwork' })),
  networkUrl: t.Optional(
    t.String({
      description:
        'The fully qualified URL of the VPC network to bind to. Format this URL like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export const ManagedZonePrivateVisibilityConfigSchema = t.Object({
  gkeClusters: t.Optional(
    t.Array(ManagedZonePrivateVisibilityConfigGKEClusterSchema, {
      description: 'The list of Google Kubernetes Engine clusters that can see this zone.',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#managedZonePrivateVisibilityConfig' })),
  networks: t.Optional(
    t.Array(ManagedZonePrivateVisibilityConfigNetworkSchema, {
      description: 'The list of VPC networks that can see this zone.',
    }),
  ),
})

export const ManagedZoneReverseLookupConfigSchema = t.Object({
  kind: t.Optional(t.String({ default: 'dns#managedZoneReverseLookupConfig' })),
})

export const ManagedZoneServiceDirectoryConfigNamespaceSchema = t.Object({
  deletionTime: t.Optional(
    t.String({
      description:
        'The time that the namespace backing this zone was deleted; an empty string if it still exists. This is in RFC3339 text format. Output only.',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#managedZoneServiceDirectoryConfigNamespace' })),
  namespaceUrl: t.Optional(
    t.String({
      description:
        'The fully qualified URL of the namespace associated with the zone. Format must be https://servicedirectory.googleapis.com/v1/projects/{project}/locations/{location}/namespaces/{namespace}',
    }),
  ),
})

export const ManagedZoneServiceDirectoryConfigSchema = t.Object(
  {
    kind: t.Optional(t.String({ default: 'dns#managedZoneServiceDirectoryConfig' })),
    namespace: t.Optional(ManagedZoneServiceDirectoryConfigNamespaceSchema),
  },
  { description: 'Contains information about Service Directory-backed zones.' },
)

export const ManagedZoneSchema = t.Object(
  {
    cloudLoggingConfig: t.Optional(ManagedZoneCloudLoggingConfigSchema),
    creationTime: t.Optional(
      t.String({
        description:
          'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
      }),
    ),
    dnsName: t.Optional(
      t.String({ description: 'The DNS name of this managed zone, for instance "example.com.".' }),
    ),
    dnssecConfig: t.Optional(ManagedZoneDnsSecConfigSchema),
    forwardingConfig: t.Optional(ManagedZoneForwardingConfigSchema),
    id: t.Optional(
      t.String({
        description: 'Unique identifier for the resource; defined by the server (output only)',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#managedZone' })),
    labels: t.Optional(t.Record(t.String(), t.String(), { description: 'User labels.' })),
    name: t.Optional(
      t.String({
        description:
          'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
      }),
    ),
    nameServerSet: t.Optional(
      t.String({
        description:
          'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
      }),
    ),
    nameServers: t.Optional(
      t.Array(t.String(), {
        description:
          'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
      }),
    ),
    peeringConfig: t.Optional(ManagedZonePeeringConfigSchema),
    privateVisibilityConfig: t.Optional(ManagedZonePrivateVisibilityConfigSchema),
    reverseLookupConfig: t.Optional(ManagedZoneReverseLookupConfigSchema),
    serviceDirectoryConfig: t.Optional(ManagedZoneServiceDirectoryConfigSchema),
    visibility: t.Optional(
      t.UnionEnum(['PUBLIC', 'PRIVATE'], {
        description:
          "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A zone is a subtree of the DNS namespace under one administrative responsibility. A ManagedZone is a resource that represents a DNS zone hosted by the Cloud DNS service.',
  },
)

export const OperationDnsKeyContextSchema = t.Object({
  newValue: t.Optional(DnsKeySchema),
  oldValue: t.Optional(DnsKeySchema),
})

export const OperationManagedZoneContextSchema = t.Object({
  newValue: t.Optional(ManagedZoneSchema),
  oldValue: t.Optional(ManagedZoneSchema),
})

export const OperationSchema = t.Object(
  {
    dnsKeyContext: t.Optional(OperationDnsKeyContextSchema),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier for the resource. This is the client_operation_id if the client specified it when the mutation was initiated, otherwise, it is generated by the server. The name must be 1-63 characters long and match the regular expression [-a-z0-9]? (output only)',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#operation' })),
    startTime: t.Optional(
      t.String({
        description:
          'The time that this operation was started by the server. This is in RFC3339 text format (output only).',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'DONE'], {
        description:
          'Status of the operation. Can be one of the following: "PENDING" or "DONE" (output only). A status of "DONE" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Type of the operation. Operations include insert, update, and delete (output only).',
      }),
    ),
    user: t.Optional(
      t.String({
        description:
          'User who requested the operation, for example: user@example.com. cloud-dns-system for operations automatically done by the system. (output only)',
      }),
    ),
    zoneContext: t.Optional(OperationManagedZoneContextSchema),
  },
  {
    description:
      'An operation represents a successful mutation performed on a Cloud DNS resource. Operations provide: - An audit log of server resource mutations. - A way to recover/retry API calls in the case where the response is never received by the caller. Use the caller specified client_operation_id.',
  },
)

export const ManagedZoneOperationsListResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  kind: t.Optional(t.String({ default: 'dns#managedZoneOperationsListResponse' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  operations: t.Optional(t.Array(OperationSchema, { description: 'The operation resources.' })),
})

export const ManagedZonesListResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  kind: t.Optional(
    t.String({ description: 'Type of resource.', default: 'dns#managedZonesListResponse' }),
  ),
  managedZones: t.Optional(
    t.Array(ManagedZoneSchema, { description: 'The managed zone resources.' }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
})

export const PolicyAlternativeNameServerConfigTargetNameServerSchema = t.Object({
  forwardingPath: t.Optional(
    t.UnionEnum(['DEFAULT', 'PRIVATE'], {
      description:
        'Forwarding path for this TargetNameServer. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
      default: undefined,
    }),
  ),
  ipv4Address: t.Optional(t.String({ description: 'IPv4 address to forward queries to.' })),
  ipv6Address: t.Optional(
    t.String({
      description:
        'IPv6 address to forward to. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#policyAlternativeNameServerConfigTargetNameServer' })),
})

export const PolicyAlternativeNameServerConfigSchema = t.Object({
  kind: t.Optional(t.String({ default: 'dns#policyAlternativeNameServerConfig' })),
  targetNameServers: t.Optional(
    t.Array(PolicyAlternativeNameServerConfigTargetNameServerSchema, {
      description:
        'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
    }),
  ),
})

export const PolicyNetworkSchema = t.Object({
  kind: t.Optional(t.String({ default: 'dns#policyNetwork' })),
  networkUrl: t.Optional(
    t.String({
      description:
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export const PolicySchema = t.Object(
  {
    alternativeNameServerConfig: t.Optional(PolicyAlternativeNameServerConfigSchema),
    description: t.Optional(
      t.String({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
      }),
    ),
    enableInboundForwarding: t.Optional(
      t.Boolean({
        description:
          'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
      }),
    ),
    enableLogging: t.Optional(
      t.Boolean({
        description:
          'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#policy' })),
    name: t.Optional(t.String({ description: 'User-assigned name for this policy.' })),
    networks: t.Optional(
      t.Array(PolicyNetworkSchema, {
        description: 'List of network names specifying networks to which this policy is applied.',
      }),
    ),
  },
  {
    description:
      'A policy is a collection of DNS rules applied to one or more Virtual Private Cloud resources.',
  },
)

export const PoliciesListResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  kind: t.Optional(
    t.String({ description: 'Type of resource.', default: 'dns#policiesListResponse' }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  policies: t.Optional(t.Array(PolicySchema, { description: 'The policy resources.' })),
})

export const PoliciesPatchResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  policy: t.Optional(PolicySchema),
})

export const PoliciesUpdateResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  policy: t.Optional(PolicySchema),
})

export const QuotaSchema = t.Object(
  {
    dnsKeysPerManagedZone: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of DnsKeys per ManagedZone.',
      }),
    ),
    gkeClustersPerManagedZone: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum allowed number of GKE clusters to which a privately scoped zone can be attached.',
      }),
    ),
    gkeClustersPerPolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of GKE clusters per policy.',
      }),
    ),
    gkeClustersPerResponsePolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of GKE clusters per response policy.',
      }),
    ),
    itemsPerRoutingPolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of items per routing policy.',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#quota' })),
    managedZones: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of managed zones in the project.',
      }),
    ),
    managedZonesPerGkeCluster: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum allowed number of managed zones which can be attached to a GKE cluster.',
      }),
    ),
    managedZonesPerNetwork: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of managed zones which can be attached to a network.',
      }),
    ),
    nameserversPerDelegation: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of nameservers per delegation, meant to prevent abuse',
      }),
    ),
    networksPerManagedZone: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum allowed number of networks to which a privately scoped zone can be attached.',
      }),
    ),
    networksPerPolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of networks per policy.',
      }),
    ),
    networksPerResponsePolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of networks per response policy.',
      }),
    ),
    peeringZonesPerTargetNetwork: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum allowed number of consumer peering zones per target network owned by this producer project',
      }),
    ),
    policies: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of policies per project.',
      }),
    ),
    resourceRecordsPerRrset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of ResourceRecords per ResourceRecordSet.',
      }),
    ),
    responsePolicies: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of response policies per project.',
      }),
    ),
    responsePolicyRulesPerResponsePolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of rules per response policy.',
      }),
    ),
    rrsetAdditionsPerChange: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum allowed number of ResourceRecordSets to add per ChangesCreateRequest.',
      }),
    ),
    rrsetDeletionsPerChange: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum allowed number of ResourceRecordSets to delete per ChangesCreateRequest.',
      }),
    ),
    rrsetsPerManagedZone: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of ResourceRecordSets per zone in the project.',
      }),
    ),
    targetNameServersPerManagedZone: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of target name servers per managed forwarding zone.',
      }),
    ),
    targetNameServersPerPolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of alternative target name servers per policy.',
      }),
    ),
    totalRrdataSizePerChange: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed size for total rrdata in one ChangesCreateRequest in bytes.',
      }),
    ),
    whitelistedKeySpecs: t.Optional(
      t.Array(DnsKeySpecSchema, {
        description: 'DNSSEC algorithm and key length types that can be used for DnsKeys.',
      }),
    ),
  },
  { description: 'Limits associated with a Project.' },
)

export const ProjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'User assigned unique identifier for the resource (output only).' }),
    ),
    kind: t.Optional(t.String({ default: 'dns#project' })),
    number: t.Optional(
      t.String({
        description:
          'Unique numeric identifier for the resource; defined by the server (output only).',
      }),
    ),
    quota: t.Optional(QuotaSchema),
  },
  {
    description:
      'A project resource. The project is a top level container for resources including Cloud DNS ManagedZones. Projects can be created only in the APIs console. Next tag: 7.',
  },
)

export const ResourceRecordSetsListResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  kind: t.Optional(
    t.String({ description: 'Type of resource.', default: 'dns#resourceRecordSetsListResponse' }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even larger collections, one page at a time. However, if the collection changes between paginated list requests, the set of elements returned is an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  rrsets: t.Optional(
    t.Array(ResourceRecordSetSchema, { description: 'The resource record set resources.' }),
  ),
})

export const ResponsePolicyGKEClusterSchema = t.Object({
  gkeClusterName: t.Optional(
    t.String({
      description:
        'The resource name of the cluster to bind this response policy to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
    }),
  ),
  kind: t.Optional(t.String({ default: 'dns#responsePolicyGKECluster' })),
})

export const ResponsePolicyNetworkSchema = t.Object({
  kind: t.Optional(t.String({ default: 'dns#responsePolicyNetwork' })),
  networkUrl: t.Optional(
    t.String({
      description:
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export const ResponsePolicySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'User-provided description for this Response Policy.' }),
    ),
    gkeClusters: t.Optional(
      t.Array(ResponsePolicyGKEClusterSchema, {
        description:
          'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#responsePolicy' })),
    labels: t.Optional(t.Record(t.String(), t.String(), { description: 'User labels.' })),
    networks: t.Optional(
      t.Array(ResponsePolicyNetworkSchema, {
        description: 'List of network names specifying networks to which this policy is applied.',
      }),
    ),
    responsePolicyName: t.Optional(
      t.String({ description: 'User assigned name for this Response Policy.' }),
    ),
  },
  {
    description:
      'A Response Policy is a collection of selectors that apply to queries made against one or more Virtual Private Cloud networks.',
  },
)

export const ResponsePoliciesListResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The presence of this field indicates that more results exist following your last page of results in pagination order. To fetch them, make another list request by using this value as your page token. This lets you view the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  responsePolicies: t.Optional(
    t.Array(ResponsePolicySchema, { description: 'The Response Policy resources.' }),
  ),
})

export const ResponsePoliciesPatchResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  responsePolicy: t.Optional(ResponsePolicySchema),
})

export const ResponsePoliciesUpdateResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  responsePolicy: t.Optional(ResponsePolicySchema),
})

export const ResponsePolicyRuleLocalDataSchema = t.Object({
  localDatas: t.Optional(
    t.Array(ResourceRecordSetSchema, {
      description:
        'All resource record sets for this selector, one per resource record type. The name must match the dns_name.',
    }),
  ),
})

export const ResponsePolicyRuleSchema = t.Object(
  {
    behavior: t.Optional(
      t.UnionEnum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'], {
        description: 'Answer this query with a behavior rather than DNS data.',
        default: undefined,
      }),
    ),
    dnsName: t.Optional(
      t.String({
        description:
          'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
      }),
    ),
    kind: t.Optional(t.String({ default: 'dns#responsePolicyRule' })),
    localData: t.Optional(ResponsePolicyRuleLocalDataSchema),
    ruleName: t.Optional(
      t.String({
        description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
      }),
    ),
  },
  {
    description:
      'A Response Policy Rule is a selector that applies its behavior to queries that match the selector. Selectors are DNS names, which may be wildcards or exact matches. Each DNS query subject to a Response Policy matches at most one ResponsePolicyRule, as identified by the dns_name field with the longest matching suffix.',
  },
)

export const ResponsePolicyRulesListResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  responsePolicyRules: t.Optional(
    t.Array(ResponsePolicyRuleSchema, { description: 'The Response Policy Rule resources.' }),
  ),
})

export const ResponsePolicyRulesPatchResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  responsePolicyRule: t.Optional(ResponsePolicyRuleSchema),
})

export const ResponsePolicyRulesUpdateResponseSchema = t.Object({
  header: t.Optional(ResponseHeaderSchema),
  responsePolicyRule: t.Optional(ResponsePolicyRuleSchema),
})
