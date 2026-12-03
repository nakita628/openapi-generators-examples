import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RRSetRoutingPolicyLoadBalancerTargetSchema = type({
  'ipAddress?': type('string').describe(
    'The frontend IP address of the load balancer to health check.',
  ),
  'ipProtocol?': type("'UNDEFINED' | 'TCP' | 'UDP'").describe(
    'The protocol of the load balancer to health check.',
  ),
  'kind?': 'string',
  'loadBalancerType?': type(
    "'NONE' | 'GLOBAL_L7ILB' | 'REGIONAL_L4ILB' | 'REGIONAL_L7ILB'",
  ).describe(
    "The type of load balancer specified by this target. This value must match the configuration of the load balancer located at the LoadBalancerTarget's IP address, port, and region. Use the following: - *regionalL4ilb*: for a regional internal passthrough Network Load Balancer. - *regionalL7ilb*: for a regional internal Application Load Balancer. - *globalL7ilb*: for a global internal Application Load Balancer. ",
  ),
  'networkUrl?': type('string').describe(
    'The fully qualified URL of the network that the load balancer is attached to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} .',
  ),
  'port?': type('string').describe('The configured port of the load balancer.'),
  'project?': type('string').describe('The project ID in which the load balancer is located.'),
  'region?': type('string').describe('The region in which the load balancer is located.'),
}).describe('The configuration for an individual load balancer to health check.')

export type RRSetRoutingPolicyLoadBalancerTarget =
  typeof RRSetRoutingPolicyLoadBalancerTargetSchema.infer

export const RRSetRoutingPolicyHealthCheckTargetsSchema = type({
  'externalEndpoints?': type('string[]').describe(
    'The Internet IP addresses to be health checked. The format matches the format of ResourceRecordSet.rrdata as defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1)',
  ),
  'internalLoadBalancers?': type(RRSetRoutingPolicyLoadBalancerTargetSchema)
    .array()
    .describe('Configuration for internal load balancers to be health checked.'),
}).describe(
  'HealthCheckTargets describes endpoints to health-check when responding to Routing Policy queries. Only the healthy endpoints will be included in the response. Only one of internal_load_balancer and external_endpoints should be set.',
)

export type RRSetRoutingPolicyHealthCheckTargets =
  typeof RRSetRoutingPolicyHealthCheckTargetsSchema.infer

export const RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema = type({
  'healthCheckedTargets?': RRSetRoutingPolicyHealthCheckTargetsSchema.describe(
    'For A and AAAA types only. Endpoints to return in the query result only if they are healthy. These can be specified along with rrdata within this item.',
  ),
  'kind?': 'string',
  'location?': type('string').describe(
    'The geo-location granularity is a GCP region. This location string should correspond to a GCP region. e.g. "us-east1", "southamerica-east1", "asia-east1", etc.',
  ),
  'rrdatas?': 'string[]',
  'signatureRrdatas?': type('string[]').describe(
    "DNSSEC generated signatures for all the rrdata within this item. If health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
  ),
}).describe('ResourceRecordSet data for one geo location.')

export type RRSetRoutingPolicyGeoPolicyGeoPolicyItem =
  typeof RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema.infer

export const RRSetRoutingPolicyGeoPolicySchema = type({
  'enableFencing?': type('boolean').describe(
    "Without fencing, if health check fails for all configured items in the current geo bucket, we failover to the next nearest geo bucket. With fencing, if health checking is enabled, as long as some targets in the current geo bucket are healthy, we return only the healthy targets. However, if all targets are unhealthy, we don't failover to the next nearest bucket; instead, we return all the items in the current bucket even when all targets are unhealthy.",
  ),
  'items?': type(RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema)
    .array()
    .describe(
      'The primary geo routing configuration. If there are multiple items with the same location, an error is returned instead.',
    ),
  'kind?': 'string',
}).describe(
  'Configures a RRSetRoutingPolicy that routes based on the geo location of the querying user.',
)

export type RRSetRoutingPolicyGeoPolicy = typeof RRSetRoutingPolicyGeoPolicySchema.infer

export const RRSetRoutingPolicyPrimaryBackupPolicySchema = type({
  'backupGeoTargets?': RRSetRoutingPolicyGeoPolicySchema.describe(
    'Backup targets provide a regional failover policy for the otherwise global primary targets. If serving state is set to BACKUP, this policy essentially becomes a geo routing policy.',
  ),
  'kind?': 'string',
  'primaryTargets?': RRSetRoutingPolicyHealthCheckTargetsSchema.describe(
    'Endpoints that are health checked before making the routing decision. Unhealthy endpoints are omitted from the results. If all endpoints are unhealthy, we serve a response based on the backup_geo_targets.',
  ),
  'trickleTraffic?': type('number').describe(
    'When serving state is PRIMARY, this field provides the option of sending a small percentage of the traffic to the backup targets.',
  ),
}).describe(
  'Configures a RRSetRoutingPolicy such that all queries are responded with the primary_targets if they are healthy. And if all of them are unhealthy, then we fallback to a geo localized policy.',
)

export type RRSetRoutingPolicyPrimaryBackupPolicy =
  typeof RRSetRoutingPolicyPrimaryBackupPolicySchema.infer

export const RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema = type({
  'healthCheckedTargets?': RRSetRoutingPolicyHealthCheckTargetsSchema.describe(
    'Endpoints that are health checked before making the routing decision. The unhealthy endpoints are omitted from the result. If all endpoints within a bucket are unhealthy, we choose a different bucket (sampled with respect to its weight) for responding. If DNSSEC is enabled for this zone, only one of rrdata or health_checked_targets can be set.',
  ),
  'kind?': 'string',
  'rrdatas?': 'string[]',
  'signatureRrdatas?': type('string[]').describe(
    "DNSSEC generated signatures for all the rrdata within this item. Note that if health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
  ),
  'weight?': type('number').describe(
    "The weight corresponding to this WrrPolicyItem object. When multiple WrrPolicyItem objects are configured, the probability of returning an WrrPolicyItem object's data is proportional to its weight relative to the sum of weights configured for all items. This weight must be non-negative.",
  ),
}).describe('A routing block which contains the routing information for one WRR item.')

export type RRSetRoutingPolicyWrrPolicyWrrPolicyItem =
  typeof RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema.infer

export const RRSetRoutingPolicyWrrPolicySchema = type({
  'items?': type(RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema).array(),
  'kind?': 'string',
}).describe('Configures a RRSetRoutingPolicy that routes in a weighted round robin fashion.')

export type RRSetRoutingPolicyWrrPolicy = typeof RRSetRoutingPolicyWrrPolicySchema.infer

export const RRSetRoutingPolicySchema = type({
  'geo?': RRSetRoutingPolicyGeoPolicySchema,
  'healthCheck?': type('string').describe(
    'The selfLink attribute of the HealthCheck resource to use for this RRSetRoutingPolicy. https://cloud.google.com/compute/docs/reference/rest/v1/healthChecks',
  ),
  'kind?': 'string',
  'primaryBackup?': RRSetRoutingPolicyPrimaryBackupPolicySchema,
  'wrr?': RRSetRoutingPolicyWrrPolicySchema,
}).describe(
  'A RRSetRoutingPolicy represents ResourceRecordSet data that is returned dynamically with the response varying based on configured properties such as geolocation or by weighted random selection.',
)

export type RRSetRoutingPolicy = typeof RRSetRoutingPolicySchema.infer

export const ResourceRecordSetSchema = type({
  'kind?': 'string',
  'name?': type('string').describe('For example, www.example.com.'),
  'routingPolicy?': RRSetRoutingPolicySchema.describe(
    'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
  ),
  'rrdatas?': type('string[]').describe(
    'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
  ),
  'signatureRrdatas?': type('string[]').describe('As defined in RFC 4034 (section 3.2).'),
  'ttl?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
  ),
  'type?': type('string').describe(
    'The identifier of a supported record type. See the list of Supported DNS record types.',
  ),
}).describe('A unit of data that is returned by the DNS servers.')

export type ResourceRecordSet = typeof ResourceRecordSetSchema.infer

export const ChangeSchema = type({
  'additions?': type(ResourceRecordSetSchema).array().describe('Which ResourceRecordSets to add?'),
  'deletions?': type(ResourceRecordSetSchema)
    .array()
    .describe('Which ResourceRecordSets to remove? Must match existing data exactly.'),
  'id?': type('string').describe(
    'Unique identifier for the resource; defined by the server (output only).',
  ),
  'isServing?': type('boolean').describe('If the DNS queries for the zone will be served.'),
  'kind?': 'string',
  'startTime?': type('string').describe(
    'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
  ),
  'status?': type("'PENDING' | 'DONE'").describe(
    'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
  ),
}).describe(
  'A Change represents a set of ResourceRecordSet additions and deletions applied atomically to a ManagedZone. ResourceRecordSets within a ManagedZone are modified by creating a new Change element in the Changes collection. In turn the Changes collection also records the past modifications to the ResourceRecordSets in a ManagedZone. The current state of the ManagedZone is the sum effect of applying all Change elements in the Changes collection in sequence.',
)

export type Change = typeof ChangeSchema.infer

export const ResponseHeaderSchema = type({
  'operationId?': type('string').describe(
    'For mutating operation requests that completed successfully. This is the client_operation_id if the client specified it, otherwise it is generated by the server (output only).',
  ),
}).describe('Elements common to every response.')

export type ResponseHeader = typeof ResponseHeaderSchema.infer

export const ChangesListResponseSchema = type({
  'changes?': type(ChangeSchema).array().describe('The requested changes.'),
  'header?': ResponseHeaderSchema,
  'kind?': type('string').describe('Type of resource.'),
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a "snapshot" of collections larger than the maximum page size.',
  ),
}).describe('The response to a request to enumerate Changes to a ResourceRecordSets collection.')

export type ChangesListResponse = typeof ChangesListResponseSchema.infer

export const DnsKeyDigestSchema = type({
  'digest?': type('string').describe(
    'The base-16 encoded bytes of this digest. Suitable for use in a DS resource record.',
  ),
  'type?': type("'SHA1' | 'SHA256' | 'SHA384'").describe(
    'Specifies the algorithm used to calculate this digest.',
  ),
})

export type DnsKeyDigest = typeof DnsKeyDigestSchema.infer

export const DnsKeySchema = type({
  'algorithm?': type(
    "'RSASHA1' | 'RSASHA256' | 'RSASHA512' | 'ECDSAP256SHA256' | 'ECDSAP384SHA384'",
  ).describe(
    'String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time.',
  ),
  'creationTime?': type('string').describe(
    'The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.',
  ),
  'description?': type('string').describe(
    "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.",
  ),
  'digests?': type(DnsKeyDigestSchema)
    .array()
    .describe(
      'Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.',
    ),
  'id?': type('string').describe(
    'Unique identifier for the resource; defined by the server (output only).',
  ),
  'isActive?': type('boolean').describe(
    'Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.',
  ),
  'keyLength?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Length of the key in bits. Specified at creation time, and then immutable.',
  ),
  'keyTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.",
  ),
  'kind?': 'string',
  'publicKey?': type('string').describe('Base64 encoded public half of this key. Output only.'),
  'type?': type("'KEY_SIGNING' | 'ZONE_SIGNING'").describe(
    'One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time.',
  ),
}).describe('A DNSSEC key pair.')

export type DnsKey = typeof DnsKeySchema.infer

export const DnsKeySpecSchema = type({
  'algorithm?': type(
    "'RSASHA1' | 'RSASHA256' | 'RSASHA512' | 'ECDSAP256SHA256' | 'ECDSAP384SHA384'",
  ).describe('String mnemonic specifying the DNSSEC algorithm of this key.'),
  'keyLength?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Length of the keys in bits.',
  ),
  'keyType?': type("'KEY_SIGNING' | 'ZONE_SIGNING'").describe(
    'Specifies whether this is a key signing key (KSK) or a zone signing key (ZSK). Key signing keys have the Secure Entry Point flag set and, when active, are only used to sign resource record sets of type DNSKEY. Zone signing keys do not have the Secure Entry Point flag set and are used to sign all other types of resource record sets.',
  ),
  'kind?': 'string',
}).describe(
  'Parameters for DnsKey key generation. Used for generating initial keys for a new ManagedZone and as default when adding a new DnsKey.',
)

export type DnsKeySpec = typeof DnsKeySpecSchema.infer

export const DnsKeysListResponseSchema = type({
  'dnsKeys?': type(DnsKeySchema).array().describe('The requested resources.'),
  'header?': ResponseHeaderSchema,
  'kind?': type('string').describe('Type of resource.'),
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. In this way you can retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. There is no way to retrieve a "snapshot" of collections larger than the maximum page size.',
  ),
}).describe('The response to a request to enumerate DnsKeys in a ManagedZone.')

export type DnsKeysListResponse = typeof DnsKeysListResponseSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const GoogleIamV1AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type GoogleIamV1AuditLogConfig = typeof GoogleIamV1AuditLogConfigSchema.infer

export const GoogleIamV1AuditConfigSchema = type({
  'auditLogConfigs?': type(GoogleIamV1AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type GoogleIamV1AuditConfig = typeof GoogleIamV1AuditConfigSchema.infer

export const GoogleIamV1BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type GoogleIamV1Binding = typeof GoogleIamV1BindingSchema.infer

export const GoogleIamV1GetPolicyOptionsSchema = type({
  'requestedPolicyVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe('Encapsulates settings provided to GetIamPolicy.')

export type GoogleIamV1GetPolicyOptions = typeof GoogleIamV1GetPolicyOptionsSchema.infer

export const GoogleIamV1GetIamPolicyRequestSchema = type({
  'options?': GoogleIamV1GetPolicyOptionsSchema.describe(
    'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
  ),
}).describe('Request message for `GetIamPolicy` method.')

export type GoogleIamV1GetIamPolicyRequest = typeof GoogleIamV1GetIamPolicyRequestSchema.infer

export const GoogleIamV1PolicySchema = type({
  'auditConfigs?': type(GoogleIamV1AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(GoogleIamV1BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type GoogleIamV1Policy = typeof GoogleIamV1PolicySchema.infer

export const GoogleIamV1SetIamPolicyRequestSchema = type({
  'policy?': GoogleIamV1PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type GoogleIamV1SetIamPolicyRequest = typeof GoogleIamV1SetIamPolicyRequestSchema.infer

export const GoogleIamV1TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsRequest =
  typeof GoogleIamV1TestIamPermissionsRequestSchema.infer

export const GoogleIamV1TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsResponse =
  typeof GoogleIamV1TestIamPermissionsResponseSchema.infer

export const ManagedZoneCloudLoggingConfigSchema = type({
  'enableLogging?': type('boolean').describe(
    'If set, enable query logging for this ManagedZone. False by default, making logging opt-in.',
  ),
  'kind?': 'string',
}).describe('Cloud Logging configurations for publicly visible zones.')

export type ManagedZoneCloudLoggingConfig = typeof ManagedZoneCloudLoggingConfigSchema.infer

export const ManagedZoneDnsSecConfigSchema = type({
  'defaultKeySpecs?': type(DnsKeySpecSchema)
    .array()
    .describe(
      'Specifies parameters for generating initial DnsKeys for this ManagedZone. Can only be changed while the state is OFF.',
    ),
  'kind?': 'string',
  'nonExistence?': type("'NSEC' | 'NSEC3'").describe(
    'Specifies the mechanism for authenticated denial-of-existence responses. Can only be changed while the state is OFF.',
  ),
  'state?': type("'OFF' | 'ON' | 'TRANSFER'").describe(
    'Specifies whether DNSSEC is enabled, and what mode it is in.',
  ),
})

export type ManagedZoneDnsSecConfig = typeof ManagedZoneDnsSecConfigSchema.infer

export const ManagedZoneForwardingConfigNameServerTargetSchema = type({
  'forwardingPath?': type("'DEFAULT' | 'PRIVATE'").describe(
    'Forwarding path for this NameServerTarget. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on IP address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
  ),
  'ipv4Address?': type('string').describe('IPv4 address of a target name server.'),
  'ipv6Address?': type('string').describe(
    'IPv6 address of a target name server. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
  ),
  'kind?': 'string',
})

export type ManagedZoneForwardingConfigNameServerTarget =
  typeof ManagedZoneForwardingConfigNameServerTargetSchema.infer

export const ManagedZoneForwardingConfigSchema = type({
  'kind?': 'string',
  'targetNameServers?': type(ManagedZoneForwardingConfigNameServerTargetSchema)
    .array()
    .describe(
      'List of target name servers to forward to. Cloud DNS selects the best available name server if more than one target is given.',
    ),
})

export type ManagedZoneForwardingConfig = typeof ManagedZoneForwardingConfigSchema.infer

export const ManagedZonePeeringConfigTargetNetworkSchema = type({
  'deactivateTime?': type('string').describe(
    'The time at which the zone was deactivated, in RFC 3339 date-time format. An empty string indicates that the peering connection is active. The producer network can deactivate a zone. The zone is automatically deactivated if the producer network that the zone targeted is deleted. Output only.',
  ),
  'kind?': 'string',
  'networkUrl?': type('string').describe(
    'The fully qualified URL of the VPC network to forward queries to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
  ),
})

export type ManagedZonePeeringConfigTargetNetwork =
  typeof ManagedZonePeeringConfigTargetNetworkSchema.infer

export const ManagedZonePeeringConfigSchema = type({
  'kind?': 'string',
  'targetNetwork?': ManagedZonePeeringConfigTargetNetworkSchema.describe(
    'The network with which to peer.',
  ),
})

export type ManagedZonePeeringConfig = typeof ManagedZonePeeringConfigSchema.infer

export const ManagedZonePrivateVisibilityConfigGKEClusterSchema = type({
  'gkeClusterName?': type('string').describe(
    'The resource name of the cluster to bind this ManagedZone to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
  ),
  'kind?': 'string',
})

export type ManagedZonePrivateVisibilityConfigGKECluster =
  typeof ManagedZonePrivateVisibilityConfigGKEClusterSchema.infer

export const ManagedZonePrivateVisibilityConfigNetworkSchema = type({
  'kind?': 'string',
  'networkUrl?': type('string').describe(
    'The fully qualified URL of the VPC network to bind to. Format this URL like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
  ),
})

export type ManagedZonePrivateVisibilityConfigNetwork =
  typeof ManagedZonePrivateVisibilityConfigNetworkSchema.infer

export const ManagedZonePrivateVisibilityConfigSchema = type({
  'gkeClusters?': type(ManagedZonePrivateVisibilityConfigGKEClusterSchema)
    .array()
    .describe('The list of Google Kubernetes Engine clusters that can see this zone.'),
  'kind?': 'string',
  'networks?': type(ManagedZonePrivateVisibilityConfigNetworkSchema)
    .array()
    .describe('The list of VPC networks that can see this zone.'),
})

export type ManagedZonePrivateVisibilityConfig =
  typeof ManagedZonePrivateVisibilityConfigSchema.infer

export const ManagedZoneReverseLookupConfigSchema = type({ 'kind?': 'string' })

export type ManagedZoneReverseLookupConfig = typeof ManagedZoneReverseLookupConfigSchema.infer

export const ManagedZoneServiceDirectoryConfigNamespaceSchema = type({
  'deletionTime?': type('string').describe(
    'The time that the namespace backing this zone was deleted; an empty string if it still exists. This is in RFC3339 text format. Output only.',
  ),
  'kind?': 'string',
  'namespaceUrl?': type('string').describe(
    'The fully qualified URL of the namespace associated with the zone. Format must be https://servicedirectory.googleapis.com/v1/projects/{project}/locations/{location}/namespaces/{namespace}',
  ),
})

export type ManagedZoneServiceDirectoryConfigNamespace =
  typeof ManagedZoneServiceDirectoryConfigNamespaceSchema.infer

export const ManagedZoneServiceDirectoryConfigSchema = type({
  'kind?': 'string',
  'namespace?': ManagedZoneServiceDirectoryConfigNamespaceSchema.describe(
    'Contains information about the namespace associated with the zone.',
  ),
}).describe('Contains information about Service Directory-backed zones.')

export type ManagedZoneServiceDirectoryConfig = typeof ManagedZoneServiceDirectoryConfigSchema.infer

export const ManagedZoneSchema = type({
  'cloudLoggingConfig?': ManagedZoneCloudLoggingConfigSchema,
  'creationTime?': type('string').describe(
    'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
  ),
  'description?': type('string').describe(
    "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
  ),
  'dnsName?': type('string').describe(
    'The DNS name of this managed zone, for instance "example.com.".',
  ),
  'dnssecConfig?': ManagedZoneDnsSecConfigSchema.describe('DNSSEC configuration.'),
  'forwardingConfig?': ManagedZoneForwardingConfigSchema.describe(
    'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
  ),
  'id?': type('string').describe(
    'Unique identifier for the resource; defined by the server (output only)',
  ),
  'kind?': 'string',
  'labels?': type({ '[string]': 'string' }).describe('User labels.'),
  'name?': type('string').describe(
    'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
  ),
  'nameServerSet?': type('string').describe(
    'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
  ),
  'nameServers?': type('string[]').describe(
    'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
  ),
  'peeringConfig?': ManagedZonePeeringConfigSchema.describe(
    'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
  ),
  'privateVisibilityConfig?': ManagedZonePrivateVisibilityConfigSchema.describe(
    'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
  ),
  'reverseLookupConfig?': ManagedZoneReverseLookupConfigSchema.describe(
    'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
  ),
  'serviceDirectoryConfig?': ManagedZoneServiceDirectoryConfigSchema.describe(
    'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
  ),
  'visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
    "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
  ),
}).describe(
  'A zone is a subtree of the DNS namespace under one administrative responsibility. A ManagedZone is a resource that represents a DNS zone hosted by the Cloud DNS service.',
)

export type ManagedZone = typeof ManagedZoneSchema.infer

export const OperationDnsKeyContextSchema = type({
  'newValue?': DnsKeySchema.describe('The post-operation DnsKey resource.'),
  'oldValue?': DnsKeySchema.describe('The pre-operation DnsKey resource.'),
})

export type OperationDnsKeyContext = typeof OperationDnsKeyContextSchema.infer

export const OperationManagedZoneContextSchema = type({
  'newValue?': ManagedZoneSchema.describe('The post-operation ManagedZone resource.'),
  'oldValue?': ManagedZoneSchema.describe('The pre-operation ManagedZone resource.'),
})

export type OperationManagedZoneContext = typeof OperationManagedZoneContextSchema.infer

export const OperationSchema = type({
  'dnsKeyContext?': OperationDnsKeyContextSchema.describe(
    'Only populated if the operation targeted a DnsKey (output only).',
  ),
  'id?': type('string').describe(
    'Unique identifier for the resource. This is the client_operation_id if the client specified it when the mutation was initiated, otherwise, it is generated by the server. The name must be 1-63 characters long and match the regular expression [-a-z0-9]? (output only)',
  ),
  'kind?': 'string',
  'startTime?': type('string').describe(
    'The time that this operation was started by the server. This is in RFC3339 text format (output only).',
  ),
  'status?': type("'PENDING' | 'DONE'").describe(
    'Status of the operation. Can be one of the following: "PENDING" or "DONE" (output only). A status of "DONE" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
  ),
  'type?': type('string').describe(
    'Type of the operation. Operations include insert, update, and delete (output only).',
  ),
  'user?': type('string').describe(
    'User who requested the operation, for example: user@example.com. cloud-dns-system for operations automatically done by the system. (output only)',
  ),
  'zoneContext?': OperationManagedZoneContextSchema.describe(
    'Only populated if the operation targeted a ManagedZone (output only).',
  ),
}).describe(
  'An operation represents a successful mutation performed on a Cloud DNS resource. Operations provide: - An audit log of server resource mutations. - A way to recover/retry API calls in the case where the response is never received by the caller. Use the caller specified client_operation_id.',
)

export type Operation = typeof OperationSchema.infer

export const ManagedZoneOperationsListResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'kind?': 'string',
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
  ),
  'operations?': type(OperationSchema).array().describe('The operation resources.'),
})

export type ManagedZoneOperationsListResponse = typeof ManagedZoneOperationsListResponseSchema.infer

export const ManagedZonesListResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'kind?': type('string').describe('Type of resource.'),
  'managedZones?': type(ManagedZoneSchema).array().describe('The managed zone resources.'),
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
  ),
})

export type ManagedZonesListResponse = typeof ManagedZonesListResponseSchema.infer

export const PolicyAlternativeNameServerConfigTargetNameServerSchema = type({
  'forwardingPath?': type("'DEFAULT' | 'PRIVATE'").describe(
    'Forwarding path for this TargetNameServer. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
  ),
  'ipv4Address?': type('string').describe('IPv4 address to forward queries to.'),
  'ipv6Address?': type('string').describe(
    'IPv6 address to forward to. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
  ),
  'kind?': 'string',
})

export type PolicyAlternativeNameServerConfigTargetNameServer =
  typeof PolicyAlternativeNameServerConfigTargetNameServerSchema.infer

export const PolicyAlternativeNameServerConfigSchema = type({
  'kind?': 'string',
  'targetNameServers?': type(PolicyAlternativeNameServerConfigTargetNameServerSchema)
    .array()
    .describe(
      'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
    ),
})

export type PolicyAlternativeNameServerConfig = typeof PolicyAlternativeNameServerConfigSchema.infer

export const PolicyNetworkSchema = type({
  'kind?': 'string',
  'networkUrl?': type('string').describe(
    'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
  ),
})

export type PolicyNetwork = typeof PolicyNetworkSchema.infer

export const PolicySchema = type({
  'alternativeNameServerConfig?': PolicyAlternativeNameServerConfigSchema.describe(
    'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
  ),
  'description?': type('string').describe(
    "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
  ),
  'enableInboundForwarding?': type('boolean').describe(
    'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
  ),
  'enableLogging?': type('boolean').describe(
    'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
  ),
  'id?': type('string').describe(
    'Unique identifier for the resource; defined by the server (output only).',
  ),
  'kind?': 'string',
  'name?': type('string').describe('User-assigned name for this policy.'),
  'networks?': type(PolicyNetworkSchema)
    .array()
    .describe('List of network names specifying networks to which this policy is applied.'),
}).describe(
  'A policy is a collection of DNS rules applied to one or more Virtual Private Cloud resources.',
)

export type Policy = typeof PolicySchema.infer

export const PoliciesListResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'kind?': type('string').describe('Type of resource.'),
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
  ),
  'policies?': type(PolicySchema).array().describe('The policy resources.'),
})

export type PoliciesListResponse = typeof PoliciesListResponseSchema.infer

export const PoliciesPatchResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'policy?': PolicySchema,
})

export type PoliciesPatchResponse = typeof PoliciesPatchResponseSchema.infer

export const PoliciesUpdateResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'policy?': PolicySchema,
})

export type PoliciesUpdateResponse = typeof PoliciesUpdateResponseSchema.infer

export const QuotaSchema = type({
  'dnsKeysPerManagedZone?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of DnsKeys per ManagedZone.'),
  'gkeClustersPerManagedZone?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum allowed number of GKE clusters to which a privately scoped zone can be attached.',
  ),
  'gkeClustersPerPolicy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of GKE clusters per policy.'),
  'gkeClustersPerResponsePolicy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of GKE clusters per response policy.'),
  'itemsPerRoutingPolicy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of items per routing policy.'),
  'kind?': 'string',
  'managedZones?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum allowed number of managed zones in the project.',
  ),
  'managedZonesPerGkeCluster?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of managed zones which can be attached to a GKE cluster.'),
  'managedZonesPerNetwork?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of managed zones which can be attached to a network.'),
  'nameserversPerDelegation?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum number of nameservers per delegation, meant to prevent abuse'),
  'networksPerManagedZone?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum allowed number of networks to which a privately scoped zone can be attached.',
  ),
  'networksPerPolicy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of networks per policy.'),
  'networksPerResponsePolicy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of networks per response policy.'),
  'peeringZonesPerTargetNetwork?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum allowed number of consumer peering zones per target network owned by this producer project',
  ),
  'policies?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum allowed number of policies per project.',
  ),
  'resourceRecordsPerRrset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of ResourceRecords per ResourceRecordSet.'),
  'responsePolicies?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of response policies per project.'),
  'responsePolicyRulesPerResponsePolicy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of rules per response policy.'),
  'rrsetAdditionsPerChange?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of ResourceRecordSets to add per ChangesCreateRequest.'),
  'rrsetDeletionsPerChange?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of ResourceRecordSets to delete per ChangesCreateRequest.'),
  'rrsetsPerManagedZone?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of ResourceRecordSets per zone in the project.'),
  'targetNameServersPerManagedZone?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of target name servers per managed forwarding zone.'),
  'targetNameServersPerPolicy?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of alternative target name servers per policy.'),
  'totalRrdataSizePerChange?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed size for total rrdata in one ChangesCreateRequest in bytes.'),
  'whitelistedKeySpecs?': type(DnsKeySpecSchema)
    .array()
    .describe('DNSSEC algorithm and key length types that can be used for DnsKeys.'),
}).describe('Limits associated with a Project.')

export type Quota = typeof QuotaSchema.infer

export const ProjectSchema = type({
  'id?': type('string').describe('User assigned unique identifier for the resource (output only).'),
  'kind?': 'string',
  'number?': type('string').describe(
    'Unique numeric identifier for the resource; defined by the server (output only).',
  ),
  'quota?': QuotaSchema.describe('Quotas assigned to this project (output only).'),
}).describe(
  'A project resource. The project is a top level container for resources including Cloud DNS ManagedZones. Projects can be created only in the APIs console. Next tag: 7.',
)

export type Project = typeof ProjectSchema.infer

export const ResourceRecordSetsListResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'kind?': type('string').describe('Type of resource.'),
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even larger collections, one page at a time. However, if the collection changes between paginated list requests, the set of elements returned is an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
  ),
  'rrsets?': type(ResourceRecordSetSchema).array().describe('The resource record set resources.'),
})

export type ResourceRecordSetsListResponse = typeof ResourceRecordSetsListResponseSchema.infer

export const ResponsePolicyGKEClusterSchema = type({
  'gkeClusterName?': type('string').describe(
    'The resource name of the cluster to bind this response policy to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
  ),
  'kind?': 'string',
})

export type ResponsePolicyGKECluster = typeof ResponsePolicyGKEClusterSchema.infer

export const ResponsePolicyNetworkSchema = type({
  'kind?': 'string',
  'networkUrl?': type('string').describe(
    'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
  ),
})

export type ResponsePolicyNetwork = typeof ResponsePolicyNetworkSchema.infer

export const ResponsePolicySchema = type({
  'description?': type('string').describe('User-provided description for this Response Policy.'),
  'gkeClusters?': type(ResponsePolicyGKEClusterSchema)
    .array()
    .describe(
      'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
    ),
  'id?': type('string').describe(
    'Unique identifier for the resource; defined by the server (output only).',
  ),
  'kind?': 'string',
  'labels?': type({ '[string]': 'string' }).describe('User labels.'),
  'networks?': type(ResponsePolicyNetworkSchema)
    .array()
    .describe('List of network names specifying networks to which this policy is applied.'),
  'responsePolicyName?': type('string').describe('User assigned name for this Response Policy.'),
}).describe(
  'A Response Policy is a collection of selectors that apply to queries made against one or more Virtual Private Cloud networks.',
)

export type ResponsePolicy = typeof ResponsePolicySchema.infer

export const ResponsePoliciesListResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that more results exist following your last page of results in pagination order. To fetch them, make another list request by using this value as your page token. This lets you view the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
  ),
  'responsePolicies?': type(ResponsePolicySchema)
    .array()
    .describe('The Response Policy resources.'),
})

export type ResponsePoliciesListResponse = typeof ResponsePoliciesListResponseSchema.infer

export const ResponsePoliciesPatchResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'responsePolicy?': ResponsePolicySchema,
})

export type ResponsePoliciesPatchResponse = typeof ResponsePoliciesPatchResponseSchema.infer

export const ResponsePoliciesUpdateResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'responsePolicy?': ResponsePolicySchema,
})

export type ResponsePoliciesUpdateResponse = typeof ResponsePoliciesUpdateResponseSchema.infer

export const ResponsePolicyRuleLocalDataSchema = type({
  'localDatas?': type(ResourceRecordSetSchema)
    .array()
    .describe(
      'All resource record sets for this selector, one per resource record type. The name must match the dns_name.',
    ),
})

export type ResponsePolicyRuleLocalData = typeof ResponsePolicyRuleLocalDataSchema.infer

export const ResponsePolicyRuleSchema = type({
  'behavior?': type("'BEHAVIOR_UNSPECIFIED' | 'BYPASS_RESPONSE_POLICY'").describe(
    'Answer this query with a behavior rather than DNS data.',
  ),
  'dnsName?': type('string').describe(
    'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
  ),
  'kind?': 'string',
  'localData?': ResponsePolicyRuleLocalDataSchema.describe(
    'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
  ),
  'ruleName?': type('string').describe(
    'An identifier for this rule. Must be unique with the ResponsePolicy.',
  ),
}).describe(
  'A Response Policy Rule is a selector that applies its behavior to queries that match the selector. Selectors are DNS names, which may be wildcards or exact matches. Each DNS query subject to a Response Policy matches at most one ResponsePolicyRule, as identified by the dns_name field with the longest matching suffix.',
)

export type ResponsePolicyRule = typeof ResponsePolicyRuleSchema.infer

export const ResponsePolicyRulesListResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'nextPageToken?': type('string').describe(
    'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
  ),
  'responsePolicyRules?': type(ResponsePolicyRuleSchema)
    .array()
    .describe('The Response Policy Rule resources.'),
})

export type ResponsePolicyRulesListResponse = typeof ResponsePolicyRulesListResponseSchema.infer

export const ResponsePolicyRulesPatchResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'responsePolicyRule?': ResponsePolicyRuleSchema,
})

export type ResponsePolicyRulesPatchResponse = typeof ResponsePolicyRulesPatchResponseSchema.infer

export const ResponsePolicyRulesUpdateResponseSchema = type({
  'header?': ResponseHeaderSchema,
  'responsePolicyRule?': ResponsePolicyRuleSchema,
})

export type ResponsePolicyRulesUpdateResponse = typeof ResponsePolicyRulesUpdateResponseSchema.infer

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

export const getDnsV2ProjectsProjectLocationsLocationHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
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
      'dnsName?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ManagedZonesListResponseSchema['~standard'] },
})

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ManagedZoneSchema['~standard'] },
  response: { '~standard': ManagedZoneSchema['~standard'] },
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    response: { '~standard': ManagedZoneSchema['~standard'] },
  },
)

export const putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ManagedZoneSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  },
)

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ManagedZoneSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'sortBy?': "'CHANGE_SEQUENCE'",
        'sortOrder?': 'string',
      })['~standard'],
    },
    response: { '~standard': ChangesListResponseSchema['~standard'] },
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ChangeSchema['~standard'] },
    response: { '~standard': ChangeSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        managedZone: 'string',
        changeId: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    response: { '~standard': ChangeSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'digestType?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': DnsKeysListResponseSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        managedZone: 'string',
        dnsKeyId: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
        'digestType?': 'string',
      })['~standard'],
    },
    response: { '~standard': DnsKeySchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'sortBy?': "'START_TIME' | 'ID'",
      })['~standard'],
    },
    response: { '~standard': ManagedZoneOperationsListResponseSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        managedZone: 'string',
        operation: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'pageToken?': 'string',
        'type?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResourceRecordSetsListResponseSchema['~standard'] },
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', managedZone: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResourceRecordSetSchema['~standard'] },
    response: { '~standard': ResourceRecordSetSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        managedZone: 'string',
        name: 'string',
        type: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResourceRecordSetSchema['~standard'] },
  })

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        managedZone: 'string',
        name: 'string',
        type: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        managedZone: 'string',
        name: 'string',
        type: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResourceRecordSetSchema['~standard'] },
    response: { '~standard': ResourceRecordSetSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PoliciesListResponseSchema['~standard'] },
})

export const postDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': PolicySchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', policy: 'string' })['~standard'],
  },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const putDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', policy: 'string' })['~standard'],
  },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': PolicySchema['~standard'] },
  response: { '~standard': PoliciesUpdateResponseSchema['~standard'] },
})

export const deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', policy: 'string' })['~standard'],
  },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
})

export const patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', policy: 'string' })['~standard'],
  },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': PolicySchema['~standard'] },
  response: { '~standard': PoliciesPatchResponseSchema['~standard'] },
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResponsePoliciesListResponseSchema['~standard'] },
})

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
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
      'clientOperationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResponsePolicySchema['~standard'] },
  response: { '~standard': ResponsePolicySchema['~standard'] },
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', responsePolicy: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResponsePolicySchema['~standard'] },
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', responsePolicy: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResponsePolicySchema['~standard'] },
    response: { '~standard': ResponsePoliciesUpdateResponseSchema['~standard'] },
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', responsePolicy: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', responsePolicy: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResponsePolicySchema['~standard'] },
    response: { '~standard': ResponsePoliciesPatchResponseSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', responsePolicy: 'string' })[
        '~standard'
      ],
    },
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
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResponsePolicyRulesListResponseSchema['~standard'] },
  })

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', responsePolicy: 'string' })[
        '~standard'
      ],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResponsePolicyRuleSchema['~standard'] },
    response: { '~standard': ResponsePolicyRuleSchema['~standard'] },
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        responsePolicyRule: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResponsePolicyRuleSchema['~standard'] },
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        responsePolicyRule: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResponsePolicyRuleSchema['~standard'] },
    response: { '~standard': ResponsePolicyRulesUpdateResponseSchema['~standard'] },
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        responsePolicyRule: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        responsePolicyRule: 'string',
      })['~standard'],
    },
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
        'clientOperationId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ResponsePolicyRuleSchema['~standard'] },
    response: { '~standard': ResponsePolicyRulesPatchResponseSchema['~standard'] },
  })

export const postDnsV2ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': GoogleIamV1GetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postDnsV2ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': GoogleIamV1SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postDnsV2ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': GoogleIamV1TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1TestIamPermissionsResponseSchema['~standard'] },
})
