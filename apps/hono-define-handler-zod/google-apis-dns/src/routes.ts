import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RRSetRoutingPolicyLoadBalancerTargetSchema = z
  .object({
    ipAddress: z
      .string()
      .meta({ description: 'The frontend IP address of the load balancer to health check.' })
      .exactOptional(),
    ipProtocol: z
      .enum(['UNDEFINED', 'TCP', 'UDP'])
      .meta({ description: 'The protocol of the load balancer to health check.' })
      .exactOptional(),
    kind: z.string().default('dns#rRSetRoutingPolicyLoadBalancerTarget').exactOptional(),
    loadBalancerType: z
      .enum(['NONE', 'GLOBAL_L7ILB', 'REGIONAL_L4ILB', 'REGIONAL_L7ILB'])
      .meta({
        description:
          "The type of load balancer specified by this target. This value must match the configuration of the load balancer located at the LoadBalancerTarget's IP address, port, and region. Use the following: - *regionalL4ilb*: for a regional internal passthrough Network Load Balancer. - *regionalL7ilb*: for a regional internal Application Load Balancer. - *globalL7ilb*: for a global internal Application Load Balancer. ",
      })
      .exactOptional(),
    networkUrl: z
      .string()
      .meta({
        description:
          'The fully qualified URL of the network that the load balancer is attached to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} .',
      })
      .exactOptional(),
    port: z
      .string()
      .meta({ description: 'The configured port of the load balancer.' })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'The project ID in which the load balancer is located.' })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'The region in which the load balancer is located.' })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for an individual load balancer to health check.' })

export type RRSetRoutingPolicyLoadBalancerTarget = z.infer<
  typeof RRSetRoutingPolicyLoadBalancerTargetSchema
>

export const RRSetRoutingPolicyHealthCheckTargetsSchema = z
  .object({
    externalEndpoints: z
      .array(z.string())
      .meta({
        description:
          'The Internet IP addresses to be health checked. The format matches the format of ResourceRecordSet.rrdata as defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1)',
      })
      .exactOptional(),
    internalLoadBalancers: z
      .array(RRSetRoutingPolicyLoadBalancerTargetSchema)
      .meta({ description: 'Configuration for internal load balancers to be health checked.' })
      .exactOptional(),
  })
  .meta({
    description:
      'HealthCheckTargets describes endpoints to health-check when responding to Routing Policy queries. Only the healthy endpoints will be included in the response. Only one of internal_load_balancer and external_endpoints should be set.',
  })

export type RRSetRoutingPolicyHealthCheckTargets = z.infer<
  typeof RRSetRoutingPolicyHealthCheckTargetsSchema
>

export const RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema = z
  .object({
    healthCheckedTargets: RRSetRoutingPolicyHealthCheckTargetsSchema.meta({
      description:
        'For A and AAAA types only. Endpoints to return in the query result only if they are healthy. These can be specified along with rrdata within this item.',
    }).exactOptional(),
    kind: z.string().default('dns#rRSetRoutingPolicyGeoPolicyGeoPolicyItem').exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The geo-location granularity is a GCP region. This location string should correspond to a GCP region. e.g. "us-east1", "southamerica-east1", "asia-east1", etc.',
      })
      .exactOptional(),
    rrdatas: z.array(z.string()).exactOptional(),
    signatureRrdatas: z
      .array(z.string())
      .meta({
        description:
          "DNSSEC generated signatures for all the rrdata within this item. If health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
      })
      .exactOptional(),
  })
  .meta({ description: 'ResourceRecordSet data for one geo location.' })

export type RRSetRoutingPolicyGeoPolicyGeoPolicyItem = z.infer<
  typeof RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema
>

export const RRSetRoutingPolicyGeoPolicySchema = z
  .object({
    enableFencing: z
      .boolean()
      .meta({
        description:
          "Without fencing, if health check fails for all configured items in the current geo bucket, we failover to the next nearest geo bucket. With fencing, if health checking is enabled, as long as some targets in the current geo bucket are healthy, we return only the healthy targets. However, if all targets are unhealthy, we don't failover to the next nearest bucket; instead, we return all the items in the current bucket even when all targets are unhealthy.",
      })
      .exactOptional(),
    items: z
      .array(RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema)
      .meta({
        description:
          'The primary geo routing configuration. If there are multiple items with the same location, an error is returned instead.',
      })
      .exactOptional(),
    kind: z.string().default('dns#rRSetRoutingPolicyGeoPolicy').exactOptional(),
  })
  .meta({
    description:
      'Configures a RRSetRoutingPolicy that routes based on the geo location of the querying user.',
  })

export type RRSetRoutingPolicyGeoPolicy = z.infer<typeof RRSetRoutingPolicyGeoPolicySchema>

export const RRSetRoutingPolicyPrimaryBackupPolicySchema = z
  .object({
    backupGeoTargets: RRSetRoutingPolicyGeoPolicySchema.meta({
      description:
        'Backup targets provide a regional failover policy for the otherwise global primary targets. If serving state is set to BACKUP, this policy essentially becomes a geo routing policy.',
    }).exactOptional(),
    kind: z.string().default('dns#rRSetRoutingPolicyPrimaryBackupPolicy').exactOptional(),
    primaryTargets: RRSetRoutingPolicyHealthCheckTargetsSchema.meta({
      description:
        'Endpoints that are health checked before making the routing decision. Unhealthy endpoints are omitted from the results. If all endpoints are unhealthy, we serve a response based on the backup_geo_targets.',
    }).exactOptional(),
    trickleTraffic: z
      .number()
      .meta({
        description:
          'When serving state is PRIMARY, this field provides the option of sending a small percentage of the traffic to the backup targets.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures a RRSetRoutingPolicy such that all queries are responded with the primary_targets if they are healthy. And if all of them are unhealthy, then we fallback to a geo localized policy.',
  })

export type RRSetRoutingPolicyPrimaryBackupPolicy = z.infer<
  typeof RRSetRoutingPolicyPrimaryBackupPolicySchema
>

export const RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema = z
  .object({
    healthCheckedTargets: RRSetRoutingPolicyHealthCheckTargetsSchema.meta({
      description:
        'Endpoints that are health checked before making the routing decision. The unhealthy endpoints are omitted from the result. If all endpoints within a bucket are unhealthy, we choose a different bucket (sampled with respect to its weight) for responding. If DNSSEC is enabled for this zone, only one of rrdata or health_checked_targets can be set.',
    }).exactOptional(),
    kind: z.string().default('dns#rRSetRoutingPolicyWrrPolicyWrrPolicyItem').exactOptional(),
    rrdatas: z.array(z.string()).exactOptional(),
    signatureRrdatas: z
      .array(z.string())
      .meta({
        description:
          "DNSSEC generated signatures for all the rrdata within this item. Note that if health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
      })
      .exactOptional(),
    weight: z
      .number()
      .meta({
        description:
          "The weight corresponding to this WrrPolicyItem object. When multiple WrrPolicyItem objects are configured, the probability of returning an WrrPolicyItem object's data is proportional to its weight relative to the sum of weights configured for all items. This weight must be non-negative.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A routing block which contains the routing information for one WRR item.' })

export type RRSetRoutingPolicyWrrPolicyWrrPolicyItem = z.infer<
  typeof RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema
>

export const RRSetRoutingPolicyWrrPolicySchema = z
  .object({
    items: z.array(RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema).exactOptional(),
    kind: z.string().default('dns#rRSetRoutingPolicyWrrPolicy').exactOptional(),
  })
  .meta({
    description: 'Configures a RRSetRoutingPolicy that routes in a weighted round robin fashion.',
  })

export type RRSetRoutingPolicyWrrPolicy = z.infer<typeof RRSetRoutingPolicyWrrPolicySchema>

export const RRSetRoutingPolicySchema = z
  .object({
    geo: RRSetRoutingPolicyGeoPolicySchema.exactOptional(),
    healthCheck: z
      .string()
      .meta({
        description:
          'The selfLink attribute of the HealthCheck resource to use for this RRSetRoutingPolicy. https://cloud.google.com/compute/docs/reference/rest/v1/healthChecks',
      })
      .exactOptional(),
    kind: z.string().default('dns#rRSetRoutingPolicy').exactOptional(),
    primaryBackup: RRSetRoutingPolicyPrimaryBackupPolicySchema.exactOptional(),
    wrr: RRSetRoutingPolicyWrrPolicySchema.exactOptional(),
  })
  .meta({
    description:
      'A RRSetRoutingPolicy represents ResourceRecordSet data that is returned dynamically with the response varying based on configured properties such as geolocation or by weighted random selection.',
  })

export type RRSetRoutingPolicy = z.infer<typeof RRSetRoutingPolicySchema>

export const ResourceRecordSetSchema = z
  .object({
    kind: z.string().default('dns#resourceRecordSet').exactOptional(),
    name: z.string().meta({ description: 'For example, www.example.com.' }).exactOptional(),
    routingPolicy: RRSetRoutingPolicySchema.meta({
      description:
        'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
    }).exactOptional(),
    rrdatas: z
      .array(z.string())
      .meta({
        description:
          'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
      })
      .exactOptional(),
    signatureRrdatas: z
      .array(z.string())
      .meta({ description: 'As defined in RFC 4034 (section 3.2).' })
      .exactOptional(),
    ttl: z
      .int32()
      .meta({
        description: 'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The identifier of a supported record type. See the list of Supported DNS record types.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A unit of data that is returned by the DNS servers.' })

export type ResourceRecordSet = z.infer<typeof ResourceRecordSetSchema>

export const ChangeSchema = z
  .object({
    additions: z
      .array(ResourceRecordSetSchema)
      .meta({ description: 'Which ResourceRecordSets to add?' })
      .exactOptional(),
    deletions: z
      .array(ResourceRecordSetSchema)
      .meta({
        description: 'Which ResourceRecordSets to remove? Must match existing data exactly.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      })
      .exactOptional(),
    isServing: z
      .boolean()
      .meta({ description: 'If the DNS queries for the zone will be served.' })
      .exactOptional(),
    kind: z.string().default('dns#change').exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
      })
      .exactOptional(),
    status: z
      .enum(['PENDING', 'DONE'])
      .meta({
        description:
          'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Change represents a set of ResourceRecordSet additions and deletions applied atomically to a ManagedZone. ResourceRecordSets within a ManagedZone are modified by creating a new Change element in the Changes collection. In turn the Changes collection also records the past modifications to the ResourceRecordSets in a ManagedZone. The current state of the ManagedZone is the sum effect of applying all Change elements in the Changes collection in sequence.',
  })

export type Change = z.infer<typeof ChangeSchema>

export const ResponseHeaderSchema = z
  .object({
    operationId: z
      .string()
      .meta({
        description:
          'For mutating operation requests that completed successfully. This is the client_operation_id if the client specified it, otherwise it is generated by the server (output only).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Elements common to every response.' })

export type ResponseHeader = z.infer<typeof ResponseHeaderSchema>

export const ChangesListResponseSchema = z
  .object({
    changes: z.array(ChangeSchema).meta({ description: 'The requested changes.' }).exactOptional(),
    header: ResponseHeaderSchema.exactOptional(),
    kind: z
      .string()
      .default('dns#changesListResponse')
      .meta({ description: 'Type of resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a "snapshot" of collections larger than the maximum page size.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The response to a request to enumerate Changes to a ResourceRecordSets collection.',
  })

export type ChangesListResponse = z.infer<typeof ChangesListResponseSchema>

export const DnsKeyDigestSchema = z.object({
  digest: z
    .string()
    .meta({
      description:
        'The base-16 encoded bytes of this digest. Suitable for use in a DS resource record.',
    })
    .exactOptional(),
  type: z
    .enum(['SHA1', 'SHA256', 'SHA384'])
    .meta({ description: 'Specifies the algorithm used to calculate this digest.' })
    .exactOptional(),
})

export type DnsKeyDigest = z.infer<typeof DnsKeyDigestSchema>

export const DnsKeySchema = z
  .object({
    algorithm: z
      .enum(['RSASHA1', 'RSASHA256', 'RSASHA512', 'ECDSAP256SHA256', 'ECDSAP384SHA384'])
      .meta({
        description:
          'String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time.',
      })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.",
      })
      .exactOptional(),
    digests: z
      .array(DnsKeyDigestSchema)
      .meta({
        description:
          'Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description:
          'Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.',
      })
      .exactOptional(),
    keyLength: z
      .uint32()
      .meta({
        description: 'Length of the key in bits. Specified at creation time, and then immutable.',
      })
      .exactOptional(),
    keyTag: z
      .int32()
      .meta({
        description:
          "The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.",
      })
      .exactOptional(),
    kind: z.string().default('dns#dnsKey').exactOptional(),
    publicKey: z
      .string()
      .meta({ description: 'Base64 encoded public half of this key. Output only.' })
      .exactOptional(),
    type: z
      .enum(['KEY_SIGNING', 'ZONE_SIGNING'])
      .meta({
        description:
          'One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A DNSSEC key pair.' })

export type DnsKey = z.infer<typeof DnsKeySchema>

export const DnsKeySpecSchema = z
  .object({
    algorithm: z
      .enum(['RSASHA1', 'RSASHA256', 'RSASHA512', 'ECDSAP256SHA256', 'ECDSAP384SHA384'])
      .meta({ description: 'String mnemonic specifying the DNSSEC algorithm of this key.' })
      .exactOptional(),
    keyLength: z.uint32().meta({ description: 'Length of the keys in bits.' }).exactOptional(),
    keyType: z
      .enum(['KEY_SIGNING', 'ZONE_SIGNING'])
      .meta({
        description:
          'Specifies whether this is a key signing key (KSK) or a zone signing key (ZSK). Key signing keys have the Secure Entry Point flag set and, when active, are only used to sign resource record sets of type DNSKEY. Zone signing keys do not have the Secure Entry Point flag set and are used to sign all other types of resource record sets.',
      })
      .exactOptional(),
    kind: z.string().default('dns#dnsKeySpec').exactOptional(),
  })
  .meta({
    description:
      'Parameters for DnsKey key generation. Used for generating initial keys for a new ManagedZone and as default when adding a new DnsKey.',
  })

export type DnsKeySpec = z.infer<typeof DnsKeySpecSchema>

export const DnsKeysListResponseSchema = z
  .object({
    dnsKeys: z
      .array(DnsKeySchema)
      .meta({ description: 'The requested resources.' })
      .exactOptional(),
    header: ResponseHeaderSchema.exactOptional(),
    kind: z
      .string()
      .default('dns#dnsKeysListResponse')
      .meta({ description: 'Type of resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. In this way you can retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. There is no way to retrieve a "snapshot" of collections larger than the maximum page size.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response to a request to enumerate DnsKeys in a ManagedZone.' })

export type DnsKeysListResponse = z.infer<typeof DnsKeysListResponseSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const GoogleIamV1AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type GoogleIamV1AuditLogConfig = z.infer<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(GoogleIamV1AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type GoogleIamV1AuditConfig = z.infer<typeof GoogleIamV1AuditConfigSchema>

export const GoogleIamV1BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = z.infer<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GoogleIamV1GetPolicyOptions = z.infer<typeof GoogleIamV1GetPolicyOptionsSchema>

export const GoogleIamV1GetIamPolicyRequestSchema = z
  .object({
    options: GoogleIamV1GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GoogleIamV1GetIamPolicyRequest = z.infer<typeof GoogleIamV1GetIamPolicyRequestSchema>

export const GoogleIamV1PolicySchema = z
  .object({
    auditConfigs: z
      .array(GoogleIamV1AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(GoogleIamV1BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type GoogleIamV1Policy = z.infer<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = z
  .object({
    policy: GoogleIamV1PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = z.infer<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = z.infer<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = z.infer<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const ManagedZoneCloudLoggingConfigSchema = z
  .object({
    enableLogging: z
      .boolean()
      .meta({
        description:
          'If set, enable query logging for this ManagedZone. False by default, making logging opt-in.',
      })
      .exactOptional(),
    kind: z.string().default('dns#managedZoneCloudLoggingConfig').exactOptional(),
  })
  .meta({ description: 'Cloud Logging configurations for publicly visible zones.' })

export type ManagedZoneCloudLoggingConfig = z.infer<typeof ManagedZoneCloudLoggingConfigSchema>

export const ManagedZoneDnsSecConfigSchema = z.object({
  defaultKeySpecs: z
    .array(DnsKeySpecSchema)
    .meta({
      description:
        'Specifies parameters for generating initial DnsKeys for this ManagedZone. Can only be changed while the state is OFF.',
    })
    .exactOptional(),
  kind: z.string().default('dns#managedZoneDnsSecConfig').exactOptional(),
  nonExistence: z
    .enum(['NSEC', 'NSEC3'])
    .meta({
      description:
        'Specifies the mechanism for authenticated denial-of-existence responses. Can only be changed while the state is OFF.',
    })
    .exactOptional(),
  state: z
    .enum(['OFF', 'ON', 'TRANSFER'])
    .meta({ description: 'Specifies whether DNSSEC is enabled, and what mode it is in.' })
    .exactOptional(),
})

export type ManagedZoneDnsSecConfig = z.infer<typeof ManagedZoneDnsSecConfigSchema>

export const ManagedZoneForwardingConfigNameServerTargetSchema = z.object({
  forwardingPath: z
    .enum(['DEFAULT', 'PRIVATE'])
    .meta({
      description:
        'Forwarding path for this NameServerTarget. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on IP address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
    })
    .exactOptional(),
  ipv4Address: z
    .string()
    .meta({ description: 'IPv4 address of a target name server.' })
    .exactOptional(),
  ipv6Address: z
    .string()
    .meta({
      description:
        'IPv6 address of a target name server. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
    })
    .exactOptional(),
  kind: z.string().default('dns#managedZoneForwardingConfigNameServerTarget').exactOptional(),
})

export type ManagedZoneForwardingConfigNameServerTarget = z.infer<
  typeof ManagedZoneForwardingConfigNameServerTargetSchema
>

export const ManagedZoneForwardingConfigSchema = z.object({
  kind: z.string().default('dns#managedZoneForwardingConfig').exactOptional(),
  targetNameServers: z
    .array(ManagedZoneForwardingConfigNameServerTargetSchema)
    .meta({
      description:
        'List of target name servers to forward to. Cloud DNS selects the best available name server if more than one target is given.',
    })
    .exactOptional(),
})

export type ManagedZoneForwardingConfig = z.infer<typeof ManagedZoneForwardingConfigSchema>

export const ManagedZonePeeringConfigTargetNetworkSchema = z.object({
  deactivateTime: z
    .string()
    .meta({
      description:
        'The time at which the zone was deactivated, in RFC 3339 date-time format. An empty string indicates that the peering connection is active. The producer network can deactivate a zone. The zone is automatically deactivated if the producer network that the zone targeted is deleted. Output only.',
    })
    .exactOptional(),
  kind: z.string().default('dns#managedZonePeeringConfigTargetNetwork').exactOptional(),
  networkUrl: z
    .string()
    .meta({
      description:
        'The fully qualified URL of the VPC network to forward queries to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    })
    .exactOptional(),
})

export type ManagedZonePeeringConfigTargetNetwork = z.infer<
  typeof ManagedZonePeeringConfigTargetNetworkSchema
>

export const ManagedZonePeeringConfigSchema = z.object({
  kind: z.string().default('dns#managedZonePeeringConfig').exactOptional(),
  targetNetwork: ManagedZonePeeringConfigTargetNetworkSchema.meta({
    description: 'The network with which to peer.',
  }).exactOptional(),
})

export type ManagedZonePeeringConfig = z.infer<typeof ManagedZonePeeringConfigSchema>

export const ManagedZonePrivateVisibilityConfigGKEClusterSchema = z.object({
  gkeClusterName: z
    .string()
    .meta({
      description:
        'The resource name of the cluster to bind this ManagedZone to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
    })
    .exactOptional(),
  kind: z.string().default('dns#managedZonePrivateVisibilityConfigGKECluster').exactOptional(),
})

export type ManagedZonePrivateVisibilityConfigGKECluster = z.infer<
  typeof ManagedZonePrivateVisibilityConfigGKEClusterSchema
>

export const ManagedZonePrivateVisibilityConfigNetworkSchema = z.object({
  kind: z.string().default('dns#managedZonePrivateVisibilityConfigNetwork').exactOptional(),
  networkUrl: z
    .string()
    .meta({
      description:
        'The fully qualified URL of the VPC network to bind to. Format this URL like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    })
    .exactOptional(),
})

export type ManagedZonePrivateVisibilityConfigNetwork = z.infer<
  typeof ManagedZonePrivateVisibilityConfigNetworkSchema
>

export const ManagedZonePrivateVisibilityConfigSchema = z.object({
  gkeClusters: z
    .array(ManagedZonePrivateVisibilityConfigGKEClusterSchema)
    .meta({ description: 'The list of Google Kubernetes Engine clusters that can see this zone.' })
    .exactOptional(),
  kind: z.string().default('dns#managedZonePrivateVisibilityConfig').exactOptional(),
  networks: z
    .array(ManagedZonePrivateVisibilityConfigNetworkSchema)
    .meta({ description: 'The list of VPC networks that can see this zone.' })
    .exactOptional(),
})

export type ManagedZonePrivateVisibilityConfig = z.infer<
  typeof ManagedZonePrivateVisibilityConfigSchema
>

export const ManagedZoneReverseLookupConfigSchema = z.object({
  kind: z.string().default('dns#managedZoneReverseLookupConfig').exactOptional(),
})

export type ManagedZoneReverseLookupConfig = z.infer<typeof ManagedZoneReverseLookupConfigSchema>

export const ManagedZoneServiceDirectoryConfigNamespaceSchema = z.object({
  deletionTime: z
    .string()
    .meta({
      description:
        'The time that the namespace backing this zone was deleted; an empty string if it still exists. This is in RFC3339 text format. Output only.',
    })
    .exactOptional(),
  kind: z.string().default('dns#managedZoneServiceDirectoryConfigNamespace').exactOptional(),
  namespaceUrl: z
    .string()
    .meta({
      description:
        'The fully qualified URL of the namespace associated with the zone. Format must be https://servicedirectory.googleapis.com/v1/projects/{project}/locations/{location}/namespaces/{namespace}',
    })
    .exactOptional(),
})

export type ManagedZoneServiceDirectoryConfigNamespace = z.infer<
  typeof ManagedZoneServiceDirectoryConfigNamespaceSchema
>

export const ManagedZoneServiceDirectoryConfigSchema = z
  .object({
    kind: z.string().default('dns#managedZoneServiceDirectoryConfig').exactOptional(),
    namespace: ManagedZoneServiceDirectoryConfigNamespaceSchema.meta({
      description: 'Contains information about the namespace associated with the zone.',
    }).exactOptional(),
  })
  .meta({ description: 'Contains information about Service Directory-backed zones.' })

export type ManagedZoneServiceDirectoryConfig = z.infer<
  typeof ManagedZoneServiceDirectoryConfigSchema
>

export const ManagedZoneSchema = z
  .object({
    cloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema.exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
      })
      .exactOptional(),
    dnsName: z
      .string()
      .meta({ description: 'The DNS name of this managed zone, for instance "example.com.".' })
      .exactOptional(),
    dnssecConfig: ManagedZoneDnsSecConfigSchema.meta({
      description: 'DNSSEC configuration.',
    }).exactOptional(),
    forwardingConfig: ManagedZoneForwardingConfigSchema.meta({
      description:
        'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the resource; defined by the server (output only)',
      })
      .exactOptional(),
    kind: z.string().default('dns#managedZone').exactOptional(),
    labels: z.record(z.string(), z.string()).meta({ description: 'User labels.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
      })
      .exactOptional(),
    nameServerSet: z
      .string()
      .meta({
        description:
          'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
      })
      .exactOptional(),
    nameServers: z
      .array(z.string())
      .meta({
        description:
          'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
      })
      .exactOptional(),
    peeringConfig: ManagedZonePeeringConfigSchema.meta({
      description:
        'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
    }).exactOptional(),
    privateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema.meta({
      description:
        'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
    }).exactOptional(),
    reverseLookupConfig: ManagedZoneReverseLookupConfigSchema.meta({
      description:
        'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
    }).exactOptional(),
    serviceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema.meta({
      description:
        'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
    }).exactOptional(),
    visibility: z
      .enum(['PUBLIC', 'PRIVATE'])
      .meta({
        description:
          "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A zone is a subtree of the DNS namespace under one administrative responsibility. A ManagedZone is a resource that represents a DNS zone hosted by the Cloud DNS service.',
  })

export type ManagedZone = z.infer<typeof ManagedZoneSchema>

export const OperationDnsKeyContextSchema = z.object({
  newValue: DnsKeySchema.meta({
    description: 'The post-operation DnsKey resource.',
  }).exactOptional(),
  oldValue: DnsKeySchema.meta({
    description: 'The pre-operation DnsKey resource.',
  }).exactOptional(),
})

export type OperationDnsKeyContext = z.infer<typeof OperationDnsKeyContextSchema>

export const OperationManagedZoneContextSchema = z.object({
  newValue: ManagedZoneSchema.meta({
    description: 'The post-operation ManagedZone resource.',
  }).exactOptional(),
  oldValue: ManagedZoneSchema.meta({
    description: 'The pre-operation ManagedZone resource.',
  }).exactOptional(),
})

export type OperationManagedZoneContext = z.infer<typeof OperationManagedZoneContextSchema>

export const OperationSchema = z
  .object({
    dnsKeyContext: OperationDnsKeyContextSchema.meta({
      description: 'Only populated if the operation targeted a DnsKey (output only).',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for the resource. This is the client_operation_id if the client specified it when the mutation was initiated, otherwise, it is generated by the server. The name must be 1-63 characters long and match the regular expression [-a-z0-9]? (output only)',
      })
      .exactOptional(),
    kind: z.string().default('dns#operation').exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The time that this operation was started by the server. This is in RFC3339 text format (output only).',
      })
      .exactOptional(),
    status: z
      .enum(['PENDING', 'DONE'])
      .meta({
        description:
          'Status of the operation. Can be one of the following: "PENDING" or "DONE" (output only). A status of "DONE" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of the operation. Operations include insert, update, and delete (output only).',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'User who requested the operation, for example: user@example.com. cloud-dns-system for operations automatically done by the system. (output only)',
      })
      .exactOptional(),
    zoneContext: OperationManagedZoneContextSchema.meta({
      description: 'Only populated if the operation targeted a ManagedZone (output only).',
    }).exactOptional(),
  })
  .meta({
    description:
      'An operation represents a successful mutation performed on a Cloud DNS resource. Operations provide: - An audit log of server resource mutations. - A way to recover/retry API calls in the case where the response is never received by the caller. Use the caller specified client_operation_id.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ManagedZoneOperationsListResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  kind: z.string().default('dns#managedZoneOperationsListResponse').exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    })
    .exactOptional(),
  operations: z
    .array(OperationSchema)
    .meta({ description: 'The operation resources.' })
    .exactOptional(),
})

export type ManagedZoneOperationsListResponse = z.infer<
  typeof ManagedZoneOperationsListResponseSchema
>

export const ManagedZonesListResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  kind: z
    .string()
    .default('dns#managedZonesListResponse')
    .meta({ description: 'Type of resource.' })
    .exactOptional(),
  managedZones: z
    .array(ManagedZoneSchema)
    .meta({ description: 'The managed zone resources.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    })
    .exactOptional(),
})

export type ManagedZonesListResponse = z.infer<typeof ManagedZonesListResponseSchema>

export const PolicyAlternativeNameServerConfigTargetNameServerSchema = z.object({
  forwardingPath: z
    .enum(['DEFAULT', 'PRIVATE'])
    .meta({
      description:
        'Forwarding path for this TargetNameServer. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
    })
    .exactOptional(),
  ipv4Address: z
    .string()
    .meta({ description: 'IPv4 address to forward queries to.' })
    .exactOptional(),
  ipv6Address: z
    .string()
    .meta({
      description:
        'IPv6 address to forward to. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
    })
    .exactOptional(),
  kind: z.string().default('dns#policyAlternativeNameServerConfigTargetNameServer').exactOptional(),
})

export type PolicyAlternativeNameServerConfigTargetNameServer = z.infer<
  typeof PolicyAlternativeNameServerConfigTargetNameServerSchema
>

export const PolicyAlternativeNameServerConfigSchema = z.object({
  kind: z.string().default('dns#policyAlternativeNameServerConfig').exactOptional(),
  targetNameServers: z
    .array(PolicyAlternativeNameServerConfigTargetNameServerSchema)
    .meta({
      description:
        'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
    })
    .exactOptional(),
})

export type PolicyAlternativeNameServerConfig = z.infer<
  typeof PolicyAlternativeNameServerConfigSchema
>

export const PolicyNetworkSchema = z.object({
  kind: z.string().default('dns#policyNetwork').exactOptional(),
  networkUrl: z
    .string()
    .meta({
      description:
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    })
    .exactOptional(),
})

export type PolicyNetwork = z.infer<typeof PolicyNetworkSchema>

export const PolicySchema = z
  .object({
    alternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema.meta({
      description:
        'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
      })
      .exactOptional(),
    enableInboundForwarding: z
      .boolean()
      .meta({
        description:
          'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
      })
      .exactOptional(),
    enableLogging: z
      .boolean()
      .meta({
        description:
          'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      })
      .exactOptional(),
    kind: z.string().default('dns#policy').exactOptional(),
    name: z.string().meta({ description: 'User-assigned name for this policy.' }).exactOptional(),
    networks: z
      .array(PolicyNetworkSchema)
      .meta({
        description: 'List of network names specifying networks to which this policy is applied.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A policy is a collection of DNS rules applied to one or more Virtual Private Cloud resources.',
  })

export type Policy = z.infer<typeof PolicySchema>

export const PoliciesListResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  kind: z
    .string()
    .default('dns#policiesListResponse')
    .meta({ description: 'Type of resource.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    })
    .exactOptional(),
  policies: z.array(PolicySchema).meta({ description: 'The policy resources.' }).exactOptional(),
})

export type PoliciesListResponse = z.infer<typeof PoliciesListResponseSchema>

export const PoliciesPatchResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  policy: PolicySchema.exactOptional(),
})

export type PoliciesPatchResponse = z.infer<typeof PoliciesPatchResponseSchema>

export const PoliciesUpdateResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  policy: PolicySchema.exactOptional(),
})

export type PoliciesUpdateResponse = z.infer<typeof PoliciesUpdateResponseSchema>

export const QuotaSchema = z
  .object({
    dnsKeysPerManagedZone: z
      .int32()
      .meta({ description: 'Maximum allowed number of DnsKeys per ManagedZone.' })
      .exactOptional(),
    gkeClustersPerManagedZone: z
      .int32()
      .meta({
        description:
          'Maximum allowed number of GKE clusters to which a privately scoped zone can be attached.',
      })
      .exactOptional(),
    gkeClustersPerPolicy: z
      .int32()
      .meta({ description: 'Maximum allowed number of GKE clusters per policy.' })
      .exactOptional(),
    gkeClustersPerResponsePolicy: z
      .int32()
      .meta({ description: 'Maximum allowed number of GKE clusters per response policy.' })
      .exactOptional(),
    itemsPerRoutingPolicy: z
      .int32()
      .meta({ description: 'Maximum allowed number of items per routing policy.' })
      .exactOptional(),
    kind: z.string().default('dns#quota').exactOptional(),
    managedZones: z
      .int32()
      .meta({ description: 'Maximum allowed number of managed zones in the project.' })
      .exactOptional(),
    managedZonesPerGkeCluster: z
      .int32()
      .meta({
        description:
          'Maximum allowed number of managed zones which can be attached to a GKE cluster.',
      })
      .exactOptional(),
    managedZonesPerNetwork: z
      .int32()
      .meta({
        description: 'Maximum allowed number of managed zones which can be attached to a network.',
      })
      .exactOptional(),
    nameserversPerDelegation: z
      .int32()
      .meta({ description: 'Maximum number of nameservers per delegation, meant to prevent abuse' })
      .exactOptional(),
    networksPerManagedZone: z
      .int32()
      .meta({
        description:
          'Maximum allowed number of networks to which a privately scoped zone can be attached.',
      })
      .exactOptional(),
    networksPerPolicy: z
      .int32()
      .meta({ description: 'Maximum allowed number of networks per policy.' })
      .exactOptional(),
    networksPerResponsePolicy: z
      .int32()
      .meta({ description: 'Maximum allowed number of networks per response policy.' })
      .exactOptional(),
    peeringZonesPerTargetNetwork: z
      .int32()
      .meta({
        description:
          'Maximum allowed number of consumer peering zones per target network owned by this producer project',
      })
      .exactOptional(),
    policies: z
      .int32()
      .meta({ description: 'Maximum allowed number of policies per project.' })
      .exactOptional(),
    resourceRecordsPerRrset: z
      .int32()
      .meta({ description: 'Maximum allowed number of ResourceRecords per ResourceRecordSet.' })
      .exactOptional(),
    responsePolicies: z
      .int32()
      .meta({ description: 'Maximum allowed number of response policies per project.' })
      .exactOptional(),
    responsePolicyRulesPerResponsePolicy: z
      .int32()
      .meta({ description: 'Maximum allowed number of rules per response policy.' })
      .exactOptional(),
    rrsetAdditionsPerChange: z
      .int32()
      .meta({
        description:
          'Maximum allowed number of ResourceRecordSets to add per ChangesCreateRequest.',
      })
      .exactOptional(),
    rrsetDeletionsPerChange: z
      .int32()
      .meta({
        description:
          'Maximum allowed number of ResourceRecordSets to delete per ChangesCreateRequest.',
      })
      .exactOptional(),
    rrsetsPerManagedZone: z
      .int32()
      .meta({
        description: 'Maximum allowed number of ResourceRecordSets per zone in the project.',
      })
      .exactOptional(),
    targetNameServersPerManagedZone: z
      .int32()
      .meta({
        description: 'Maximum allowed number of target name servers per managed forwarding zone.',
      })
      .exactOptional(),
    targetNameServersPerPolicy: z
      .int32()
      .meta({
        description: 'Maximum allowed number of alternative target name servers per policy.',
      })
      .exactOptional(),
    totalRrdataSizePerChange: z
      .int32()
      .meta({
        description: 'Maximum allowed size for total rrdata in one ChangesCreateRequest in bytes.',
      })
      .exactOptional(),
    whitelistedKeySpecs: z
      .array(DnsKeySpecSchema)
      .meta({ description: 'DNSSEC algorithm and key length types that can be used for DnsKeys.' })
      .exactOptional(),
  })
  .meta({ description: 'Limits associated with a Project.' })

export type Quota = z.infer<typeof QuotaSchema>

export const ProjectSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'User assigned unique identifier for the resource (output only).' })
      .exactOptional(),
    kind: z.string().default('dns#project').exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique numeric identifier for the resource; defined by the server (output only).',
      })
      .exactOptional(),
    quota: QuotaSchema.meta({
      description: 'Quotas assigned to this project (output only).',
    }).exactOptional(),
  })
  .meta({
    description:
      'A project resource. The project is a top level container for resources including Cloud DNS ManagedZones. Projects can be created only in the APIs console. Next tag: 7.',
  })

export type Project = z.infer<typeof ProjectSchema>

export const ResourceRecordSetsListResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  kind: z
    .string()
    .default('dns#resourceRecordSetsListResponse')
    .meta({ description: 'Type of resource.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even larger collections, one page at a time. However, if the collection changes between paginated list requests, the set of elements returned is an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    })
    .exactOptional(),
  rrsets: z
    .array(ResourceRecordSetSchema)
    .meta({ description: 'The resource record set resources.' })
    .exactOptional(),
})

export type ResourceRecordSetsListResponse = z.infer<typeof ResourceRecordSetsListResponseSchema>

export const ResponsePolicyGKEClusterSchema = z.object({
  gkeClusterName: z
    .string()
    .meta({
      description:
        'The resource name of the cluster to bind this response policy to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
    })
    .exactOptional(),
  kind: z.string().default('dns#responsePolicyGKECluster').exactOptional(),
})

export type ResponsePolicyGKECluster = z.infer<typeof ResponsePolicyGKEClusterSchema>

export const ResponsePolicyNetworkSchema = z.object({
  kind: z.string().default('dns#responsePolicyNetwork').exactOptional(),
  networkUrl: z
    .string()
    .meta({
      description:
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    })
    .exactOptional(),
})

export type ResponsePolicyNetwork = z.infer<typeof ResponsePolicyNetworkSchema>

export const ResponsePolicySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'User-provided description for this Response Policy.' })
      .exactOptional(),
    gkeClusters: z
      .array(ResponsePolicyGKEClusterSchema)
      .meta({
        description:
          'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the resource; defined by the server (output only).',
      })
      .exactOptional(),
    kind: z.string().default('dns#responsePolicy').exactOptional(),
    labels: z.record(z.string(), z.string()).meta({ description: 'User labels.' }).exactOptional(),
    networks: z
      .array(ResponsePolicyNetworkSchema)
      .meta({
        description: 'List of network names specifying networks to which this policy is applied.',
      })
      .exactOptional(),
    responsePolicyName: z
      .string()
      .meta({ description: 'User assigned name for this Response Policy.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Response Policy is a collection of selectors that apply to queries made against one or more Virtual Private Cloud networks.',
  })

export type ResponsePolicy = z.infer<typeof ResponsePolicySchema>

export const ResponsePoliciesListResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The presence of this field indicates that more results exist following your last page of results in pagination order. To fetch them, make another list request by using this value as your page token. This lets you view the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    })
    .exactOptional(),
  responsePolicies: z
    .array(ResponsePolicySchema)
    .meta({ description: 'The Response Policy resources.' })
    .exactOptional(),
})

export type ResponsePoliciesListResponse = z.infer<typeof ResponsePoliciesListResponseSchema>

export const ResponsePoliciesPatchResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  responsePolicy: ResponsePolicySchema.exactOptional(),
})

export type ResponsePoliciesPatchResponse = z.infer<typeof ResponsePoliciesPatchResponseSchema>

export const ResponsePoliciesUpdateResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  responsePolicy: ResponsePolicySchema.exactOptional(),
})

export type ResponsePoliciesUpdateResponse = z.infer<typeof ResponsePoliciesUpdateResponseSchema>

export const ResponsePolicyRuleLocalDataSchema = z.object({
  localDatas: z
    .array(ResourceRecordSetSchema)
    .meta({
      description:
        'All resource record sets for this selector, one per resource record type. The name must match the dns_name.',
    })
    .exactOptional(),
})

export type ResponsePolicyRuleLocalData = z.infer<typeof ResponsePolicyRuleLocalDataSchema>

export const ResponsePolicyRuleSchema = z
  .object({
    behavior: z
      .enum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'])
      .meta({ description: 'Answer this query with a behavior rather than DNS data.' })
      .exactOptional(),
    dnsName: z
      .string()
      .meta({
        description:
          'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
      })
      .exactOptional(),
    kind: z.string().default('dns#responsePolicyRule').exactOptional(),
    localData: ResponsePolicyRuleLocalDataSchema.meta({
      description:
        'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
    }).exactOptional(),
    ruleName: z
      .string()
      .meta({ description: 'An identifier for this rule. Must be unique with the ResponsePolicy.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Response Policy Rule is a selector that applies its behavior to queries that match the selector. Selectors are DNS names, which may be wildcards or exact matches. Each DNS query subject to a Response Policy matches at most one ResponsePolicyRule, as identified by the dns_name field with the longest matching suffix.',
  })

export type ResponsePolicyRule = z.infer<typeof ResponsePolicyRuleSchema>

export const ResponsePolicyRulesListResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    })
    .exactOptional(),
  responsePolicyRules: z
    .array(ResponsePolicyRuleSchema)
    .meta({ description: 'The Response Policy Rule resources.' })
    .exactOptional(),
})

export type ResponsePolicyRulesListResponse = z.infer<typeof ResponsePolicyRulesListResponseSchema>

export const ResponsePolicyRulesPatchResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  responsePolicyRule: ResponsePolicyRuleSchema.exactOptional(),
})

export type ResponsePolicyRulesPatchResponse = z.infer<
  typeof ResponsePolicyRulesPatchResponseSchema
>

export const ResponsePolicyRulesUpdateResponseSchema = z.object({
  header: ResponseHeaderSchema.exactOptional(),
  responsePolicyRule: ResponsePolicyRuleSchema.exactOptional(),
})

export type ResponsePolicyRulesUpdateResponse = z.infer<
  typeof ResponsePolicyRulesUpdateResponseSchema
>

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
  param: z.object({ project: z.string(), location: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
  response: ProjectSchema,
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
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
    dnsName: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ManagedZonesListResponseSchema,
})

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
  json: ManagedZoneSchema,
  response: ManagedZoneSchema,
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    response: ManagedZoneSchema,
  },
)

export const putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ManagedZoneSchema,
    response: OperationSchema,
  },
)

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ManagedZoneSchema,
    response: OperationSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      sortBy: z.literal('CHANGE_SEQUENCE').exactOptional(),
      sortOrder: z.string().exactOptional(),
    }),
    response: ChangesListResponseSchema,
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ChangeSchema,
    response: ChangeSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      managedZone: z.string(),
      changeId: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    response: ChangeSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      digestType: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: DnsKeysListResponseSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      managedZone: z.string(),
      dnsKeyId: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
      digestType: z.string().exactOptional(),
    }),
    response: DnsKeySchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      sortBy: z.enum(['START_TIME', 'ID']).exactOptional(),
    }),
    response: ManagedZoneOperationsListResponseSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      managedZone: z.string(),
      operation: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    response: OperationSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      pageToken: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
    response: ResourceRecordSetsListResponseSchema,
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), managedZone: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ResourceRecordSetSchema,
    response: ResourceRecordSetSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      managedZone: z.string(),
      name: z.string(),
      type: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    response: ResourceRecordSetSchema,
  })

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      managedZone: z.string(),
      name: z.string(),
      type: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      managedZone: z.string(),
      name: z.string(),
      type: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ResourceRecordSetSchema,
    response: ResourceRecordSetSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: PoliciesListResponseSchema,
})

export const postDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
  json: PolicySchema,
  response: PolicySchema,
})

export const getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), policy: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
  response: PolicySchema,
})

export const putDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), policy: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
  json: PolicySchema,
  response: PoliciesUpdateResponseSchema,
})

export const deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), policy: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
})

export const patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), policy: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
  json: PolicySchema,
  response: PoliciesPatchResponseSchema,
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ResponsePoliciesListResponseSchema,
})

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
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
    clientOperationId: z.string().exactOptional(),
  }),
  json: ResponsePolicySchema,
  response: ResponsePolicySchema,
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), responsePolicy: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    response: ResponsePolicySchema,
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), responsePolicy: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ResponsePolicySchema,
    response: ResponsePoliciesUpdateResponseSchema,
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), responsePolicy: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), responsePolicy: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ResponsePolicySchema,
    response: ResponsePoliciesPatchResponseSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), responsePolicy: z.string() }),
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ResponsePolicyRulesListResponseSchema,
  })

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), responsePolicy: z.string() }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ResponsePolicyRuleSchema,
    response: ResponsePolicyRuleSchema,
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      responsePolicy: z.string(),
      responsePolicyRule: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    response: ResponsePolicyRuleSchema,
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      responsePolicy: z.string(),
      responsePolicyRule: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ResponsePolicyRuleSchema,
    response: ResponsePolicyRulesUpdateResponseSchema,
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      responsePolicy: z.string(),
      responsePolicyRule: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      responsePolicy: z.string(),
      responsePolicyRule: z.string(),
    }),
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
      clientOperationId: z.string().exactOptional(),
    }),
    json: ResponsePolicyRuleSchema,
    response: ResponsePolicyRulesPatchResponseSchema,
  })

export const postDnsV2ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: GoogleIamV1GetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postDnsV2ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postDnsV2ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
