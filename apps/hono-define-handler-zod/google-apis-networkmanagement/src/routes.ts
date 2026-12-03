import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbortInfoSchema = z
  .object({
    cause: z
      .enum([
        'CAUSE_UNSPECIFIED',
        'UNKNOWN_NETWORK',
        'UNKNOWN_IP',
        'UNKNOWN_PROJECT',
        'PERMISSION_DENIED',
        'NO_SOURCE_LOCATION',
        'INVALID_ARGUMENT',
        'NO_EXTERNAL_IP',
        'UNINTENDED_DESTINATION',
        'TRACE_TOO_LONG',
        'INTERNAL_ERROR',
        'SOURCE_ENDPOINT_NOT_FOUND',
        'MISMATCHED_SOURCE_NETWORK',
        'DESTINATION_ENDPOINT_NOT_FOUND',
        'MISMATCHED_DESTINATION_NETWORK',
        'UNSUPPORTED',
        'MISMATCHED_IP_VERSION',
        'GKE_KONNECTIVITY_PROXY_UNSUPPORTED',
      ])
      .meta({ description: 'Causes that the analysis is aborted.' })
      .exactOptional(),
    projectsMissingPermission: z
      .array(z.string())
      .meta({
        description:
          'List of project IDs that the user has specified in the request but does not have permission to access network configs. Analysis is aborted in this case with the PERMISSION_DENIED cause.',
      })
      .exactOptional(),
    resourceUri: z
      .string()
      .meta({ description: 'URI of the resource that caused the abort.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the final state "abort" and associated resource.' })

export type AbortInfo = z.infer<typeof AbortInfoSchema>

export const AppEngineVersionEndpointSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions) name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Wrapper for app engine service version attributes.' })

export type AppEngineVersionEndpoint = z.infer<typeof AppEngineVersionEndpointSchema>

export const AppEngineVersionInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of an App Engine version.' }).exactOptional(),
    environment: z
      .string()
      .meta({ description: 'App Engine execution environment for a version.' })
      .exactOptional(),
    runtime: z.string().meta({ description: 'Runtime of the App Engine version.' }).exactOptional(),
    uri: z.string().meta({ description: 'URI of an App Engine version.' }).exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with an App Engine version.' })

export type AppEngineVersionInfo = z.infer<typeof AppEngineVersionInfoSchema>

export const AuditLogConfigSchema = z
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

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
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

export type AuditConfig = z.infer<typeof AuditConfigSchema>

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

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CloudFunctionEndpointSchema = z
  .object({
    uri: z
      .string()
      .meta({ description: 'A [Cloud Function](https://cloud.google.com/functions) name.' })
      .exactOptional(),
  })
  .meta({ description: 'Wrapper for Cloud Function attributes.' })

export type CloudFunctionEndpoint = z.infer<typeof CloudFunctionEndpointSchema>

export const CloudFunctionInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of a Cloud Function.' }).exactOptional(),
    location: z
      .string()
      .meta({ description: 'Location in which the Cloud Function is deployed.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a Cloud Function.' }).exactOptional(),
    versionId: z
      .string()
      .meta({ description: 'Latest successfully deployed version id of the Cloud Function.' })
      .exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Cloud Function.' })

export type CloudFunctionInfo = z.infer<typeof CloudFunctionInfoSchema>

export const CloudRunRevisionEndpointSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get) URI. The format is: projects/{project}/locations/{location}/revisions/{revision}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Wrapper for Cloud Run revision attributes.' })

export type CloudRunRevisionEndpoint = z.infer<typeof CloudRunRevisionEndpointSchema>

export const CloudRunRevisionInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of a Cloud Run revision.' }).exactOptional(),
    location: z
      .string()
      .meta({ description: 'Location in which this revision is deployed.' })
      .exactOptional(),
    serviceName: z
      .string()
      .meta({ description: 'ID of Cloud Run Service this revision belongs to.' })
      .exactOptional(),
    serviceUri: z
      .string()
      .meta({ description: 'URI of Cloud Run service this revision belongs to.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a Cloud Run revision.' }).exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Cloud Run revision.' })

export type CloudRunRevisionInfo = z.infer<typeof CloudRunRevisionInfoSchema>

export const CloudSQLInstanceInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of a Cloud SQL instance.' }).exactOptional(),
    externalIp: z
      .string()
      .meta({ description: 'External IP address of a Cloud SQL instance.' })
      .exactOptional(),
    internalIp: z
      .string()
      .meta({ description: 'Internal IP address of a Cloud SQL instance.' })
      .exactOptional(),
    networkUri: z
      .string()
      .meta({
        description:
          'URI of a Cloud SQL instance network or empty string if the instance does not have one.',
      })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Region in which the Cloud SQL instance is running.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a Cloud SQL instance.' }).exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Cloud SQL instance.' })

export type CloudSQLInstanceInfo = z.infer<typeof CloudSQLInstanceInfoSchema>

export const EndpointSchema = z
  .object({
    appEngineVersion: AppEngineVersionEndpointSchema.meta({
      description:
        'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions).',
    }).exactOptional(),
    cloudFunction: CloudFunctionEndpointSchema.meta({
      description: 'A [Cloud Function](https://cloud.google.com/functions).',
    }).exactOptional(),
    cloudRunRevision: CloudRunRevisionEndpointSchema.meta({
      description:
        'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get)',
    }).exactOptional(),
    cloudSqlInstance: z
      .string()
      .meta({ description: 'A [Cloud SQL](https://cloud.google.com/sql) instance URI.' })
      .exactOptional(),
    forwardingRule: z
      .string()
      .meta({
        description:
          'Forwarding rule URI. Forwarding rules are frontends for load balancers, PSC endpoints and Protocol Forwarding. Format: projects/{project}/global/forwardingRules/{id} or projects/{project}/regions/{region}/forwardingRules/{id}',
      })
      .exactOptional(),
    forwardingRuleTarget: z
      .enum([
        'FORWARDING_RULE_TARGET_UNSPECIFIED',
        'INSTANCE',
        'LOAD_BALANCER',
        'VPN_GATEWAY',
        'PSC',
      ])
      .meta({
        description: 'Output only. Specifies the type of the target of the forwarding rule.',
        readOnly: true,
      })
      .exactOptional(),
    gkeMasterCluster: z
      .string()
      .meta({
        description:
          'A cluster URI for [Google Kubernetes Engine master](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture).',
      })
      .exactOptional(),
    instance: z.string().meta({ description: 'A Compute Engine instance URI.' }).exactOptional(),
    ipAddress: z
      .string()
      .meta({
        description:
          "The IP address of the endpoint, which can be an external or internal IP. An IPv6 address is only allowed when the test's destination is a [global load balancer VIP](https://cloud.google.com/load-balancing/docs/load-balancing-overview).",
      })
      .exactOptional(),
    loadBalancerId: z
      .string()
      .meta({
        description:
          'Output only. ID of the load balancer the forwarding rule points to. Empty for forwarding rules not related to load balancers.',
        readOnly: true,
      })
      .exactOptional(),
    loadBalancerType: z
      .enum([
        'LOAD_BALANCER_TYPE_UNSPECIFIED',
        'HTTPS_ADVANCED_LOAD_BALANCER',
        'HTTPS_LOAD_BALANCER',
        'REGIONAL_HTTPS_LOAD_BALANCER',
        'INTERNAL_HTTPS_LOAD_BALANCER',
        'SSL_PROXY_LOAD_BALANCER',
        'TCP_PROXY_LOAD_BALANCER',
        'INTERNAL_TCP_PROXY_LOAD_BALANCER',
        'NETWORK_LOAD_BALANCER',
        'LEGACY_NETWORK_LOAD_BALANCER',
        'TCP_UDP_INTERNAL_LOAD_BALANCER',
      ])
      .meta({
        description: 'Output only. Type of the load balancer the forwarding rule points to.',
        readOnly: true,
      })
      .exactOptional(),
    network: z.string().meta({ description: 'A Compute Engine network URI.' }).exactOptional(),
    networkType: z
      .enum(['NETWORK_TYPE_UNSPECIFIED', 'GCP_NETWORK', 'NON_GCP_NETWORK'])
      .meta({
        description:
          'Type of the network where the endpoint is located. Applicable only to source endpoint, as destination network type can be inferred from the source.',
      })
      .exactOptional(),
    port: z
      .int32()
      .meta({
        description:
          'The IP protocol port of the endpoint. Only applicable when protocol is TCP or UDP.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Project ID where the endpoint is located. The Project ID can be derived from the URI if you provide a VM instance or network URI. The following are two cases where you must provide the project ID: 1. Only the IP address is specified, and the IP address is within a GCP project. 2. When you are using Shared VPC and the IP address that you provide is from the service project. In this case, the network that the IP address resides in is defined in the host project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Source or destination of the Connectivity Test.' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EdgeLocationSchema = z
  .object({
    metropolitanArea: z
      .string()
      .meta({ description: 'Name of the metropolitan area.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation of a network edge location as per https://cloud.google.com/vpc/docs/edge-locations.',
  })

export type EdgeLocation = z.infer<typeof EdgeLocationSchema>

export const EndpointInfoSchema = z
  .object({
    destinationIp: z.string().meta({ description: 'Destination IP address.' }).exactOptional(),
    destinationNetworkUri: z
      .string()
      .meta({ description: 'URI of the network where this packet is sent to.' })
      .exactOptional(),
    destinationPort: z
      .int32()
      .meta({ description: 'Destination port. Only valid when protocol is TCP or UDP.' })
      .exactOptional(),
    protocol: z
      .string()
      .meta({ description: 'IP protocol in string format, for example: "TCP", "UDP", "ICMP".' })
      .exactOptional(),
    sourceAgentUri: z
      .string()
      .meta({ description: 'URI of the source telemetry agent this packet originates from.' })
      .exactOptional(),
    sourceIp: z.string().meta({ description: 'Source IP address.' }).exactOptional(),
    sourceNetworkUri: z
      .string()
      .meta({ description: 'URI of the network where this packet originates from.' })
      .exactOptional(),
    sourcePort: z
      .int32()
      .meta({ description: 'Source port. Only valid when protocol is TCP or UDP.' })
      .exactOptional(),
  })
  .meta({
    description:
      'For display only. The specification of the endpoints for the test. EndpointInfo is derived from source and destination Endpoint and validated by the backend data plane model.',
  })

export type EndpointInfo = z.infer<typeof EndpointInfoSchema>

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

export const LatencyPercentileSchema = z
  .object({
    latencyMicros: z
      .string()
      .meta({
        description:
          'percent-th percentile of latency observed, in microseconds. Fraction of percent/100 of samples have latency lower or equal to the value of this field.',
      })
      .exactOptional(),
    percent: z
      .int32()
      .meta({ description: 'Percentage of samples this data point applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'Latency percentile rank and value.' })

export type LatencyPercentile = z.infer<typeof LatencyPercentileSchema>

export const LatencyDistributionSchema = z
  .object({
    latencyPercentiles: z
      .array(LatencyPercentileSchema)
      .meta({ description: 'Representative latency percentiles.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes measured latency distribution.' })

export type LatencyDistribution = z.infer<typeof LatencyDistributionSchema>

export const ProbingDetailsSchema = z
  .object({
    abortCause: z
      .enum(['PROBING_ABORT_CAUSE_UNSPECIFIED', 'PERMISSION_DENIED', 'NO_SOURCE_LOCATION'])
      .meta({ description: 'The reason probing was aborted.' })
      .exactOptional(),
    destinationEgressLocation: EdgeLocationSchema.meta({
      description:
        'The EdgeLocation from which a packet destined for/originating from the internet will egress/ingress the Google network. This will only be populated for a connectivity test which has an internet destination/source address. The absence of this field *must not* be used as an indication that the destination/source is part of the Google network.',
    }).exactOptional(),
    endpointInfo: EndpointInfoSchema.meta({
      description:
        'The source and destination endpoints derived from the test input and used for active probing.',
    }).exactOptional(),
    error: StatusSchema.meta({
      description: 'Details about an internal failure or the cancellation of active probing.',
    }).exactOptional(),
    probingLatency: LatencyDistributionSchema.meta({
      description:
        'Latency as measured by active probing in one direction: from the source to the destination endpoint.',
    }).exactOptional(),
    result: z
      .enum([
        'PROBING_RESULT_UNSPECIFIED',
        'REACHABLE',
        'UNREACHABLE',
        'REACHABILITY_INCONSISTENT',
        'UNDETERMINED',
      ])
      .meta({ description: 'The overall result of active probing.' })
      .exactOptional(),
    sentProbeCount: z.int32().meta({ description: 'Number of probes sent.' }).exactOptional(),
    successfulProbeCount: z
      .int32()
      .meta({ description: 'Number of probes that reached the destination.' })
      .exactOptional(),
    verifyTime: z
      .string()
      .meta({ description: 'The time that reachability was assessed through active probing.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of active probing from the last run of the test.' })

export type ProbingDetails = z.infer<typeof ProbingDetailsSchema>

export const DeliverInfoSchema = z
  .object({
    resourceUri: z
      .string()
      .meta({ description: 'URI of the resource that the packet is delivered to.' })
      .exactOptional(),
    target: z
      .enum([
        'TARGET_UNSPECIFIED',
        'INSTANCE',
        'INTERNET',
        'GOOGLE_API',
        'GKE_MASTER',
        'CLOUD_SQL_INSTANCE',
        'PSC_PUBLISHED_SERVICE',
        'PSC_GOOGLE_API',
        'PSC_VPC_SC',
        'SERVERLESS_NEG',
      ])
      .meta({ description: 'Target type where the packet is delivered to.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the final state "deliver" and associated resource.' })

export type DeliverInfo = z.infer<typeof DeliverInfoSchema>

export const DropInfoSchema = z
  .object({
    cause: z
      .enum([
        'CAUSE_UNSPECIFIED',
        'UNKNOWN_EXTERNAL_ADDRESS',
        'FOREIGN_IP_DISALLOWED',
        'FIREWALL_RULE',
        'NO_ROUTE',
        'ROUTE_BLACKHOLE',
        'ROUTE_WRONG_NETWORK',
        'PRIVATE_TRAFFIC_TO_INTERNET',
        'PRIVATE_GOOGLE_ACCESS_DISALLOWED',
        'NO_EXTERNAL_ADDRESS',
        'UNKNOWN_INTERNAL_ADDRESS',
        'FORWARDING_RULE_MISMATCH',
        'FORWARDING_RULE_REGION_MISMATCH',
        'FORWARDING_RULE_NO_INSTANCES',
        'FIREWALL_BLOCKING_LOAD_BALANCER_BACKEND_HEALTH_CHECK',
        'INSTANCE_NOT_RUNNING',
        'GKE_CLUSTER_NOT_RUNNING',
        'CLOUD_SQL_INSTANCE_NOT_RUNNING',
        'TRAFFIC_TYPE_BLOCKED',
        'GKE_MASTER_UNAUTHORIZED_ACCESS',
        'CLOUD_SQL_INSTANCE_UNAUTHORIZED_ACCESS',
        'DROPPED_INSIDE_GKE_SERVICE',
        'DROPPED_INSIDE_CLOUD_SQL_SERVICE',
        'GOOGLE_MANAGED_SERVICE_NO_PEERING',
        'GKE_PSC_ENDPOINT_MISSING',
        'CLOUD_SQL_INSTANCE_NO_IP_ADDRESS',
        'GKE_CONTROL_PLANE_REGION_MISMATCH',
        'PUBLIC_GKE_CONTROL_PLANE_TO_PRIVATE_DESTINATION',
        'GKE_CONTROL_PLANE_NO_ROUTE',
        'CLOUD_SQL_INSTANCE_NOT_CONFIGURED_FOR_EXTERNAL_TRAFFIC',
        'PUBLIC_CLOUD_SQL_INSTANCE_TO_PRIVATE_DESTINATION',
        'CLOUD_SQL_INSTANCE_NO_ROUTE',
        'CLOUD_FUNCTION_NOT_ACTIVE',
        'VPC_CONNECTOR_NOT_SET',
        'VPC_CONNECTOR_NOT_RUNNING',
        'PSC_CONNECTION_NOT_ACCEPTED',
        'CLOUD_RUN_REVISION_NOT_READY',
        'DROPPED_INSIDE_PSC_SERVICE_PRODUCER',
      ])
      .meta({ description: 'Cause that the packet is dropped.' })
      .exactOptional(),
    resourceUri: z
      .string()
      .meta({ description: 'URI of the resource that caused the drop.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the final state "drop" and associated resource.' })

export type DropInfo = z.infer<typeof DropInfoSchema>

export const FirewallInfoSchema = z
  .object({
    action: z.string().meta({ description: 'Possible values: ALLOW, DENY' }).exactOptional(),
    direction: z.string().meta({ description: 'Possible values: INGRESS, EGRESS' }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
      })
      .exactOptional(),
    firewallRuleType: z
      .enum([
        'FIREWALL_RULE_TYPE_UNSPECIFIED',
        'HIERARCHICAL_FIREWALL_POLICY_RULE',
        'VPC_FIREWALL_RULE',
        'IMPLIED_VPC_FIREWALL_RULE',
        'SERVERLESS_VPC_ACCESS_MANAGED_FIREWALL_RULE',
        'NETWORK_FIREWALL_POLICY_RULE',
      ])
      .meta({ description: "The firewall rule's type." })
      .exactOptional(),
    networkUri: z
      .string()
      .meta({
        description:
          'The URI of the VPC network that the firewall rule is associated with. This field is not applicable to hierarchical firewall policy rules.',
      })
      .exactOptional(),
    policy: z
      .string()
      .meta({
        description:
          'The hierarchical firewall policy that this rule is associated with. This field is not applicable to VPC firewall rules.',
      })
      .exactOptional(),
    priority: z.int32().meta({ description: 'The priority of the firewall rule.' }).exactOptional(),
    targetServiceAccounts: z
      .array(z.string())
      .meta({ description: 'The target service accounts specified by the firewall rule.' })
      .exactOptional(),
    targetTags: z
      .array(z.string())
      .meta({
        description:
          'The target tags defined by the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The URI of the VPC firewall rule. This field is not applicable to implied firewall rules or hierarchical firewall policy rules.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For display only. Metadata associated with a VPC firewall rule, an implied VPC firewall rule, or a hierarchical firewall policy rule.',
  })

export type FirewallInfo = z.infer<typeof FirewallInfoSchema>

export const ForwardInfoSchema = z
  .object({
    resourceUri: z
      .string()
      .meta({ description: 'URI of the resource that the packet is forwarded to.' })
      .exactOptional(),
    target: z
      .enum([
        'TARGET_UNSPECIFIED',
        'PEERING_VPC',
        'VPN_GATEWAY',
        'INTERCONNECT',
        'GKE_MASTER',
        'IMPORTED_CUSTOM_ROUTE_NEXT_HOP',
        'CLOUD_SQL_INSTANCE',
        'ANOTHER_PROJECT',
      ])
      .meta({ description: 'Target type where this packet is forwarded to.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the final state "forward" and associated resource.' })

export type ForwardInfo = z.infer<typeof ForwardInfoSchema>

export const ForwardingRuleInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Name of a Compute Engine forwarding rule.' })
      .exactOptional(),
    matchedPortRange: z
      .string()
      .meta({ description: 'Port range defined in the forwarding rule that matches the test.' })
      .exactOptional(),
    matchedProtocol: z
      .string()
      .meta({ description: 'Protocol defined in the forwarding rule that matches the test.' })
      .exactOptional(),
    networkUri: z
      .string()
      .meta({ description: 'Network URI. Only valid for Internal Load Balancer.' })
      .exactOptional(),
    target: z.string().meta({ description: 'Target type of the forwarding rule.' }).exactOptional(),
    uri: z
      .string()
      .meta({ description: 'URI of a Compute Engine forwarding rule.' })
      .exactOptional(),
    vip: z.string().meta({ description: 'VIP of the forwarding rule.' }).exactOptional(),
  })
  .meta({
    description: 'For display only. Metadata associated with a Compute Engine forwarding rule.',
  })

export type ForwardingRuleInfo = z.infer<typeof ForwardingRuleInfoSchema>

export const GKEMasterInfoSchema = z
  .object({
    clusterNetworkUri: z
      .string()
      .meta({ description: 'URI of a GKE cluster network.' })
      .exactOptional(),
    clusterUri: z.string().meta({ description: 'URI of a GKE cluster.' }).exactOptional(),
    externalIp: z
      .string()
      .meta({ description: 'External IP address of a GKE cluster master.' })
      .exactOptional(),
    internalIp: z
      .string()
      .meta({ description: 'Internal IP address of a GKE cluster master.' })
      .exactOptional(),
  })
  .meta({
    description:
      'For display only. Metadata associated with a Google Kubernetes Engine (GKE) cluster master.',
  })

export type GKEMasterInfo = z.infer<typeof GKEMasterInfoSchema>

export const InstanceInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Name of a Compute Engine instance.' })
      .exactOptional(),
    externalIp: z
      .string()
      .meta({ description: 'External IP address of the network interface.' })
      .exactOptional(),
    interface: z
      .string()
      .meta({ description: 'Name of the network interface of a Compute Engine instance.' })
      .exactOptional(),
    internalIp: z
      .string()
      .meta({ description: 'Internal IP address of the network interface.' })
      .exactOptional(),
    networkTags: z
      .array(z.string())
      .meta({ description: 'Network tags configured on the instance.' })
      .exactOptional(),
    networkUri: z
      .string()
      .meta({ description: 'URI of a Compute Engine network.' })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: 'Service account authorized for the instance.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a Compute Engine instance.' }).exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Compute Engine instance.' })

export type InstanceInfo = z.infer<typeof InstanceInfoSchema>

export const LoadBalancerBackendSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Name of a Compute Engine instance or network endpoint.' })
      .exactOptional(),
    healthCheckAllowingFirewallRules: z
      .array(z.string())
      .meta({
        description: 'A list of firewall rule URIs allowing probes from health check IP ranges.',
      })
      .exactOptional(),
    healthCheckBlockingFirewallRules: z
      .array(z.string())
      .meta({
        description: 'A list of firewall rule URIs blocking probes from health check IP ranges.',
      })
      .exactOptional(),
    healthCheckFirewallState: z
      .enum(['HEALTH_CHECK_FIREWALL_STATE_UNSPECIFIED', 'CONFIGURED', 'MISCONFIGURED'])
      .meta({ description: 'State of the health check firewall configuration.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'URI of a Compute Engine instance or network endpoint.' })
      .exactOptional(),
  })
  .meta({
    description: 'For display only. Metadata associated with a specific load balancer backend.',
  })

export type LoadBalancerBackend = z.infer<typeof LoadBalancerBackendSchema>

export const LoadBalancerInfoSchema = z
  .object({
    backendType: z
      .enum(['BACKEND_TYPE_UNSPECIFIED', 'BACKEND_SERVICE', 'TARGET_POOL', 'TARGET_INSTANCE'])
      .meta({ description: "Type of load balancer's backend configuration." })
      .exactOptional(),
    backendUri: z.string().meta({ description: 'Backend configuration URI.' }).exactOptional(),
    backends: z
      .array(LoadBalancerBackendSchema)
      .meta({ description: 'Information for the loadbalancer backends.' })
      .exactOptional(),
    healthCheckUri: z
      .string()
      .meta({ description: 'URI of the health check for the load balancer.' })
      .exactOptional(),
    loadBalancerType: z
      .enum([
        'LOAD_BALANCER_TYPE_UNSPECIFIED',
        'INTERNAL_TCP_UDP',
        'NETWORK_TCP_UDP',
        'HTTP_PROXY',
        'TCP_PROXY',
        'SSL_PROXY',
      ])
      .meta({ description: 'Type of the load balancer.' })
      .exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a load balancer.' })

export type LoadBalancerInfo = z.infer<typeof LoadBalancerInfoSchema>

export const NetworkInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Name of a Compute Engine network.' })
      .exactOptional(),
    matchedIpRange: z
      .string()
      .meta({ description: 'The IP range that matches the test.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a Compute Engine network.' }).exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Compute Engine network.' })

export type NetworkInfo = z.infer<typeof NetworkInfoSchema>

export const RouteInfoSchema = z
  .object({
    destIpRange: z
      .string()
      .meta({ description: 'Destination IP range of the route.' })
      .exactOptional(),
    destPortRanges: z
      .array(z.string())
      .meta({ description: 'Destination port ranges of the route. Policy based routes only.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Name of a Compute Engine route.' })
      .exactOptional(),
    instanceTags: z
      .array(z.string())
      .meta({ description: 'Instance tags of the route.' })
      .exactOptional(),
    networkUri: z
      .string()
      .meta({ description: 'URI of a Compute Engine network.' })
      .exactOptional(),
    nextHop: z.string().meta({ description: 'Next hop of the route.' }).exactOptional(),
    nextHopType: z
      .enum([
        'NEXT_HOP_TYPE_UNSPECIFIED',
        'NEXT_HOP_IP',
        'NEXT_HOP_INSTANCE',
        'NEXT_HOP_NETWORK',
        'NEXT_HOP_PEERING',
        'NEXT_HOP_INTERCONNECT',
        'NEXT_HOP_VPN_TUNNEL',
        'NEXT_HOP_VPN_GATEWAY',
        'NEXT_HOP_INTERNET_GATEWAY',
        'NEXT_HOP_BLACKHOLE',
        'NEXT_HOP_ILB',
        'NEXT_HOP_ROUTER_APPLIANCE',
      ])
      .meta({ description: 'Type of next hop.' })
      .exactOptional(),
    priority: z.int32().meta({ description: 'Priority of the route.' }).exactOptional(),
    protocols: z
      .array(z.string())
      .meta({ description: 'Protocols of the route. Policy based routes only.' })
      .exactOptional(),
    routeType: z
      .enum([
        'ROUTE_TYPE_UNSPECIFIED',
        'SUBNET',
        'STATIC',
        'DYNAMIC',
        'PEERING_SUBNET',
        'PEERING_STATIC',
        'PEERING_DYNAMIC',
        'POLICY_BASED',
      ])
      .meta({ description: 'Type of route.' })
      .exactOptional(),
    srcIpRange: z
      .string()
      .meta({ description: 'Source IP address range of the route. Policy based routes only.' })
      .exactOptional(),
    srcPortRanges: z
      .array(z.string())
      .meta({ description: 'Source port ranges of the route. Policy based routes only.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'URI of a Compute Engine route. Dynamic route from cloud router does not have a URI. Advertised route from Google Cloud VPC to on-premises network also does not have a URI.',
      })
      .exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Compute Engine route.' })

export type RouteInfo = z.infer<typeof RouteInfoSchema>

export const VpcConnectorInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of a VPC connector.' }).exactOptional(),
    location: z
      .string()
      .meta({ description: 'Location in which the VPC connector is deployed.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a VPC connector.' }).exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a VPC connector.' })

export type VpcConnectorInfo = z.infer<typeof VpcConnectorInfoSchema>

export const VpnGatewayInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of a VPN gateway.' }).exactOptional(),
    ipAddress: z.string().meta({ description: 'IP address of the VPN gateway.' }).exactOptional(),
    networkUri: z
      .string()
      .meta({ description: 'URI of a Compute Engine network where the VPN gateway is configured.' })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Name of a Google Cloud region where this VPN gateway is configured.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a VPN gateway.' }).exactOptional(),
    vpnTunnelUri: z
      .string()
      .meta({
        description:
          'A VPN tunnel that is associated with this VPN gateway. There may be multiple VPN tunnels configured on a VPN gateway, and only the one relevant to the test is displayed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Compute Engine VPN gateway.' })

export type VpnGatewayInfo = z.infer<typeof VpnGatewayInfoSchema>

export const VpnTunnelInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of a VPN tunnel.' }).exactOptional(),
    networkUri: z
      .string()
      .meta({ description: 'URI of a Compute Engine network where the VPN tunnel is configured.' })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Name of a Google Cloud region where this VPN tunnel is configured.' })
      .exactOptional(),
    remoteGateway: z
      .string()
      .meta({ description: 'URI of a VPN gateway at remote end of the tunnel.' })
      .exactOptional(),
    remoteGatewayIp: z
      .string()
      .meta({ description: "Remote VPN gateway's IP address." })
      .exactOptional(),
    routingType: z
      .enum(['ROUTING_TYPE_UNSPECIFIED', 'ROUTE_BASED', 'POLICY_BASED', 'DYNAMIC'])
      .meta({ description: 'Type of the routing policy.' })
      .exactOptional(),
    sourceGateway: z
      .string()
      .meta({ description: 'URI of the VPN gateway at local end of the tunnel.' })
      .exactOptional(),
    sourceGatewayIp: z
      .string()
      .meta({ description: "Local VPN gateway's IP address." })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of a VPN tunnel.' }).exactOptional(),
  })
  .meta({ description: 'For display only. Metadata associated with a Compute Engine VPN tunnel.' })

export type VpnTunnelInfo = z.infer<typeof VpnTunnelInfoSchema>

export const StepSchema = z
  .object({
    abort: AbortInfoSchema.meta({
      description: 'Display information of the final state "abort" and reason.',
    }).exactOptional(),
    appEngineVersion: AppEngineVersionInfoSchema.meta({
      description: 'Display information of an App Engine service version.',
    }).exactOptional(),
    causesDrop: z
      .boolean()
      .meta({ description: 'This is a step that leads to the final state Drop.' })
      .exactOptional(),
    cloudFunction: CloudFunctionInfoSchema.meta({
      description: 'Display information of a Cloud Function.',
    }).exactOptional(),
    cloudRunRevision: CloudRunRevisionInfoSchema.meta({
      description: 'Display information of a Cloud Run revision.',
    }).exactOptional(),
    cloudSqlInstance: CloudSQLInstanceInfoSchema.meta({
      description: 'Display information of a Cloud SQL instance.',
    }).exactOptional(),
    deliver: DeliverInfoSchema.meta({
      description: 'Display information of the final state "deliver" and reason.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the step. Usually this is a summary of the state.' })
      .exactOptional(),
    drop: DropInfoSchema.meta({
      description: 'Display information of the final state "drop" and reason.',
    }).exactOptional(),
    endpoint: EndpointInfoSchema.meta({
      description:
        'Display information of the source and destination under analysis. The endpoint information in an intermediate state may differ with the initial input, as it might be modified by state like NAT, or Connection Proxy.',
    }).exactOptional(),
    firewall: FirewallInfoSchema.meta({
      description: 'Display information of a Compute Engine firewall rule.',
    }).exactOptional(),
    forward: ForwardInfoSchema.meta({
      description: 'Display information of the final state "forward" and reason.',
    }).exactOptional(),
    forwardingRule: ForwardingRuleInfoSchema.meta({
      description: 'Display information of a Compute Engine forwarding rule.',
    }).exactOptional(),
    gkeMaster: GKEMasterInfoSchema.meta({
      description: 'Display information of a Google Kubernetes Engine cluster master.',
    }).exactOptional(),
    instance: InstanceInfoSchema.meta({
      description: 'Display information of a Compute Engine instance.',
    }).exactOptional(),
    loadBalancer: LoadBalancerInfoSchema.meta({
      description: 'Display information of the load balancers.',
    }).exactOptional(),
    network: NetworkInfoSchema.meta({
      description: 'Display information of a Google Cloud network.',
    }).exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Project ID that contains the configuration this step is validating.' })
      .exactOptional(),
    route: RouteInfoSchema.meta({
      description: 'Display information of a Compute Engine route.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'START_FROM_INSTANCE',
        'START_FROM_INTERNET',
        'START_FROM_PRIVATE_NETWORK',
        'START_FROM_GKE_MASTER',
        'START_FROM_CLOUD_SQL_INSTANCE',
        'START_FROM_CLOUD_FUNCTION',
        'START_FROM_APP_ENGINE_VERSION',
        'START_FROM_CLOUD_RUN_REVISION',
        'APPLY_INGRESS_FIREWALL_RULE',
        'APPLY_EGRESS_FIREWALL_RULE',
        'APPLY_ROUTE',
        'APPLY_FORWARDING_RULE',
        'SPOOFING_APPROVED',
        'ARRIVE_AT_INSTANCE',
        'ARRIVE_AT_INTERNAL_LOAD_BALANCER',
        'ARRIVE_AT_EXTERNAL_LOAD_BALANCER',
        'ARRIVE_AT_VPN_GATEWAY',
        'ARRIVE_AT_VPN_TUNNEL',
        'ARRIVE_AT_VPC_CONNECTOR',
        'NAT',
        'PROXY_CONNECTION',
        'DELIVER',
        'DROP',
        'FORWARD',
        'ABORT',
        'VIEWER_PERMISSION_MISSING',
      ])
      .meta({ description: 'Each step is in one of the pre-defined states.' })
      .exactOptional(),
    vpcConnector: VpcConnectorInfoSchema.meta({
      description: 'Display information of a VPC connector.',
    }).exactOptional(),
    vpnGateway: VpnGatewayInfoSchema.meta({
      description: 'Display information of a Compute Engine VPN gateway.',
    }).exactOptional(),
    vpnTunnel: VpnTunnelInfoSchema.meta({
      description: 'Display information of a Compute Engine VPN tunnel.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A simulated forwarding path is composed of multiple steps. Each step has a well-defined state and an associated configuration.',
  })

export type Step = z.infer<typeof StepSchema>

export const TraceSchema = z
  .object({
    endpointInfo: EndpointInfoSchema.meta({
      description:
        'Derived from the source and destination endpoints definition specified by user request, and validated by the data plane model. If there are multiple traces starting from different source locations, then the endpoint_info may be different between traces.',
    }).exactOptional(),
    steps: z
      .array(StepSchema)
      .meta({
        description:
          'A trace of a test contains multiple steps from the initial state to the final state (delivered, dropped, forwarded, or aborted). The steps are ordered by the processing sequence within the simulated network state machine. It is critical to preserve the order of the steps and avoid reordering or sorting them.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Trace represents one simulated packet forwarding path. * Each trace contains multiple ordered steps. * Each step is in a particular state with associated configuration. * State is categorized as final or non-final states. * Each final state has a reason associated. * Each trace must end with a final state (the last step). ``` |---------------------Trace----------------------| Step1(State) Step2(State) --- StepN(State(final)) ```',
  })

export type Trace = z.infer<typeof TraceSchema>

export const ReachabilityDetailsSchema = z
  .object({
    error: StatusSchema.meta({
      description: 'The details of a failure or a cancellation of reachability analysis.',
    }).exactOptional(),
    result: z
      .enum(['RESULT_UNSPECIFIED', 'REACHABLE', 'UNREACHABLE', 'AMBIGUOUS', 'UNDETERMINED'])
      .meta({ description: "The overall result of the test's configuration analysis." })
      .exactOptional(),
    traces: z
      .array(TraceSchema)
      .meta({
        description:
          'Result may contain a list of traces if a test has multiple possible paths in the network, such as when destination endpoint is a load balancer with multiple backends.',
      })
      .exactOptional(),
    verifyTime: z
      .string()
      .meta({ description: 'The time of the configuration analysis.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of the configuration analysis from the last run of the test.' })

export type ReachabilityDetails = z.infer<typeof ReachabilityDetailsSchema>

export const ConnectivityTestSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the test was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The user-supplied description of the Connectivity Test. Maximum of 512 characters.',
      })
      .exactOptional(),
    destination: EndpointSchema.meta({
      description:
        "Required. Destination specification of the Connectivity Test. You can use a combination of destination IP address, Compute Engine VM instance, or VPC network to uniquely identify the destination location. Even if the destination IP address is not unique, the source IP location is unique. Usually, the analysis can infer the destination endpoint from route information. If the destination you specify is a VM instance and the instance has multiple network interfaces, then you must also specify either a destination IP address or VPC network to identify the destination interface. A reachability analysis proceeds even if the destination location is ambiguous. However, the result can include endpoints that you don't intend to test.",
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of a Connectivity Test.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Resource labels to represent user-provided metadata.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Unique name of the resource using the form: `projects/{project_id}/locations/global/connectivityTests/{test}`',
      })
      .exactOptional(),
    probingDetails: ProbingDetailsSchema.meta({
      description:
        'Output only. The probing details of this test from the latest run, present for applicable tests only. The details are updated when creating a new test, updating an existing test, or triggering a one-time rerun of an existing test.',
      readOnly: true,
    }).exactOptional(),
    protocol: z
      .string()
      .meta({ description: 'IP Protocol of the test. When not provided, "TCP" is assumed.' })
      .exactOptional(),
    reachabilityDetails: ReachabilityDetailsSchema.meta({
      description:
        'Output only. The reachability details of this test from the latest run. The details are updated when creating a new test, updating an existing test, or triggering a one-time rerun of an existing test.',
      readOnly: true,
    }).exactOptional(),
    relatedProjects: z
      .array(z.string())
      .meta({
        description:
          'Other projects that may be relevant for reachability analysis. This is applicable to scenarios where a test can cross project boundaries.',
      })
      .exactOptional(),
    source: EndpointSchema.meta({
      description:
        "Required. Source specification of the Connectivity Test. You can use a combination of source IP address, virtual machine (VM) instance, or Compute Engine network to uniquely identify the source location. Examples: If the source IP address is an internal IP address within a Google Cloud Virtual Private Cloud (VPC) network, then you must also specify the VPC network. Otherwise, specify the VM instance, which already contains its internal IP address and VPC network information. If the source of the test is within an on-premises network, then you must provide the destination VPC network. If the source endpoint is a Compute Engine VM instance with multiple network interfaces, the instance itself is not sufficient to identify the endpoint. So, you must also specify the source IP address or VPC network. A reachability analysis proceeds even if the source location is ambiguous. However, the test result may include endpoints that you don't intend to test.",
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: "Output only. The time the test's configuration was updated.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Connectivity Test for a network reachability analysis.' })

export type ConnectivityTest = z.infer<typeof ConnectivityTestSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ListConnectivityTestsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Page token to fetch the next set of Connectivity Tests.' })
      .exactOptional(),
    resources: z
      .array(ConnectivityTestSchema)
      .meta({ description: 'List of Connectivity Tests.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({
        description: 'Locations that could not be reached (when querying all locations with `-`).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListConnectivityTests` method.' })

export type ListConnectivityTestsResponse = z.infer<typeof ListConnectivityTestsResponseSchema>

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

export const OperationMetadataSchema = z
  .object({
    apiVersion: z.string().meta({ description: 'API version.' }).exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({ description: 'Specifies if cancellation was requested for the operation.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({ description: 'Human-readable status of the operation, if any.' })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Target of the operation - for example projects/project-1/locations/global/connectivityTests/test-1',
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing an Operation' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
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
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const RerunConnectivityTestRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `RerunConnectivityTest` method.' })

export type RerunConnectivityTestRequest = z.infer<typeof RerunConnectivityTestRequestSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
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

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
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

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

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

export const getV1beta1NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
  json: ConnectivityTestSchema,
  response: OperationSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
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

export const getV1beta1NameOperationsHandler = defineHandler({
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

export const postV1beta1NameCancelHandler = defineHandler({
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

export const postV1beta1NameRerunHandler = defineHandler({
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
  json: RerunConnectivityTestRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentConnectivityTestsHandler = defineHandler({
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
  response: ListConnectivityTestsResponseSchema,
})

export const postV1beta1ParentConnectivityTestsHandler = defineHandler({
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
    testId: z.string().exactOptional(),
  }),
  json: ConnectivityTestSchema,
  response: OperationSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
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
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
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
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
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
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
