import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RRSetRoutingPolicyLoadBalancerTargetSchema = v.pipe(
  v.object({
    ipAddress: v.optional(
      v.pipe(
        v.string(),
        v.description('The frontend IP address of the load balancer to health check.'),
      ),
    ),
    ipProtocol: v.optional(
      v.pipe(
        v.picklist(['UNDEFINED', 'TCP', 'UDP']),
        v.description('The protocol of the load balancer to health check.'),
      ),
    ),
    kind: v.optional(v.string(), 'dns#rRSetRoutingPolicyLoadBalancerTarget'),
    loadBalancerType: v.optional(
      v.pipe(
        v.picklist(['NONE', 'GLOBAL_L7ILB', 'REGIONAL_L4ILB', 'REGIONAL_L7ILB']),
        v.description(
          "The type of load balancer specified by this target. This value must match the configuration of the load balancer located at the LoadBalancerTarget's IP address, port, and region. Use the following: - *regionalL4ilb*: for a regional internal passthrough Network Load Balancer. - *regionalL7ilb*: for a regional internal Application Load Balancer. - *globalL7ilb*: for a global internal Application Load Balancer. ",
        ),
      ),
    ),
    networkUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The fully qualified URL of the network that the load balancer is attached to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} .',
        ),
      ),
    ),
    port: v.optional(
      v.pipe(v.string(), v.description('The configured port of the load balancer.')),
    ),
    project: v.optional(
      v.pipe(v.string(), v.description('The project ID in which the load balancer is located.')),
    ),
    region: v.optional(
      v.pipe(v.string(), v.description('The region in which the load balancer is located.')),
    ),
  }),
  v.description('The configuration for an individual load balancer to health check.'),
)

export type RRSetRoutingPolicyLoadBalancerTarget = v.InferOutput<
  typeof RRSetRoutingPolicyLoadBalancerTargetSchema
>

export const RRSetRoutingPolicyHealthCheckTargetsSchema = v.pipe(
  v.partial(
    v.object({
      externalEndpoints: v.pipe(
        v.array(v.string()),
        v.description(
          'The Internet IP addresses to be health checked. The format matches the format of ResourceRecordSet.rrdata as defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1)',
        ),
      ),
      internalLoadBalancers: v.pipe(
        v.array(RRSetRoutingPolicyLoadBalancerTargetSchema),
        v.description('Configuration for internal load balancers to be health checked.'),
      ),
    }),
  ),
  v.description(
    'HealthCheckTargets describes endpoints to health-check when responding to Routing Policy queries. Only the healthy endpoints will be included in the response. Only one of internal_load_balancer and external_endpoints should be set.',
  ),
)

export type RRSetRoutingPolicyHealthCheckTargets = v.InferOutput<
  typeof RRSetRoutingPolicyHealthCheckTargetsSchema
>

export const RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema = v.pipe(
  v.object({
    healthCheckedTargets: v.optional(
      v.pipe(
        RRSetRoutingPolicyHealthCheckTargetsSchema,
        v.description(
          'For A and AAAA types only. Endpoints to return in the query result only if they are healthy. These can be specified along with rrdata within this item.',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#rRSetRoutingPolicyGeoPolicyGeoPolicyItem'),
    location: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The geo-location granularity is a GCP region. This location string should correspond to a GCP region. e.g. "us-east1", "southamerica-east1", "asia-east1", etc.',
        ),
      ),
    ),
    rrdatas: v.optional(v.array(v.string())),
    signatureRrdatas: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "DNSSEC generated signatures for all the rrdata within this item. If health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
        ),
      ),
    ),
  }),
  v.description('ResourceRecordSet data for one geo location.'),
)

export type RRSetRoutingPolicyGeoPolicyGeoPolicyItem = v.InferOutput<
  typeof RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema
>

export const RRSetRoutingPolicyGeoPolicySchema = v.pipe(
  v.object({
    enableFencing: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Without fencing, if health check fails for all configured items in the current geo bucket, we failover to the next nearest geo bucket. With fencing, if health checking is enabled, as long as some targets in the current geo bucket are healthy, we return only the healthy targets. However, if all targets are unhealthy, we don't failover to the next nearest bucket; instead, we return all the items in the current bucket even when all targets are unhealthy.",
        ),
      ),
    ),
    items: v.optional(
      v.pipe(
        v.array(RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema),
        v.description(
          'The primary geo routing configuration. If there are multiple items with the same location, an error is returned instead.',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#rRSetRoutingPolicyGeoPolicy'),
  }),
  v.description(
    'Configures a RRSetRoutingPolicy that routes based on the geo location of the querying user.',
  ),
)

export type RRSetRoutingPolicyGeoPolicy = v.InferOutput<typeof RRSetRoutingPolicyGeoPolicySchema>

export const RRSetRoutingPolicyPrimaryBackupPolicySchema = v.pipe(
  v.object({
    backupGeoTargets: v.optional(
      v.pipe(
        RRSetRoutingPolicyGeoPolicySchema,
        v.description(
          'Backup targets provide a regional failover policy for the otherwise global primary targets. If serving state is set to BACKUP, this policy essentially becomes a geo routing policy.',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#rRSetRoutingPolicyPrimaryBackupPolicy'),
    primaryTargets: v.optional(
      v.pipe(
        RRSetRoutingPolicyHealthCheckTargetsSchema,
        v.description(
          'Endpoints that are health checked before making the routing decision. Unhealthy endpoints are omitted from the results. If all endpoints are unhealthy, we serve a response based on the backup_geo_targets.',
        ),
      ),
    ),
    trickleTraffic: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'When serving state is PRIMARY, this field provides the option of sending a small percentage of the traffic to the backup targets.',
        ),
      ),
    ),
  }),
  v.description(
    'Configures a RRSetRoutingPolicy such that all queries are responded with the primary_targets if they are healthy. And if all of them are unhealthy, then we fallback to a geo localized policy.',
  ),
)

export type RRSetRoutingPolicyPrimaryBackupPolicy = v.InferOutput<
  typeof RRSetRoutingPolicyPrimaryBackupPolicySchema
>

export const RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema = v.pipe(
  v.object({
    healthCheckedTargets: v.optional(
      v.pipe(
        RRSetRoutingPolicyHealthCheckTargetsSchema,
        v.description(
          'Endpoints that are health checked before making the routing decision. The unhealthy endpoints are omitted from the result. If all endpoints within a bucket are unhealthy, we choose a different bucket (sampled with respect to its weight) for responding. If DNSSEC is enabled for this zone, only one of rrdata or health_checked_targets can be set.',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#rRSetRoutingPolicyWrrPolicyWrrPolicyItem'),
    rrdatas: v.optional(v.array(v.string())),
    signatureRrdatas: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "DNSSEC generated signatures for all the rrdata within this item. Note that if health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
        ),
      ),
    ),
    weight: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The weight corresponding to this WrrPolicyItem object. When multiple WrrPolicyItem objects are configured, the probability of returning an WrrPolicyItem object's data is proportional to its weight relative to the sum of weights configured for all items. This weight must be non-negative.",
        ),
      ),
    ),
  }),
  v.description('A routing block which contains the routing information for one WRR item.'),
)

export type RRSetRoutingPolicyWrrPolicyWrrPolicyItem = v.InferOutput<
  typeof RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema
>

export const RRSetRoutingPolicyWrrPolicySchema = v.pipe(
  v.object({
    items: v.optional(v.array(RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema)),
    kind: v.optional(v.string(), 'dns#rRSetRoutingPolicyWrrPolicy'),
  }),
  v.description('Configures a RRSetRoutingPolicy that routes in a weighted round robin fashion.'),
)

export type RRSetRoutingPolicyWrrPolicy = v.InferOutput<typeof RRSetRoutingPolicyWrrPolicySchema>

export const RRSetRoutingPolicySchema = v.pipe(
  v.object({
    geo: v.optional(RRSetRoutingPolicyGeoPolicySchema),
    healthCheck: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The selfLink attribute of the HealthCheck resource to use for this RRSetRoutingPolicy. https://cloud.google.com/compute/docs/reference/rest/v1/healthChecks',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#rRSetRoutingPolicy'),
    primaryBackup: v.optional(RRSetRoutingPolicyPrimaryBackupPolicySchema),
    wrr: v.optional(RRSetRoutingPolicyWrrPolicySchema),
  }),
  v.description(
    'A RRSetRoutingPolicy represents ResourceRecordSet data that is returned dynamically with the response varying based on configured properties such as geolocation or by weighted random selection.',
  ),
)

export type RRSetRoutingPolicy = v.InferOutput<typeof RRSetRoutingPolicySchema>

export const ResourceRecordSetSchema = v.pipe(
  v.object({
    kind: v.optional(v.string(), 'dns#resourceRecordSet'),
    name: v.optional(v.pipe(v.string(), v.description('For example, www.example.com.'))),
    routingPolicy: v.optional(
      v.pipe(
        RRSetRoutingPolicySchema,
        v.description(
          'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
        ),
      ),
    ),
    rrdatas: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
        ),
      ),
    ),
    signatureRrdatas: v.optional(
      v.pipe(v.array(v.string()), v.description('As defined in RFC 4034 (section 3.2).')),
    ),
    ttl: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of seconds that this ResourceRecordSet can be cached by resolvers.'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier of a supported record type. See the list of Supported DNS record types.',
        ),
      ),
    ),
  }),
  v.description('A unit of data that is returned by the DNS servers.'),
)

export type ResourceRecordSet = v.InferOutput<typeof ResourceRecordSetSchema>

export const ChangeSchema = v.pipe(
  v.object({
    additions: v.optional(
      v.pipe(v.array(ResourceRecordSetSchema), v.description('Which ResourceRecordSets to add?')),
    ),
    deletions: v.optional(
      v.pipe(
        v.array(ResourceRecordSetSchema),
        v.description('Which ResourceRecordSets to remove? Must match existing data exactly.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the resource; defined by the server (output only).'),
      ),
    ),
    isServing: v.optional(
      v.pipe(v.boolean(), v.description('If the DNS queries for the zone will be served.')),
    ),
    kind: v.optional(v.string(), 'dns#change'),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['PENDING', 'DONE']),
        v.description(
          'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
        ),
      ),
    ),
  }),
  v.description(
    'A Change represents a set of ResourceRecordSet additions and deletions applied atomically to a ManagedZone. ResourceRecordSets within a ManagedZone are modified by creating a new Change element in the Changes collection. In turn the Changes collection also records the past modifications to the ResourceRecordSets in a ManagedZone. The current state of the ManagedZone is the sum effect of applying all Change elements in the Changes collection in sequence.',
  ),
)

export type Change = v.InferOutput<typeof ChangeSchema>

export const ResponseHeaderSchema = v.pipe(
  v.partial(
    v.object({
      operationId: v.pipe(
        v.string(),
        v.description(
          'For mutating operation requests that completed successfully. This is the client_operation_id if the client specified it, otherwise it is generated by the server (output only).',
        ),
      ),
    }),
  ),
  v.description('Elements common to every response.'),
)

export type ResponseHeader = v.InferOutput<typeof ResponseHeaderSchema>

export const ChangesListResponseSchema = v.pipe(
  v.object({
    changes: v.optional(v.pipe(v.array(ChangeSchema), v.description('The requested changes.'))),
    header: v.optional(ResponseHeaderSchema),
    kind: v.pipe(
      v.optional(v.string(), 'dns#changesListResponse'),
      v.description('Type of resource.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a "snapshot" of collections larger than the maximum page size.',
        ),
      ),
    ),
  }),
  v.description(
    'The response to a request to enumerate Changes to a ResourceRecordSets collection.',
  ),
)

export type ChangesListResponse = v.InferOutput<typeof ChangesListResponseSchema>

export const DnsKeyDigestSchema = v.partial(
  v.object({
    digest: v.pipe(
      v.string(),
      v.description(
        'The base-16 encoded bytes of this digest. Suitable for use in a DS resource record.',
      ),
    ),
    type: v.pipe(
      v.picklist(['SHA1', 'SHA256', 'SHA384']),
      v.description('Specifies the algorithm used to calculate this digest.'),
    ),
  }),
)

export type DnsKeyDigest = v.InferOutput<typeof DnsKeyDigestSchema>

export const DnsKeySchema = v.pipe(
  v.object({
    algorithm: v.optional(
      v.pipe(
        v.picklist(['RSASHA1', 'RSASHA256', 'RSASHA512', 'ECDSAP256SHA256', 'ECDSAP384SHA384']),
        v.description(
          'String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time.',
        ),
      ),
    ),
    creationTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.",
        ),
      ),
    ),
    digests: v.optional(
      v.pipe(
        v.array(DnsKeyDigestSchema),
        v.description(
          'Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the resource; defined by the server (output only).'),
      ),
    ),
    isActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.',
        ),
      ),
    ),
    keyLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('Length of the key in bits. Specified at creation time, and then immutable.'),
      ),
    ),
    keyTag: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.",
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#dnsKey'),
    publicKey: v.optional(
      v.pipe(v.string(), v.description('Base64 encoded public half of this key. Output only.')),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['KEY_SIGNING', 'ZONE_SIGNING']),
        v.description(
          'One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time.',
        ),
      ),
    ),
  }),
  v.description('A DNSSEC key pair.'),
)

export type DnsKey = v.InferOutput<typeof DnsKeySchema>

export const DnsKeySpecSchema = v.pipe(
  v.object({
    algorithm: v.optional(
      v.pipe(
        v.picklist(['RSASHA1', 'RSASHA256', 'RSASHA512', 'ECDSAP256SHA256', 'ECDSAP384SHA384']),
        v.description('String mnemonic specifying the DNSSEC algorithm of this key.'),
      ),
    ),
    keyLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('Length of the keys in bits.'),
      ),
    ),
    keyType: v.optional(
      v.pipe(
        v.picklist(['KEY_SIGNING', 'ZONE_SIGNING']),
        v.description(
          'Specifies whether this is a key signing key (KSK) or a zone signing key (ZSK). Key signing keys have the Secure Entry Point flag set and, when active, are only used to sign resource record sets of type DNSKEY. Zone signing keys do not have the Secure Entry Point flag set and are used to sign all other types of resource record sets.',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#dnsKeySpec'),
  }),
  v.description(
    'Parameters for DnsKey key generation. Used for generating initial keys for a new ManagedZone and as default when adding a new DnsKey.',
  ),
)

export type DnsKeySpec = v.InferOutput<typeof DnsKeySpecSchema>

export const DnsKeysListResponseSchema = v.pipe(
  v.object({
    dnsKeys: v.optional(v.pipe(v.array(DnsKeySchema), v.description('The requested resources.'))),
    header: v.optional(ResponseHeaderSchema),
    kind: v.pipe(
      v.optional(v.string(), 'dns#dnsKeysListResponse'),
      v.description('Type of resource.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. In this way you can retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. There is no way to retrieve a "snapshot" of collections larger than the maximum page size.',
        ),
      ),
    ),
  }),
  v.description('The response to a request to enumerate DnsKeys in a ManagedZone.'),
)

export type DnsKeysListResponse = v.InferOutput<typeof DnsKeysListResponseSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const GoogleIamV1AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type GoogleIamV1AuditLogConfig = v.InferOutput<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(GoogleIamV1AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type GoogleIamV1AuditConfig = v.InferOutput<typeof GoogleIamV1AuditConfigSchema>

export const GoogleIamV1BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type GoogleIamV1Binding = v.InferOutput<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      requestedPolicyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description('Encapsulates settings provided to GetIamPolicy.'),
)

export type GoogleIamV1GetPolicyOptions = v.InferOutput<typeof GoogleIamV1GetPolicyOptionsSchema>

export const GoogleIamV1GetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        GoogleIamV1GetPolicyOptionsSchema,
        v.description(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      ),
    }),
  ),
  v.description('Request message for `GetIamPolicy` method.'),
)

export type GoogleIamV1GetIamPolicyRequest = v.InferOutput<
  typeof GoogleIamV1GetIamPolicyRequestSchema
>

export const GoogleIamV1PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(GoogleIamV1AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(GoogleIamV1BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type GoogleIamV1Policy = v.InferOutput<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        GoogleIamV1PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type GoogleIamV1SetIamPolicyRequest = v.InferOutput<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsRequest = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsResponse = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const ManagedZoneCloudLoggingConfigSchema = v.pipe(
  v.object({
    enableLogging: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If set, enable query logging for this ManagedZone. False by default, making logging opt-in.',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#managedZoneCloudLoggingConfig'),
  }),
  v.description('Cloud Logging configurations for publicly visible zones.'),
)

export type ManagedZoneCloudLoggingConfig = v.InferOutput<
  typeof ManagedZoneCloudLoggingConfigSchema
>

export const ManagedZoneDnsSecConfigSchema = v.object({
  defaultKeySpecs: v.optional(
    v.pipe(
      v.array(DnsKeySpecSchema),
      v.description(
        'Specifies parameters for generating initial DnsKeys for this ManagedZone. Can only be changed while the state is OFF.',
      ),
    ),
  ),
  kind: v.optional(v.string(), 'dns#managedZoneDnsSecConfig'),
  nonExistence: v.optional(
    v.pipe(
      v.picklist(['NSEC', 'NSEC3']),
      v.description(
        'Specifies the mechanism for authenticated denial-of-existence responses. Can only be changed while the state is OFF.',
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.picklist(['OFF', 'ON', 'TRANSFER']),
      v.description('Specifies whether DNSSEC is enabled, and what mode it is in.'),
    ),
  ),
})

export type ManagedZoneDnsSecConfig = v.InferOutput<typeof ManagedZoneDnsSecConfigSchema>

export const ManagedZoneForwardingConfigNameServerTargetSchema = v.object({
  forwardingPath: v.optional(
    v.pipe(
      v.picklist(['DEFAULT', 'PRIVATE']),
      v.description(
        'Forwarding path for this NameServerTarget. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on IP address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
      ),
    ),
  ),
  ipv4Address: v.optional(
    v.pipe(v.string(), v.description('IPv4 address of a target name server.')),
  ),
  ipv6Address: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IPv6 address of a target name server. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
      ),
    ),
  ),
  kind: v.optional(v.string(), 'dns#managedZoneForwardingConfigNameServerTarget'),
})

export type ManagedZoneForwardingConfigNameServerTarget = v.InferOutput<
  typeof ManagedZoneForwardingConfigNameServerTargetSchema
>

export const ManagedZoneForwardingConfigSchema = v.object({
  kind: v.optional(v.string(), 'dns#managedZoneForwardingConfig'),
  targetNameServers: v.optional(
    v.pipe(
      v.array(ManagedZoneForwardingConfigNameServerTargetSchema),
      v.description(
        'List of target name servers to forward to. Cloud DNS selects the best available name server if more than one target is given.',
      ),
    ),
  ),
})

export type ManagedZoneForwardingConfig = v.InferOutput<typeof ManagedZoneForwardingConfigSchema>

export const ManagedZonePeeringConfigTargetNetworkSchema = v.object({
  deactivateTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time at which the zone was deactivated, in RFC 3339 date-time format. An empty string indicates that the peering connection is active. The producer network can deactivate a zone. The zone is automatically deactivated if the producer network that the zone targeted is deleted. Output only.',
      ),
    ),
  ),
  kind: v.optional(v.string(), 'dns#managedZonePeeringConfigTargetNetwork'),
  networkUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The fully qualified URL of the VPC network to forward queries to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      ),
    ),
  ),
})

export type ManagedZonePeeringConfigTargetNetwork = v.InferOutput<
  typeof ManagedZonePeeringConfigTargetNetworkSchema
>

export const ManagedZonePeeringConfigSchema = v.object({
  kind: v.optional(v.string(), 'dns#managedZonePeeringConfig'),
  targetNetwork: v.optional(
    v.pipe(
      ManagedZonePeeringConfigTargetNetworkSchema,
      v.description('The network with which to peer.'),
    ),
  ),
})

export type ManagedZonePeeringConfig = v.InferOutput<typeof ManagedZonePeeringConfigSchema>

export const ManagedZonePrivateVisibilityConfigGKEClusterSchema = v.object({
  gkeClusterName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The resource name of the cluster to bind this ManagedZone to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
      ),
    ),
  ),
  kind: v.optional(v.string(), 'dns#managedZonePrivateVisibilityConfigGKECluster'),
})

export type ManagedZonePrivateVisibilityConfigGKECluster = v.InferOutput<
  typeof ManagedZonePrivateVisibilityConfigGKEClusterSchema
>

export const ManagedZonePrivateVisibilityConfigNetworkSchema = v.object({
  kind: v.optional(v.string(), 'dns#managedZonePrivateVisibilityConfigNetwork'),
  networkUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The fully qualified URL of the VPC network to bind to. Format this URL like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      ),
    ),
  ),
})

export type ManagedZonePrivateVisibilityConfigNetwork = v.InferOutput<
  typeof ManagedZonePrivateVisibilityConfigNetworkSchema
>

export const ManagedZonePrivateVisibilityConfigSchema = v.object({
  gkeClusters: v.optional(
    v.pipe(
      v.array(ManagedZonePrivateVisibilityConfigGKEClusterSchema),
      v.description('The list of Google Kubernetes Engine clusters that can see this zone.'),
    ),
  ),
  kind: v.optional(v.string(), 'dns#managedZonePrivateVisibilityConfig'),
  networks: v.optional(
    v.pipe(
      v.array(ManagedZonePrivateVisibilityConfigNetworkSchema),
      v.description('The list of VPC networks that can see this zone.'),
    ),
  ),
})

export type ManagedZonePrivateVisibilityConfig = v.InferOutput<
  typeof ManagedZonePrivateVisibilityConfigSchema
>

export const ManagedZoneReverseLookupConfigSchema = v.object({
  kind: v.optional(v.string(), 'dns#managedZoneReverseLookupConfig'),
})

export type ManagedZoneReverseLookupConfig = v.InferOutput<
  typeof ManagedZoneReverseLookupConfigSchema
>

export const ManagedZoneServiceDirectoryConfigNamespaceSchema = v.object({
  deletionTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time that the namespace backing this zone was deleted; an empty string if it still exists. This is in RFC3339 text format. Output only.',
      ),
    ),
  ),
  kind: v.optional(v.string(), 'dns#managedZoneServiceDirectoryConfigNamespace'),
  namespaceUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The fully qualified URL of the namespace associated with the zone. Format must be https://servicedirectory.googleapis.com/v1/projects/{project}/locations/{location}/namespaces/{namespace}',
      ),
    ),
  ),
})

export type ManagedZoneServiceDirectoryConfigNamespace = v.InferOutput<
  typeof ManagedZoneServiceDirectoryConfigNamespaceSchema
>

export const ManagedZoneServiceDirectoryConfigSchema = v.pipe(
  v.object({
    kind: v.optional(v.string(), 'dns#managedZoneServiceDirectoryConfig'),
    namespace: v.optional(
      v.pipe(
        ManagedZoneServiceDirectoryConfigNamespaceSchema,
        v.description('Contains information about the namespace associated with the zone.'),
      ),
    ),
  }),
  v.description('Contains information about Service Directory-backed zones.'),
)

export type ManagedZoneServiceDirectoryConfig = v.InferOutput<
  typeof ManagedZoneServiceDirectoryConfigSchema
>

export const ManagedZoneSchema = v.pipe(
  v.object({
    cloudLoggingConfig: v.optional(ManagedZoneCloudLoggingConfigSchema),
    creationTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
        ),
      ),
    ),
    dnsName: v.optional(
      v.pipe(
        v.string(),
        v.description('The DNS name of this managed zone, for instance "example.com.".'),
      ),
    ),
    dnssecConfig: v.optional(
      v.pipe(ManagedZoneDnsSecConfigSchema, v.description('DNSSEC configuration.')),
    ),
    forwardingConfig: v.optional(
      v.pipe(
        ManagedZoneForwardingConfigSchema,
        v.description(
          'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the resource; defined by the server (output only)'),
      ),
    ),
    kind: v.optional(v.string(), 'dns#managedZone'),
    labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
        ),
      ),
    ),
    nameServerSet: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
        ),
      ),
    ),
    nameServers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
        ),
      ),
    ),
    peeringConfig: v.optional(
      v.pipe(
        ManagedZonePeeringConfigSchema,
        v.description(
          'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
        ),
      ),
    ),
    privateVisibilityConfig: v.optional(
      v.pipe(
        ManagedZonePrivateVisibilityConfigSchema,
        v.description(
          'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
        ),
      ),
    ),
    reverseLookupConfig: v.optional(
      v.pipe(
        ManagedZoneReverseLookupConfigSchema,
        v.description(
          'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
        ),
      ),
    ),
    serviceDirectoryConfig: v.optional(
      v.pipe(
        ManagedZoneServiceDirectoryConfigSchema,
        v.description(
          'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
        ),
      ),
    ),
    visibility: v.optional(
      v.pipe(
        v.picklist(['PUBLIC', 'PRIVATE']),
        v.description(
          "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
        ),
      ),
    ),
  }),
  v.description(
    'A zone is a subtree of the DNS namespace under one administrative responsibility. A ManagedZone is a resource that represents a DNS zone hosted by the Cloud DNS service.',
  ),
)

export type ManagedZone = v.InferOutput<typeof ManagedZoneSchema>

export const OperationDnsKeyContextSchema = v.partial(
  v.object({
    newValue: v.pipe(DnsKeySchema, v.description('The post-operation DnsKey resource.')),
    oldValue: v.pipe(DnsKeySchema, v.description('The pre-operation DnsKey resource.')),
  }),
)

export type OperationDnsKeyContext = v.InferOutput<typeof OperationDnsKeyContextSchema>

export const OperationManagedZoneContextSchema = v.partial(
  v.object({
    newValue: v.pipe(ManagedZoneSchema, v.description('The post-operation ManagedZone resource.')),
    oldValue: v.pipe(ManagedZoneSchema, v.description('The pre-operation ManagedZone resource.')),
  }),
)

export type OperationManagedZoneContext = v.InferOutput<typeof OperationManagedZoneContextSchema>

export const OperationSchema = v.pipe(
  v.object({
    dnsKeyContext: v.optional(
      v.pipe(
        OperationDnsKeyContextSchema,
        v.description('Only populated if the operation targeted a DnsKey (output only).'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the resource. This is the client_operation_id if the client specified it when the mutation was initiated, otherwise, it is generated by the server. The name must be 1-63 characters long and match the regular expression [-a-z0-9]? (output only)',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#operation'),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time that this operation was started by the server. This is in RFC3339 text format (output only).',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['PENDING', 'DONE']),
        v.description(
          'Status of the operation. Can be one of the following: "PENDING" or "DONE" (output only). A status of "DONE" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Type of the operation. Operations include insert, update, and delete (output only).',
        ),
      ),
    ),
    user: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'User who requested the operation, for example: user@example.com. cloud-dns-system for operations automatically done by the system. (output only)',
        ),
      ),
    ),
    zoneContext: v.optional(
      v.pipe(
        OperationManagedZoneContextSchema,
        v.description('Only populated if the operation targeted a ManagedZone (output only).'),
      ),
    ),
  }),
  v.description(
    'An operation represents a successful mutation performed on a Cloud DNS resource. Operations provide: - An audit log of server resource mutations. - A way to recover/retry API calls in the case where the response is never received by the caller. Use the caller specified client_operation_id.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ManagedZoneOperationsListResponseSchema = v.object({
  header: v.optional(ResponseHeaderSchema),
  kind: v.optional(v.string(), 'dns#managedZoneOperationsListResponse'),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      ),
    ),
  ),
  operations: v.optional(
    v.pipe(v.array(OperationSchema), v.description('The operation resources.')),
  ),
})

export type ManagedZoneOperationsListResponse = v.InferOutput<
  typeof ManagedZoneOperationsListResponseSchema
>

export const ManagedZonesListResponseSchema = v.object({
  header: v.optional(ResponseHeaderSchema),
  kind: v.pipe(
    v.optional(v.string(), 'dns#managedZonesListResponse'),
    v.description('Type of resource.'),
  ),
  managedZones: v.optional(
    v.pipe(v.array(ManagedZoneSchema), v.description('The managed zone resources.')),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      ),
    ),
  ),
})

export type ManagedZonesListResponse = v.InferOutput<typeof ManagedZonesListResponseSchema>

export const PolicyAlternativeNameServerConfigTargetNameServerSchema = v.object({
  forwardingPath: v.optional(
    v.pipe(
      v.picklist(['DEFAULT', 'PRIVATE']),
      v.description(
        'Forwarding path for this TargetNameServer. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
      ),
    ),
  ),
  ipv4Address: v.optional(v.pipe(v.string(), v.description('IPv4 address to forward queries to.'))),
  ipv6Address: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IPv6 address to forward to. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
      ),
    ),
  ),
  kind: v.optional(v.string(), 'dns#policyAlternativeNameServerConfigTargetNameServer'),
})

export type PolicyAlternativeNameServerConfigTargetNameServer = v.InferOutput<
  typeof PolicyAlternativeNameServerConfigTargetNameServerSchema
>

export const PolicyAlternativeNameServerConfigSchema = v.object({
  kind: v.optional(v.string(), 'dns#policyAlternativeNameServerConfig'),
  targetNameServers: v.optional(
    v.pipe(
      v.array(PolicyAlternativeNameServerConfigTargetNameServerSchema),
      v.description(
        'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
      ),
    ),
  ),
})

export type PolicyAlternativeNameServerConfig = v.InferOutput<
  typeof PolicyAlternativeNameServerConfigSchema
>

export const PolicyNetworkSchema = v.object({
  kind: v.optional(v.string(), 'dns#policyNetwork'),
  networkUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      ),
    ),
  ),
})

export type PolicyNetwork = v.InferOutput<typeof PolicyNetworkSchema>

export const PolicySchema = v.pipe(
  v.object({
    alternativeNameServerConfig: v.optional(
      v.pipe(
        PolicyAlternativeNameServerConfigSchema,
        v.description(
          'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
        ),
      ),
    ),
    enableInboundForwarding: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
        ),
      ),
    ),
    enableLogging: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the resource; defined by the server (output only).'),
      ),
    ),
    kind: v.optional(v.string(), 'dns#policy'),
    name: v.optional(v.pipe(v.string(), v.description('User-assigned name for this policy.'))),
    networks: v.optional(
      v.pipe(
        v.array(PolicyNetworkSchema),
        v.description('List of network names specifying networks to which this policy is applied.'),
      ),
    ),
  }),
  v.description(
    'A policy is a collection of DNS rules applied to one or more Virtual Private Cloud resources.',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PoliciesListResponseSchema = v.object({
  header: v.optional(ResponseHeaderSchema),
  kind: v.pipe(
    v.optional(v.string(), 'dns#policiesListResponse'),
    v.description('Type of resource.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      ),
    ),
  ),
  policies: v.optional(v.pipe(v.array(PolicySchema), v.description('The policy resources.'))),
})

export type PoliciesListResponse = v.InferOutput<typeof PoliciesListResponseSchema>

export const PoliciesPatchResponseSchema = v.partial(
  v.object({ header: ResponseHeaderSchema, policy: PolicySchema }),
)

export type PoliciesPatchResponse = v.InferOutput<typeof PoliciesPatchResponseSchema>

export const PoliciesUpdateResponseSchema = v.partial(
  v.object({ header: ResponseHeaderSchema, policy: PolicySchema }),
)

export type PoliciesUpdateResponse = v.InferOutput<typeof PoliciesUpdateResponseSchema>

export const QuotaSchema = v.pipe(
  v.object({
    dnsKeysPerManagedZone: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of DnsKeys per ManagedZone.'),
      ),
    ),
    gkeClustersPerManagedZone: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed number of GKE clusters to which a privately scoped zone can be attached.',
        ),
      ),
    ),
    gkeClustersPerPolicy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of GKE clusters per policy.'),
      ),
    ),
    gkeClustersPerResponsePolicy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of GKE clusters per response policy.'),
      ),
    ),
    itemsPerRoutingPolicy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of items per routing policy.'),
      ),
    ),
    kind: v.optional(v.string(), 'dns#quota'),
    managedZones: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of managed zones in the project.'),
      ),
    ),
    managedZonesPerGkeCluster: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed number of managed zones which can be attached to a GKE cluster.',
        ),
      ),
    ),
    managedZonesPerNetwork: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed number of managed zones which can be attached to a network.',
        ),
      ),
    ),
    nameserversPerDelegation: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of nameservers per delegation, meant to prevent abuse'),
      ),
    ),
    networksPerManagedZone: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed number of networks to which a privately scoped zone can be attached.',
        ),
      ),
    ),
    networksPerPolicy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of networks per policy.'),
      ),
    ),
    networksPerResponsePolicy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of networks per response policy.'),
      ),
    ),
    peeringZonesPerTargetNetwork: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed number of consumer peering zones per target network owned by this producer project',
        ),
      ),
    ),
    policies: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of policies per project.'),
      ),
    ),
    resourceRecordsPerRrset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of ResourceRecords per ResourceRecordSet.'),
      ),
    ),
    responsePolicies: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of response policies per project.'),
      ),
    ),
    responsePolicyRulesPerResponsePolicy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of rules per response policy.'),
      ),
    ),
    rrsetAdditionsPerChange: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed number of ResourceRecordSets to add per ChangesCreateRequest.',
        ),
      ),
    ),
    rrsetDeletionsPerChange: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed number of ResourceRecordSets to delete per ChangesCreateRequest.',
        ),
      ),
    ),
    rrsetsPerManagedZone: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of ResourceRecordSets per zone in the project.'),
      ),
    ),
    targetNameServersPerManagedZone: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of target name servers per managed forwarding zone.'),
      ),
    ),
    targetNameServersPerPolicy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of alternative target name servers per policy.'),
      ),
    ),
    totalRrdataSizePerChange: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum allowed size for total rrdata in one ChangesCreateRequest in bytes.',
        ),
      ),
    ),
    whitelistedKeySpecs: v.optional(
      v.pipe(
        v.array(DnsKeySpecSchema),
        v.description('DNSSEC algorithm and key length types that can be used for DnsKeys.'),
      ),
    ),
  }),
  v.description('Limits associated with a Project.'),
)

export type Quota = v.InferOutput<typeof QuotaSchema>

export const ProjectSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('User assigned unique identifier for the resource (output only).'),
      ),
    ),
    kind: v.optional(v.string(), 'dns#project'),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique numeric identifier for the resource; defined by the server (output only).',
        ),
      ),
    ),
    quota: v.optional(
      v.pipe(QuotaSchema, v.description('Quotas assigned to this project (output only).')),
    ),
  }),
  v.description(
    'A project resource. The project is a top level container for resources including Cloud DNS ManagedZones. Projects can be created only in the APIs console. Next tag: 7.',
  ),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ResourceRecordSetsListResponseSchema = v.object({
  header: v.optional(ResponseHeaderSchema),
  kind: v.pipe(
    v.optional(v.string(), 'dns#resourceRecordSetsListResponse'),
    v.description('Type of resource.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even larger collections, one page at a time. However, if the collection changes between paginated list requests, the set of elements returned is an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      ),
    ),
  ),
  rrsets: v.optional(
    v.pipe(v.array(ResourceRecordSetSchema), v.description('The resource record set resources.')),
  ),
})

export type ResourceRecordSetsListResponse = v.InferOutput<
  typeof ResourceRecordSetsListResponseSchema
>

export const ResponsePolicyGKEClusterSchema = v.object({
  gkeClusterName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The resource name of the cluster to bind this response policy to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
      ),
    ),
  ),
  kind: v.optional(v.string(), 'dns#responsePolicyGKECluster'),
})

export type ResponsePolicyGKECluster = v.InferOutput<typeof ResponsePolicyGKEClusterSchema>

export const ResponsePolicyNetworkSchema = v.object({
  kind: v.optional(v.string(), 'dns#responsePolicyNetwork'),
  networkUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
      ),
    ),
  ),
})

export type ResponsePolicyNetwork = v.InferOutput<typeof ResponsePolicyNetworkSchema>

export const ResponsePolicySchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.string(), v.description('User-provided description for this Response Policy.')),
    ),
    gkeClusters: v.optional(
      v.pipe(
        v.array(ResponsePolicyGKEClusterSchema),
        v.description(
          'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the resource; defined by the server (output only).'),
      ),
    ),
    kind: v.optional(v.string(), 'dns#responsePolicy'),
    labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
    networks: v.optional(
      v.pipe(
        v.array(ResponsePolicyNetworkSchema),
        v.description('List of network names specifying networks to which this policy is applied.'),
      ),
    ),
    responsePolicyName: v.optional(
      v.pipe(v.string(), v.description('User assigned name for this Response Policy.')),
    ),
  }),
  v.description(
    'A Response Policy is a collection of selectors that apply to queries made against one or more Virtual Private Cloud networks.',
  ),
)

export type ResponsePolicy = v.InferOutput<typeof ResponsePolicySchema>

export const ResponsePoliciesListResponseSchema = v.partial(
  v.object({
    header: ResponseHeaderSchema,
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'The presence of this field indicates that more results exist following your last page of results in pagination order. To fetch them, make another list request by using this value as your page token. This lets you view the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      ),
    ),
    responsePolicies: v.pipe(
      v.array(ResponsePolicySchema),
      v.description('The Response Policy resources.'),
    ),
  }),
)

export type ResponsePoliciesListResponse = v.InferOutput<typeof ResponsePoliciesListResponseSchema>

export const ResponsePoliciesPatchResponseSchema = v.partial(
  v.object({ header: ResponseHeaderSchema, responsePolicy: ResponsePolicySchema }),
)

export type ResponsePoliciesPatchResponse = v.InferOutput<
  typeof ResponsePoliciesPatchResponseSchema
>

export const ResponsePoliciesUpdateResponseSchema = v.partial(
  v.object({ header: ResponseHeaderSchema, responsePolicy: ResponsePolicySchema }),
)

export type ResponsePoliciesUpdateResponse = v.InferOutput<
  typeof ResponsePoliciesUpdateResponseSchema
>

export const ResponsePolicyRuleLocalDataSchema = v.partial(
  v.object({
    localDatas: v.pipe(
      v.array(ResourceRecordSetSchema),
      v.description(
        'All resource record sets for this selector, one per resource record type. The name must match the dns_name.',
      ),
    ),
  }),
)

export type ResponsePolicyRuleLocalData = v.InferOutput<typeof ResponsePolicyRuleLocalDataSchema>

export const ResponsePolicyRuleSchema = v.pipe(
  v.object({
    behavior: v.optional(
      v.pipe(
        v.picklist(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']),
        v.description('Answer this query with a behavior rather than DNS data.'),
      ),
    ),
    dnsName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
        ),
      ),
    ),
    kind: v.optional(v.string(), 'dns#responsePolicyRule'),
    localData: v.optional(
      v.pipe(
        ResponsePolicyRuleLocalDataSchema,
        v.description(
          'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
        ),
      ),
    ),
    ruleName: v.optional(
      v.pipe(
        v.string(),
        v.description('An identifier for this rule. Must be unique with the ResponsePolicy.'),
      ),
    ),
  }),
  v.description(
    'A Response Policy Rule is a selector that applies its behavior to queries that match the selector. Selectors are DNS names, which may be wildcards or exact matches. Each DNS query subject to a Response Policy matches at most one ResponsePolicyRule, as identified by the dns_name field with the longest matching suffix.',
  ),
)

export type ResponsePolicyRule = v.InferOutput<typeof ResponsePolicyRuleSchema>

export const ResponsePolicyRulesListResponseSchema = v.partial(
  v.object({
    header: ResponseHeaderSchema,
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
      ),
    ),
    responsePolicyRules: v.pipe(
      v.array(ResponsePolicyRuleSchema),
      v.description('The Response Policy Rule resources.'),
    ),
  }),
)

export type ResponsePolicyRulesListResponse = v.InferOutput<
  typeof ResponsePolicyRulesListResponseSchema
>

export const ResponsePolicyRulesPatchResponseSchema = v.partial(
  v.object({ header: ResponseHeaderSchema, responsePolicyRule: ResponsePolicyRuleSchema }),
)

export type ResponsePolicyRulesPatchResponse = v.InferOutput<
  typeof ResponsePolicyRulesPatchResponseSchema
>

export const ResponsePolicyRulesUpdateResponseSchema = v.partial(
  v.object({ header: ResponseHeaderSchema, responsePolicyRule: ResponsePolicyRuleSchema }),
)

export type ResponsePolicyRulesUpdateResponse = v.InferOutput<
  typeof ResponsePolicyRulesUpdateResponseSchema
>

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
  param: v.object({ project: v.string(), location: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
  response: ProjectSchema,
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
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
      dnsName: v.string(),
      maxResults: v.pipe(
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
  response: ManagedZonesListResponseSchema,
})

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
  json: ManagedZoneSchema,
  response: ManagedZoneSchema,
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    response: ManagedZoneSchema,
  },
)

export const putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ManagedZoneSchema,
    response: OperationSchema,
  },
)

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ManagedZoneSchema,
    response: OperationSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
        sortBy: v.literal('CHANGE_SEQUENCE'),
        sortOrder: v.string(),
      }),
    ),
    response: ChangesListResponseSchema,
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ChangeSchema,
    response: ChangeSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      managedZone: v.string(),
      changeId: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
    response: ChangeSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        digestType: v.string(),
        maxResults: v.pipe(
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
    response: DnsKeysListResponseSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      managedZone: v.string(),
      dnsKeyId: v.string(),
    }),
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
        clientOperationId: v.string(),
        digestType: v.string(),
      }),
    ),
    response: DnsKeySchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
        sortBy: v.picklist(['START_TIME', 'ID']),
      }),
    ),
    response: ManagedZoneOperationsListResponseSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      managedZone: v.string(),
      operation: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
    response: OperationSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
        pageToken: v.string(),
        type: v.string(),
      }),
    ),
    response: ResourceRecordSetsListResponseSchema,
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ResourceRecordSetSchema,
    response: ResourceRecordSetSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      managedZone: v.string(),
      name: v.string(),
      type: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
    response: ResourceRecordSetSchema,
  })

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      managedZone: v.string(),
      name: v.string(),
      type: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      managedZone: v.string(),
      name: v.string(),
      type: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ResourceRecordSetSchema,
    response: ResourceRecordSetSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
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
      maxResults: v.pipe(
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
  response: PoliciesListResponseSchema,
})

export const postDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
  json: PolicySchema,
  response: PolicySchema,
})

export const getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), policy: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
  response: PolicySchema,
})

export const putDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), policy: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
  json: PolicySchema,
  response: PoliciesUpdateResponseSchema,
})

export const deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), policy: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
})

export const patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), policy: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
  json: PolicySchema,
  response: PoliciesPatchResponseSchema,
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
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
      maxResults: v.pipe(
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
  response: ResponsePoliciesListResponseSchema,
})

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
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
      clientOperationId: v.string(),
    }),
  ),
  json: ResponsePolicySchema,
  response: ResponsePolicySchema,
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    response: ResponsePolicySchema,
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ResponsePolicySchema,
    response: ResponsePoliciesUpdateResponseSchema,
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ResponsePolicySchema,
    response: ResponsePoliciesPatchResponseSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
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
        maxResults: v.pipe(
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
    response: ResponsePolicyRulesListResponseSchema,
  })

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ResponsePolicyRuleSchema,
    response: ResponsePolicyRuleSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      responsePolicy: v.string(),
      responsePolicyRule: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
    response: ResponsePolicyRuleSchema,
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      responsePolicy: v.string(),
      responsePolicyRule: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ResponsePolicyRuleSchema,
    response: ResponsePolicyRulesUpdateResponseSchema,
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      responsePolicy: v.string(),
      responsePolicyRule: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      responsePolicy: v.string(),
      responsePolicyRule: v.string(),
    }),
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
        clientOperationId: v.string(),
      }),
    ),
    json: ResponsePolicyRuleSchema,
    response: ResponsePolicyRulesPatchResponseSchema,
  })

export const postDnsV2ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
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
  json: GoogleIamV1GetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postDnsV2ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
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
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postDnsV2ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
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
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
