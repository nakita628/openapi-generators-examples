import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const RRSetRoutingPolicyLoadBalancerTargetSchema = Schema.Struct({
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The frontend IP address of the load balancer to health check.',
    }),
  ),
  ipProtocol: Schema.optionalKey(
    Schema.Literals(['UNDEFINED', 'TCP', 'UDP']).annotate({
      description: 'The protocol of the load balancer to health check.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#rRSetRoutingPolicyLoadBalancerTarget')),
  ),
  loadBalancerType: Schema.optionalKey(
    Schema.Literals(['NONE', 'GLOBAL_L7ILB', 'REGIONAL_L4ILB', 'REGIONAL_L7ILB']).annotate({
      description:
        "The type of load balancer specified by this target. This value must match the configuration of the load balancer located at the LoadBalancerTarget's IP address, port, and region. Use the following: - *regionalL4ilb*: for a regional internal passthrough Network Load Balancer. - *regionalL7ilb*: for a regional internal Application Load Balancer. - *globalL7ilb*: for a global internal Application Load Balancer. ",
    }),
  ),
  networkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified URL of the network that the load balancer is attached to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} .',
    }),
  ),
  port: Schema.optionalKey(
    Schema.String.annotate({ description: 'The configured port of the load balancer.' }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project ID in which the load balancer is located.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The region in which the load balancer is located.' }),
  ),
}).annotate({ description: 'The configuration for an individual load balancer to health check.' })

export type RRSetRoutingPolicyLoadBalancerTarget = Schema.Schema.Type<
  typeof RRSetRoutingPolicyLoadBalancerTargetSchema
>

export const RRSetRoutingPolicyHealthCheckTargetsSchema = Schema.Struct({
  externalEndpoints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Internet IP addresses to be health checked. The format matches the format of ResourceRecordSet.rrdata as defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1)',
    }),
  ),
  internalLoadBalancers: Schema.optionalKey(
    Schema.Array(RRSetRoutingPolicyLoadBalancerTargetSchema).annotate({
      description: 'Configuration for internal load balancers to be health checked.',
    }),
  ),
}).annotate({
  description:
    'HealthCheckTargets describes endpoints to health-check when responding to Routing Policy queries. Only the healthy endpoints will be included in the response. Only one of internal_load_balancer and external_endpoints should be set.',
})

export type RRSetRoutingPolicyHealthCheckTargets = Schema.Schema.Type<
  typeof RRSetRoutingPolicyHealthCheckTargetsSchema
>

export const RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema = Schema.Struct({
  healthCheckedTargets: Schema.optionalKey(
    RRSetRoutingPolicyHealthCheckTargetsSchema.annotate({
      description:
        'For A and AAAA types only. Endpoints to return in the query result only if they are healthy. These can be specified along with rrdata within this item.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#rRSetRoutingPolicyGeoPolicyGeoPolicyItem')),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The geo-location granularity is a GCP region. This location string should correspond to a GCP region. e.g. "us-east1", "southamerica-east1", "asia-east1", etc.',
    }),
  ),
  rrdatas: Schema.optionalKey(Schema.Array(Schema.String)),
  signatureRrdatas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "DNSSEC generated signatures for all the rrdata within this item. If health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
    }),
  ),
}).annotate({ description: 'ResourceRecordSet data for one geo location.' })

export type RRSetRoutingPolicyGeoPolicyGeoPolicyItem = Schema.Schema.Type<
  typeof RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema
>

export const RRSetRoutingPolicyGeoPolicySchema = Schema.Struct({
  enableFencing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Without fencing, if health check fails for all configured items in the current geo bucket, we failover to the next nearest geo bucket. With fencing, if health checking is enabled, as long as some targets in the current geo bucket are healthy, we return only the healthy targets. However, if all targets are unhealthy, we don't failover to the next nearest bucket; instead, we return all the items in the current bucket even when all targets are unhealthy.",
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema).annotate({
      description:
        'The primary geo routing configuration. If there are multiple items with the same location, an error is returned instead.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#rRSetRoutingPolicyGeoPolicy')),
  ),
}).annotate({
  description:
    'Configures a RRSetRoutingPolicy that routes based on the geo location of the querying user.',
})

export type RRSetRoutingPolicyGeoPolicy = Schema.Schema.Type<
  typeof RRSetRoutingPolicyGeoPolicySchema
>

export const RRSetRoutingPolicyPrimaryBackupPolicySchema = Schema.Struct({
  backupGeoTargets: Schema.optionalKey(
    RRSetRoutingPolicyGeoPolicySchema.annotate({
      description:
        'Backup targets provide a regional failover policy for the otherwise global primary targets. If serving state is set to BACKUP, this policy essentially becomes a geo routing policy.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#rRSetRoutingPolicyPrimaryBackupPolicy')),
  ),
  primaryTargets: Schema.optionalKey(
    RRSetRoutingPolicyHealthCheckTargetsSchema.annotate({
      description:
        'Endpoints that are health checked before making the routing decision. Unhealthy endpoints are omitted from the results. If all endpoints are unhealthy, we serve a response based on the backup_geo_targets.',
    }),
  ),
  trickleTraffic: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'When serving state is PRIMARY, this field provides the option of sending a small percentage of the traffic to the backup targets.',
    }),
  ),
}).annotate({
  description:
    'Configures a RRSetRoutingPolicy such that all queries are responded with the primary_targets if they are healthy. And if all of them are unhealthy, then we fallback to a geo localized policy.',
})

export type RRSetRoutingPolicyPrimaryBackupPolicy = Schema.Schema.Type<
  typeof RRSetRoutingPolicyPrimaryBackupPolicySchema
>

export const RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema = Schema.Struct({
  healthCheckedTargets: Schema.optionalKey(
    RRSetRoutingPolicyHealthCheckTargetsSchema.annotate({
      description:
        'Endpoints that are health checked before making the routing decision. The unhealthy endpoints are omitted from the result. If all endpoints within a bucket are unhealthy, we choose a different bucket (sampled with respect to its weight) for responding. If DNSSEC is enabled for this zone, only one of rrdata or health_checked_targets can be set.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#rRSetRoutingPolicyWrrPolicyWrrPolicyItem')),
  ),
  rrdatas: Schema.optionalKey(Schema.Array(Schema.String)),
  signatureRrdatas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "DNSSEC generated signatures for all the rrdata within this item. Note that if health checked targets are provided for DNSSEC enabled zones, there's a restriction of 1 IP address per item.",
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The weight corresponding to this WrrPolicyItem object. When multiple WrrPolicyItem objects are configured, the probability of returning an WrrPolicyItem object's data is proportional to its weight relative to the sum of weights configured for all items. This weight must be non-negative.",
    }),
  ),
}).annotate({
  description: 'A routing block which contains the routing information for one WRR item.',
})

export type RRSetRoutingPolicyWrrPolicyWrrPolicyItem = Schema.Schema.Type<
  typeof RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema
>

export const RRSetRoutingPolicyWrrPolicySchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema)),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#rRSetRoutingPolicyWrrPolicy')),
  ),
}).annotate({
  description: 'Configures a RRSetRoutingPolicy that routes in a weighted round robin fashion.',
})

export type RRSetRoutingPolicyWrrPolicy = Schema.Schema.Type<
  typeof RRSetRoutingPolicyWrrPolicySchema
>

export const RRSetRoutingPolicySchema = Schema.Struct({
  geo: Schema.optionalKey(RRSetRoutingPolicyGeoPolicySchema),
  healthCheck: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The selfLink attribute of the HealthCheck resource to use for this RRSetRoutingPolicy. https://cloud.google.com/compute/docs/reference/rest/v1/healthChecks',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#rRSetRoutingPolicy'))),
  primaryBackup: Schema.optionalKey(RRSetRoutingPolicyPrimaryBackupPolicySchema),
  wrr: Schema.optionalKey(RRSetRoutingPolicyWrrPolicySchema),
}).annotate({
  description:
    'A RRSetRoutingPolicy represents ResourceRecordSet data that is returned dynamically with the response varying based on configured properties such as geolocation or by weighted random selection.',
})

export type RRSetRoutingPolicy = Schema.Schema.Type<typeof RRSetRoutingPolicySchema>

export const ResourceRecordSetSchema = Schema.Struct({
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#resourceRecordSet'))),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'For example, www.example.com.' }),
  ),
  routingPolicy: Schema.optionalKey(
    RRSetRoutingPolicySchema.annotate({
      description:
        'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
    }),
  ),
  rrdatas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
    }),
  ),
  signatureRrdatas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'As defined in RFC 4034 (section 3.2).' }),
  ),
  ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of a supported record type. See the list of Supported DNS record types.',
    }),
  ),
}).annotate({ description: 'A unit of data that is returned by the DNS servers.' })

export type ResourceRecordSet = Schema.Schema.Type<typeof ResourceRecordSetSchema>

export const ChangeSchema = Schema.Struct({
  additions: Schema.optionalKey(
    Schema.Array(ResourceRecordSetSchema).annotate({
      description: 'Which ResourceRecordSets to add?',
    }),
  ),
  deletions: Schema.optionalKey(
    Schema.Array(ResourceRecordSetSchema).annotate({
      description: 'Which ResourceRecordSets to remove? Must match existing data exactly.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the resource; defined by the server (output only).',
    }),
  ),
  isServing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the DNS queries for the zone will be served.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#change'))),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'DONE']).annotate({
      description:
        'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
    }),
  ),
}).annotate({
  description:
    'A Change represents a set of ResourceRecordSet additions and deletions applied atomically to a ManagedZone. ResourceRecordSets within a ManagedZone are modified by creating a new Change element in the Changes collection. In turn the Changes collection also records the past modifications to the ResourceRecordSets in a ManagedZone. The current state of the ManagedZone is the sum effect of applying all Change elements in the Changes collection in sequence.',
})

export type Change = Schema.Schema.Type<typeof ChangeSchema>

export const ResponseHeaderSchema = Schema.Struct({
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For mutating operation requests that completed successfully. This is the client_operation_id if the client specified it, otherwise it is generated by the server (output only).',
    }),
  ),
}).annotate({ description: 'Elements common to every response.' })

export type ResponseHeader = Schema.Schema.Type<typeof ResponseHeaderSchema>

export const ChangesListResponseSchema = Schema.Struct({
  changes: Schema.optionalKey(
    Schema.Array(ChangeSchema).annotate({ description: 'The requested changes.' }),
  ),
  header: Schema.optionalKey(ResponseHeaderSchema),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#changesListResponse')),
  ).annotate({ description: 'Type of resource.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a "snapshot" of collections larger than the maximum page size.',
    }),
  ),
}).annotate({
  description: 'The response to a request to enumerate Changes to a ResourceRecordSets collection.',
})

export type ChangesListResponse = Schema.Schema.Type<typeof ChangesListResponseSchema>

export const DnsKeyDigestSchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base-16 encoded bytes of this digest. Suitable for use in a DS resource record.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SHA1', 'SHA256', 'SHA384']).annotate({
      description: 'Specifies the algorithm used to calculate this digest.',
    }),
  ),
})

export type DnsKeyDigest = Schema.Schema.Type<typeof DnsKeyDigestSchema>

export const DnsKeySchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals([
      'RSASHA1',
      'RSASHA256',
      'RSASHA512',
      'ECDSAP256SHA256',
      'ECDSAP384SHA384',
    ]).annotate({
      description:
        'String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time.',
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.",
    }),
  ),
  digests: Schema.optionalKey(
    Schema.Array(DnsKeyDigestSchema).annotate({
      description:
        'Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the resource; defined by the server (output only).',
    }),
  ),
  isActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.',
    }),
  ),
  keyLength: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Length of the key in bits. Specified at creation time, and then immutable.',
    }),
  ),
  keyTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.",
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#dnsKey'))),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base64 encoded public half of this key. Output only.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['KEY_SIGNING', 'ZONE_SIGNING']).annotate({
      description:
        'One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time.',
    }),
  ),
}).annotate({ description: 'A DNSSEC key pair.' })

export type DnsKey = Schema.Schema.Type<typeof DnsKeySchema>

export const DnsKeySpecSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals([
      'RSASHA1',
      'RSASHA256',
      'RSASHA512',
      'ECDSAP256SHA256',
      'ECDSAP384SHA384',
    ]).annotate({ description: 'String mnemonic specifying the DNSSEC algorithm of this key.' }),
  ),
  keyLength: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Length of the keys in bits.' }),
  ),
  keyType: Schema.optionalKey(
    Schema.Literals(['KEY_SIGNING', 'ZONE_SIGNING']).annotate({
      description:
        'Specifies whether this is a key signing key (KSK) or a zone signing key (ZSK). Key signing keys have the Secure Entry Point flag set and, when active, are only used to sign resource record sets of type DNSKEY. Zone signing keys do not have the Secure Entry Point flag set and are used to sign all other types of resource record sets.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#dnsKeySpec'))),
}).annotate({
  description:
    'Parameters for DnsKey key generation. Used for generating initial keys for a new ManagedZone and as default when adding a new DnsKey.',
})

export type DnsKeySpec = Schema.Schema.Type<typeof DnsKeySpecSchema>

export const DnsKeysListResponseSchema = Schema.Struct({
  dnsKeys: Schema.optionalKey(
    Schema.Array(DnsKeySchema).annotate({ description: 'The requested resources.' }),
  ),
  header: Schema.optionalKey(ResponseHeaderSchema),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#dnsKeysListResponse')),
  ).annotate({ description: 'Type of resource.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. In this way you can retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. There is no way to retrieve a "snapshot" of collections larger than the maximum page size.',
    }),
  ),
}).annotate({ description: 'The response to a request to enumerate DnsKeys in a ManagedZone.' })

export type DnsKeysListResponse = Schema.Schema.Type<typeof DnsKeysListResponseSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const GoogleIamV1AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type GoogleIamV1AuditLogConfig = Schema.Schema.Type<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type GoogleIamV1AuditConfig = Schema.Schema.Type<typeof GoogleIamV1AuditConfigSchema>

export const GoogleIamV1BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = Schema.Schema.Type<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = Schema.Struct({
  requestedPolicyVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GoogleIamV1GetPolicyOptions = Schema.Schema.Type<
  typeof GoogleIamV1GetPolicyOptionsSchema
>

export const GoogleIamV1GetIamPolicyRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    GoogleIamV1GetPolicyOptionsSchema.annotate({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }),
  ),
}).annotate({ description: 'Request message for `GetIamPolicy` method.' })

export type GoogleIamV1GetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1GetIamPolicyRequestSchema
>

export const GoogleIamV1PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(GoogleIamV1BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type GoogleIamV1Policy = Schema.Schema.Type<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    GoogleIamV1PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const ManagedZoneCloudLoggingConfigSchema = Schema.Struct({
  enableLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, enable query logging for this ManagedZone. False by default, making logging opt-in.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneCloudLoggingConfig')),
  ),
}).annotate({ description: 'Cloud Logging configurations for publicly visible zones.' })

export type ManagedZoneCloudLoggingConfig = Schema.Schema.Type<
  typeof ManagedZoneCloudLoggingConfigSchema
>

export const ManagedZoneDnsSecConfigSchema = Schema.Struct({
  defaultKeySpecs: Schema.optionalKey(
    Schema.Array(DnsKeySpecSchema).annotate({
      description:
        'Specifies parameters for generating initial DnsKeys for this ManagedZone. Can only be changed while the state is OFF.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneDnsSecConfig')),
  ),
  nonExistence: Schema.optionalKey(
    Schema.Literals(['NSEC', 'NSEC3']).annotate({
      description:
        'Specifies the mechanism for authenticated denial-of-existence responses. Can only be changed while the state is OFF.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['OFF', 'ON', 'TRANSFER']).annotate({
      description: 'Specifies whether DNSSEC is enabled, and what mode it is in.',
    }),
  ),
})

export type ManagedZoneDnsSecConfig = Schema.Schema.Type<typeof ManagedZoneDnsSecConfigSchema>

export const ManagedZoneForwardingConfigNameServerTargetSchema = Schema.Struct({
  forwardingPath: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'PRIVATE']).annotate({
      description:
        'Forwarding path for this NameServerTarget. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on IP address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
    }),
  ),
  ipv4Address: Schema.optionalKey(
    Schema.String.annotate({ description: 'IPv4 address of a target name server.' }),
  ),
  ipv6Address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IPv6 address of a target name server. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneForwardingConfigNameServerTarget')),
  ),
})

export type ManagedZoneForwardingConfigNameServerTarget = Schema.Schema.Type<
  typeof ManagedZoneForwardingConfigNameServerTargetSchema
>

export const ManagedZoneForwardingConfigSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneForwardingConfig')),
  ),
  targetNameServers: Schema.optionalKey(
    Schema.Array(ManagedZoneForwardingConfigNameServerTargetSchema).annotate({
      description:
        'List of target name servers to forward to. Cloud DNS selects the best available name server if more than one target is given.',
    }),
  ),
})

export type ManagedZoneForwardingConfig = Schema.Schema.Type<
  typeof ManagedZoneForwardingConfigSchema
>

export const ManagedZonePeeringConfigTargetNetworkSchema = Schema.Struct({
  deactivateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which the zone was deactivated, in RFC 3339 date-time format. An empty string indicates that the peering connection is active. The producer network can deactivate a zone. The zone is automatically deactivated if the producer network that the zone targeted is deleted. Output only.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZonePeeringConfigTargetNetwork')),
  ),
  networkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified URL of the VPC network to forward queries to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export type ManagedZonePeeringConfigTargetNetwork = Schema.Schema.Type<
  typeof ManagedZonePeeringConfigTargetNetworkSchema
>

export const ManagedZonePeeringConfigSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZonePeeringConfig')),
  ),
  targetNetwork: Schema.optionalKey(
    ManagedZonePeeringConfigTargetNetworkSchema.annotate({
      description: 'The network with which to peer.',
    }),
  ),
})

export type ManagedZonePeeringConfig = Schema.Schema.Type<typeof ManagedZonePeeringConfigSchema>

export const ManagedZonePrivateVisibilityConfigGKEClusterSchema = Schema.Struct({
  gkeClusterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the cluster to bind this ManagedZone to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZonePrivateVisibilityConfigGKECluster')),
  ),
})

export type ManagedZonePrivateVisibilityConfigGKECluster = Schema.Schema.Type<
  typeof ManagedZonePrivateVisibilityConfigGKEClusterSchema
>

export const ManagedZonePrivateVisibilityConfigNetworkSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZonePrivateVisibilityConfigNetwork')),
  ),
  networkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified URL of the VPC network to bind to. Format this URL like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export type ManagedZonePrivateVisibilityConfigNetwork = Schema.Schema.Type<
  typeof ManagedZonePrivateVisibilityConfigNetworkSchema
>

export const ManagedZonePrivateVisibilityConfigSchema = Schema.Struct({
  gkeClusters: Schema.optionalKey(
    Schema.Array(ManagedZonePrivateVisibilityConfigGKEClusterSchema).annotate({
      description: 'The list of Google Kubernetes Engine clusters that can see this zone.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZonePrivateVisibilityConfig')),
  ),
  networks: Schema.optionalKey(
    Schema.Array(ManagedZonePrivateVisibilityConfigNetworkSchema).annotate({
      description: 'The list of VPC networks that can see this zone.',
    }),
  ),
})

export type ManagedZonePrivateVisibilityConfig = Schema.Schema.Type<
  typeof ManagedZonePrivateVisibilityConfigSchema
>

export const ManagedZoneReverseLookupConfigSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneReverseLookupConfig')),
  ),
})

export type ManagedZoneReverseLookupConfig = Schema.Schema.Type<
  typeof ManagedZoneReverseLookupConfigSchema
>

export const ManagedZoneServiceDirectoryConfigNamespaceSchema = Schema.Struct({
  deletionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that the namespace backing this zone was deleted; an empty string if it still exists. This is in RFC3339 text format. Output only.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneServiceDirectoryConfigNamespace')),
  ),
  namespaceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified URL of the namespace associated with the zone. Format must be https://servicedirectory.googleapis.com/v1/projects/{project}/locations/{location}/namespaces/{namespace}',
    }),
  ),
})

export type ManagedZoneServiceDirectoryConfigNamespace = Schema.Schema.Type<
  typeof ManagedZoneServiceDirectoryConfigNamespaceSchema
>

export const ManagedZoneServiceDirectoryConfigSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneServiceDirectoryConfig')),
  ),
  namespace: Schema.optionalKey(
    ManagedZoneServiceDirectoryConfigNamespaceSchema.annotate({
      description: 'Contains information about the namespace associated with the zone.',
    }),
  ),
}).annotate({ description: 'Contains information about Service Directory-backed zones.' })

export type ManagedZoneServiceDirectoryConfig = Schema.Schema.Type<
  typeof ManagedZoneServiceDirectoryConfigSchema
>

export const ManagedZoneSchema = Schema.Struct({
  cloudLoggingConfig: Schema.optionalKey(ManagedZoneCloudLoggingConfigSchema),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
    }),
  ),
  dnsName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The DNS name of this managed zone, for instance "example.com.".',
    }),
  ),
  dnssecConfig: Schema.optionalKey(
    ManagedZoneDnsSecConfigSchema.annotate({ description: 'DNSSEC configuration.' }),
  ),
  forwardingConfig: Schema.optionalKey(
    ManagedZoneForwardingConfigSchema.annotate({
      description:
        'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the resource; defined by the server (output only)',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#managedZone'))),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
    }),
  ),
  nameServerSet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
    }),
  ),
  nameServers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
    }),
  ),
  peeringConfig: Schema.optionalKey(
    ManagedZonePeeringConfigSchema.annotate({
      description:
        'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
    }),
  ),
  privateVisibilityConfig: Schema.optionalKey(
    ManagedZonePrivateVisibilityConfigSchema.annotate({
      description:
        'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
    }),
  ),
  reverseLookupConfig: Schema.optionalKey(
    ManagedZoneReverseLookupConfigSchema.annotate({
      description:
        'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
    }),
  ),
  serviceDirectoryConfig: Schema.optionalKey(
    ManagedZoneServiceDirectoryConfigSchema.annotate({
      description:
        'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
      description:
        "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
    }),
  ),
}).annotate({
  description:
    'A zone is a subtree of the DNS namespace under one administrative responsibility. A ManagedZone is a resource that represents a DNS zone hosted by the Cloud DNS service.',
})

export type ManagedZone = Schema.Schema.Type<typeof ManagedZoneSchema>

export const OperationDnsKeyContextSchema = Schema.Struct({
  newValue: Schema.optionalKey(
    DnsKeySchema.annotate({ description: 'The post-operation DnsKey resource.' }),
  ),
  oldValue: Schema.optionalKey(
    DnsKeySchema.annotate({ description: 'The pre-operation DnsKey resource.' }),
  ),
})

export type OperationDnsKeyContext = Schema.Schema.Type<typeof OperationDnsKeyContextSchema>

export const OperationManagedZoneContextSchema = Schema.Struct({
  newValue: Schema.optionalKey(
    ManagedZoneSchema.annotate({ description: 'The post-operation ManagedZone resource.' }),
  ),
  oldValue: Schema.optionalKey(
    ManagedZoneSchema.annotate({ description: 'The pre-operation ManagedZone resource.' }),
  ),
})

export type OperationManagedZoneContext = Schema.Schema.Type<
  typeof OperationManagedZoneContextSchema
>

export const OperationSchema = Schema.Struct({
  dnsKeyContext: Schema.optionalKey(
    OperationDnsKeyContextSchema.annotate({
      description: 'Only populated if the operation targeted a DnsKey (output only).',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the resource. This is the client_operation_id if the client specified it when the mutation was initiated, otherwise, it is generated by the server. The name must be 1-63 characters long and match the regular expression [-a-z0-9]? (output only)',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#operation'))),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that this operation was started by the server. This is in RFC3339 text format (output only).',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'DONE']).annotate({
      description:
        'Status of the operation. Can be one of the following: "PENDING" or "DONE" (output only). A status of "DONE" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the operation. Operations include insert, update, and delete (output only).',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User who requested the operation, for example: user@example.com. cloud-dns-system for operations automatically done by the system. (output only)',
    }),
  ),
  zoneContext: Schema.optionalKey(
    OperationManagedZoneContextSchema.annotate({
      description: 'Only populated if the operation targeted a ManagedZone (output only).',
    }),
  ),
}).annotate({
  description:
    'An operation represents a successful mutation performed on a Cloud DNS resource. Operations provide: - An audit log of server resource mutations. - A way to recover/retry API calls in the case where the response is never received by the caller. Use the caller specified client_operation_id.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ManagedZoneOperationsListResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZoneOperationsListResponse')),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you retrieve the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({ description: 'The operation resources.' }),
  ),
})

export type ManagedZoneOperationsListResponse = Schema.Schema.Type<
  typeof ManagedZoneOperationsListResponseSchema
>

export const ManagedZonesListResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#managedZonesListResponse')),
  ).annotate({ description: 'Type of resource.' }),
  managedZones: Schema.optionalKey(
    Schema.Array(ManagedZoneSchema).annotate({ description: 'The managed zone resources.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
})

export type ManagedZonesListResponse = Schema.Schema.Type<typeof ManagedZonesListResponseSchema>

export const PolicyAlternativeNameServerConfigTargetNameServerSchema = Schema.Struct({
  forwardingPath: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'PRIVATE']).annotate({
      description:
        'Forwarding path for this TargetNameServer. If unset or set to DEFAULT, Cloud DNS makes forwarding decisions based on address ranges; that is, RFC1918 addresses go to the VPC network, non-RFC1918 addresses go to the internet. When set to PRIVATE, Cloud DNS always sends queries through the VPC network for this target.',
    }),
  ),
  ipv4Address: Schema.optionalKey(
    Schema.String.annotate({ description: 'IPv4 address to forward queries to.' }),
  ),
  ipv6Address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IPv6 address to forward to. Does not accept both fields (ipv4 & ipv6) being populated. Public preview as of November 2022.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('dns#policyAlternativeNameServerConfigTargetNameServer'),
    ),
  ),
})

export type PolicyAlternativeNameServerConfigTargetNameServer = Schema.Schema.Type<
  typeof PolicyAlternativeNameServerConfigTargetNameServerSchema
>

export const PolicyAlternativeNameServerConfigSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#policyAlternativeNameServerConfig')),
  ),
  targetNameServers: Schema.optionalKey(
    Schema.Array(PolicyAlternativeNameServerConfigTargetNameServerSchema).annotate({
      description:
        'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
    }),
  ),
})

export type PolicyAlternativeNameServerConfig = Schema.Schema.Type<
  typeof PolicyAlternativeNameServerConfigSchema
>

export const PolicyNetworkSchema = Schema.Struct({
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#policyNetwork'))),
  networkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export type PolicyNetwork = Schema.Schema.Type<typeof PolicyNetworkSchema>

export const PolicySchema = Schema.Struct({
  alternativeNameServerConfig: Schema.optionalKey(
    PolicyAlternativeNameServerConfigSchema.annotate({
      description:
        'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
    }),
  ),
  enableInboundForwarding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
    }),
  ),
  enableLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the resource; defined by the server (output only).',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#policy'))),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-assigned name for this policy.' }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(PolicyNetworkSchema).annotate({
      description: 'List of network names specifying networks to which this policy is applied.',
    }),
  ),
}).annotate({
  description:
    'A policy is a collection of DNS rules applied to one or more Virtual Private Cloud resources.',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PoliciesListResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#policiesListResponse')),
  ).annotate({ description: 'Type of resource.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(PolicySchema).annotate({ description: 'The policy resources.' }),
  ),
})

export type PoliciesListResponse = Schema.Schema.Type<typeof PoliciesListResponseSchema>

export const PoliciesPatchResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  policy: Schema.optionalKey(PolicySchema),
})

export type PoliciesPatchResponse = Schema.Schema.Type<typeof PoliciesPatchResponseSchema>

export const PoliciesUpdateResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  policy: Schema.optionalKey(PolicySchema),
})

export type PoliciesUpdateResponse = Schema.Schema.Type<typeof PoliciesUpdateResponseSchema>

export const QuotaSchema = Schema.Struct({
  dnsKeysPerManagedZone: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of DnsKeys per ManagedZone.',
    }),
  ),
  gkeClustersPerManagedZone: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum allowed number of GKE clusters to which a privately scoped zone can be attached.',
    }),
  ),
  gkeClustersPerPolicy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of GKE clusters per policy.',
    }),
  ),
  gkeClustersPerResponsePolicy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of GKE clusters per response policy.',
    }),
  ),
  itemsPerRoutingPolicy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of items per routing policy.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#quota'))),
  managedZones: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of managed zones in the project.',
    }),
  ),
  managedZonesPerGkeCluster: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum allowed number of managed zones which can be attached to a GKE cluster.',
    }),
  ),
  managedZonesPerNetwork: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of managed zones which can be attached to a network.',
    }),
  ),
  nameserversPerDelegation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of nameservers per delegation, meant to prevent abuse',
    }),
  ),
  networksPerManagedZone: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum allowed number of networks to which a privately scoped zone can be attached.',
    }),
  ),
  networksPerPolicy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of networks per policy.',
    }),
  ),
  networksPerResponsePolicy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of networks per response policy.',
    }),
  ),
  peeringZonesPerTargetNetwork: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum allowed number of consumer peering zones per target network owned by this producer project',
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of policies per project.',
    }),
  ),
  resourceRecordsPerRrset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of ResourceRecords per ResourceRecordSet.',
    }),
  ),
  responsePolicies: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of response policies per project.',
    }),
  ),
  responsePolicyRulesPerResponsePolicy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of rules per response policy.',
    }),
  ),
  rrsetAdditionsPerChange: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of ResourceRecordSets to add per ChangesCreateRequest.',
    }),
  ),
  rrsetDeletionsPerChange: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum allowed number of ResourceRecordSets to delete per ChangesCreateRequest.',
    }),
  ),
  rrsetsPerManagedZone: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of ResourceRecordSets per zone in the project.',
    }),
  ),
  targetNameServersPerManagedZone: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of target name servers per managed forwarding zone.',
    }),
  ),
  targetNameServersPerPolicy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of alternative target name servers per policy.',
    }),
  ),
  totalRrdataSizePerChange: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed size for total rrdata in one ChangesCreateRequest in bytes.',
    }),
  ),
  whitelistedKeySpecs: Schema.optionalKey(
    Schema.Array(DnsKeySpecSchema).annotate({
      description: 'DNSSEC algorithm and key length types that can be used for DnsKeys.',
    }),
  ),
}).annotate({ description: 'Limits associated with a Project.' })

export type Quota = Schema.Schema.Type<typeof QuotaSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User assigned unique identifier for the resource (output only).',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#project'))),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique numeric identifier for the resource; defined by the server (output only).',
    }),
  ),
  quota: Schema.optionalKey(
    QuotaSchema.annotate({ description: 'Quotas assigned to this project (output only).' }),
  ),
}).annotate({
  description:
    'A project resource. The project is a top level container for resources including Cloud DNS ManagedZones. Projects can be created only in the APIs console. Next tag: 7.',
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ResourceRecordSetsListResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#resourceRecordSetsListResponse')),
  ).annotate({ description: 'Type of resource.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your pagination token. This lets you retrieve the complete contents of even larger collections, one page at a time. However, if the collection changes between paginated list requests, the set of elements returned is an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  rrsets: Schema.optionalKey(
    Schema.Array(ResourceRecordSetSchema).annotate({
      description: 'The resource record set resources.',
    }),
  ),
})

export type ResourceRecordSetsListResponse = Schema.Schema.Type<
  typeof ResourceRecordSetsListResponseSchema
>

export const ResponsePolicyGKEClusterSchema = Schema.Struct({
  gkeClusterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the cluster to bind this response policy to. This should be specified in the format like: projects/*/locations/*/clusters/*. This is referenced from GKE projects.locations.clusters.get API: https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters/get',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('dns#responsePolicyGKECluster')),
  ),
})

export type ResponsePolicyGKECluster = Schema.Schema.Type<typeof ResponsePolicyGKEClusterSchema>

export const ResponsePolicyNetworkSchema = Schema.Struct({
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#responsePolicyNetwork'))),
  networkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified URL of the VPC network to bind to. This should be formatted like https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network}',
    }),
  ),
})

export type ResponsePolicyNetwork = Schema.Schema.Type<typeof ResponsePolicyNetworkSchema>

export const ResponsePolicySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided description for this Response Policy.' }),
  ),
  gkeClusters: Schema.optionalKey(
    Schema.Array(ResponsePolicyGKEClusterSchema).annotate({
      description:
        'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the resource; defined by the server (output only).',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#responsePolicy'))),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(ResponsePolicyNetworkSchema).annotate({
      description: 'List of network names specifying networks to which this policy is applied.',
    }),
  ),
  responsePolicyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User assigned name for this Response Policy.' }),
  ),
}).annotate({
  description:
    'A Response Policy is a collection of selectors that apply to queries made against one or more Virtual Private Cloud networks.',
})

export type ResponsePolicy = Schema.Schema.Type<typeof ResponsePolicySchema>

export const ResponsePoliciesListResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that more results exist following your last page of results in pagination order. To fetch them, make another list request by using this value as your page token. This lets you view the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  responsePolicies: Schema.optionalKey(
    Schema.Array(ResponsePolicySchema).annotate({ description: 'The Response Policy resources.' }),
  ),
})

export type ResponsePoliciesListResponse = Schema.Schema.Type<
  typeof ResponsePoliciesListResponseSchema
>

export const ResponsePoliciesPatchResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  responsePolicy: Schema.optionalKey(ResponsePolicySchema),
})

export type ResponsePoliciesPatchResponse = Schema.Schema.Type<
  typeof ResponsePoliciesPatchResponseSchema
>

export const ResponsePoliciesUpdateResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  responsePolicy: Schema.optionalKey(ResponsePolicySchema),
})

export type ResponsePoliciesUpdateResponse = Schema.Schema.Type<
  typeof ResponsePoliciesUpdateResponseSchema
>

export const ResponsePolicyRuleLocalDataSchema = Schema.Struct({
  localDatas: Schema.optionalKey(
    Schema.Array(ResourceRecordSetSchema).annotate({
      description:
        'All resource record sets for this selector, one per resource record type. The name must match the dns_name.',
    }),
  ),
})

export type ResponsePolicyRuleLocalData = Schema.Schema.Type<
  typeof ResponsePolicyRuleLocalDataSchema
>

export const ResponsePolicyRuleSchema = Schema.Struct({
  behavior: Schema.optionalKey(
    Schema.Literals(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']).annotate({
      description: 'Answer this query with a behavior rather than DNS data.',
    }),
  ),
  dnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#responsePolicyRule'))),
  localData: Schema.optionalKey(
    ResponsePolicyRuleLocalDataSchema.annotate({
      description:
        'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
    }),
  ),
  ruleName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
    }),
  ),
}).annotate({
  description:
    'A Response Policy Rule is a selector that applies its behavior to queries that match the selector. Selectors are DNS names, which may be wildcards or exact matches. Each DNS query subject to a Response Policy matches at most one ResponsePolicyRule, as identified by the dns_name field with the longest matching suffix.',
})

export type ResponsePolicyRule = Schema.Schema.Type<typeof ResponsePolicyRuleSchema>

export const ResponsePolicyRulesListResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence of this field indicates that there exist more results following your last page of results in pagination order. To fetch them, make another list request using this value as your page token. This lets you the complete contents of even very large collections one page at a time. However, if the contents of the collection change between the first and last paginated list request, the set of all elements returned are an inconsistent view of the collection. You cannot retrieve a consistent snapshot of a collection larger than the maximum page size.',
    }),
  ),
  responsePolicyRules: Schema.optionalKey(
    Schema.Array(ResponsePolicyRuleSchema).annotate({
      description: 'The Response Policy Rule resources.',
    }),
  ),
})

export type ResponsePolicyRulesListResponse = Schema.Schema.Type<
  typeof ResponsePolicyRulesListResponseSchema
>

export const ResponsePolicyRulesPatchResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  responsePolicyRule: Schema.optionalKey(ResponsePolicyRuleSchema),
})

export type ResponsePolicyRulesPatchResponse = Schema.Schema.Type<
  typeof ResponsePolicyRulesPatchResponseSchema
>

export const ResponsePolicyRulesUpdateResponseSchema = Schema.Struct({
  header: Schema.optionalKey(ResponseHeaderSchema),
  responsePolicyRule: Schema.optionalKey(ResponsePolicyRuleSchema),
})

export type ResponsePolicyRulesUpdateResponse = Schema.Schema.Type<
  typeof ResponsePolicyRulesUpdateResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dnsName: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ManagedZonesListResponseSchema),
})

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManagedZoneSchema),
  response: Schema.toStandardSchemaV1(ManagedZoneSchema),
})

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ManagedZoneSchema),
  },
)

export const putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ManagedZoneSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  },
)

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ManagedZoneSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        sortBy: Schema.optionalKey(Schema.Literal('CHANGE_SEQUENCE')),
        sortOrder: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ChangesListResponseSchema),
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ChangeSchema),
    response: Schema.toStandardSchemaV1(ChangeSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
        changeId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ChangeSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        digestType: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(DnsKeysListResponseSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
        dnsKeyId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
        digestType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(DnsKeySchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        sortBy: Schema.optionalKey(Schema.Literals(['START_TIME', 'ID'])),
      }),
    ),
    response: Schema.toStandardSchemaV1(ManagedZoneOperationsListResponseSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
        operation: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        name: Schema.optionalKey(Schema.String),
        pageToken: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResourceRecordSetsListResponseSchema),
  })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResourceRecordSetSchema),
    response: Schema.toStandardSchemaV1(ResourceRecordSetSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
        name: Schema.String,
        type: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResourceRecordSetSchema),
  })

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
        name: Schema.String,
        type: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        managedZone: Schema.String,
        name: Schema.String,
        type: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResourceRecordSetSchema),
    response: Schema.toStandardSchemaV1(ResourceRecordSetSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PoliciesListResponseSchema),
})

export const postDnsV2ProjectsProjectLocationsLocationPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String, policy: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const putDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String, policy: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PoliciesUpdateResponseSchema),
})

export const deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String, policy: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String, policy: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PoliciesPatchResponseSchema),
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponsePoliciesListResponseSchema),
})

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, location: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientOperationId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResponsePolicySchema),
  response: Schema.toStandardSchemaV1(ResponsePolicySchema),
})

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResponsePolicySchema),
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResponsePolicySchema),
    response: Schema.toStandardSchemaV1(ResponsePoliciesUpdateResponseSchema),
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResponsePolicySchema),
    response: Schema.toStandardSchemaV1(ResponsePoliciesPatchResponseSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResponsePolicyRulesListResponseSchema),
  })

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResponsePolicyRuleSchema),
    response: Schema.toStandardSchemaV1(ResponsePolicyRuleSchema),
  })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
        responsePolicyRule: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResponsePolicyRuleSchema),
  })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
        responsePolicyRule: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResponsePolicyRuleSchema),
    response: Schema.toStandardSchemaV1(ResponsePolicyRulesUpdateResponseSchema),
  })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
        responsePolicyRule: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        location: Schema.String,
        responsePolicy: Schema.String,
        responsePolicyRule: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        clientOperationId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResponsePolicyRuleSchema),
    response: Schema.toStandardSchemaV1(ResponsePolicyRulesPatchResponseSchema),
  })

export const postDnsV2ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1GetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postDnsV2ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postDnsV2ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema),
})
