import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AbortInfoSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Causes that the analysis is aborted.' }),
  ),
  projectsMissingPermission: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of project IDs that the user has specified in the request but does not have permission to access network configs. Analysis is aborted in this case with the PERMISSION_DENIED cause.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the resource that caused the abort.' }),
  ),
}).annotate({ description: 'Details of the final state "abort" and associated resource.' })

export type AbortInfo = Schema.Schema.Type<typeof AbortInfoSchema>

export const AppEngineVersionEndpointSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions) name.',
    }),
  ),
}).annotate({ description: 'Wrapper for app engine service version attributes.' })

export type AppEngineVersionEndpoint = Schema.Schema.Type<typeof AppEngineVersionEndpointSchema>

export const AppEngineVersionInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of an App Engine version.' }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({ description: 'App Engine execution environment for a version.' }),
  ),
  runtime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Runtime of the App Engine version.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of an App Engine version.' })),
}).annotate({ description: 'For display only. Metadata associated with an App Engine version.' })

export type AppEngineVersionInfo = Schema.Schema.Type<typeof AppEngineVersionInfoSchema>

export const AuditLogConfigSchema = Schema.Struct({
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

export type AuditLogConfig = Schema.Schema.Type<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(AuditLogConfigSchema).annotate({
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

export type AuditConfig = Schema.Schema.Type<typeof AuditConfigSchema>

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

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CloudFunctionEndpointSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A [Cloud Function](https://cloud.google.com/functions) name.',
    }),
  ),
}).annotate({ description: 'Wrapper for Cloud Function attributes.' })

export type CloudFunctionEndpoint = Schema.Schema.Type<typeof CloudFunctionEndpointSchema>

export const CloudFunctionInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a Cloud Function.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location in which the Cloud Function is deployed.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of a Cloud Function.' })),
  versionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Latest successfully deployed version id of the Cloud Function.',
    }),
  ),
}).annotate({ description: 'For display only. Metadata associated with a Cloud Function.' })

export type CloudFunctionInfo = Schema.Schema.Type<typeof CloudFunctionInfoSchema>

export const CloudRunRevisionEndpointSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get) URI. The format is: projects/{project}/locations/{location}/revisions/{revision}',
    }),
  ),
}).annotate({ description: 'Wrapper for Cloud Run revision attributes.' })

export type CloudRunRevisionEndpoint = Schema.Schema.Type<typeof CloudRunRevisionEndpointSchema>

export const CloudRunRevisionInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a Cloud Run revision.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location in which this revision is deployed.' }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of Cloud Run Service this revision belongs to.' }),
  ),
  serviceUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of Cloud Run service this revision belongs to.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of a Cloud Run revision.' })),
}).annotate({ description: 'For display only. Metadata associated with a Cloud Run revision.' })

export type CloudRunRevisionInfo = Schema.Schema.Type<typeof CloudRunRevisionInfoSchema>

export const CloudSQLInstanceInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a Cloud SQL instance.' }),
  ),
  externalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'External IP address of a Cloud SQL instance.' }),
  ),
  internalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal IP address of a Cloud SQL instance.' }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI of a Cloud SQL instance network or empty string if the instance does not have one.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Region in which the Cloud SQL instance is running.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of a Cloud SQL instance.' })),
}).annotate({ description: 'For display only. Metadata associated with a Cloud SQL instance.' })

export type CloudSQLInstanceInfo = Schema.Schema.Type<typeof CloudSQLInstanceInfoSchema>

export const EndpointSchema = Schema.Struct({
  appEngineVersion: Schema.optionalKey(
    AppEngineVersionEndpointSchema.annotate({
      description:
        'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions).',
    }),
  ),
  cloudFunction: Schema.optionalKey(
    CloudFunctionEndpointSchema.annotate({
      description: 'A [Cloud Function](https://cloud.google.com/functions).',
    }),
  ),
  cloudRunRevision: Schema.optionalKey(
    CloudRunRevisionEndpointSchema.annotate({
      description:
        'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get)',
    }),
  ),
  cloudSqlInstance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A [Cloud SQL](https://cloud.google.com/sql) instance URI.',
    }),
  ),
  forwardingRule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Forwarding rule URI. Forwarding rules are frontends for load balancers, PSC endpoints and Protocol Forwarding. Format: projects/{project}/global/forwardingRules/{id} or projects/{project}/regions/{region}/forwardingRules/{id}',
    }),
  ),
  forwardingRuleTarget: Schema.optionalKey(
    Schema.Literals([
      'FORWARDING_RULE_TARGET_UNSPECIFIED',
      'INSTANCE',
      'LOAD_BALANCER',
      'VPN_GATEWAY',
      'PSC',
    ]).annotate({
      description: 'Output only. Specifies the type of the target of the forwarding rule.',
      readOnly: true,
    }),
  ),
  gkeMasterCluster: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A cluster URI for [Google Kubernetes Engine master](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture).',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Compute Engine instance URI.' }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address of the endpoint, which can be an external or internal IP. An IPv6 address is only allowed when the test's destination is a [global load balancer VIP](https://cloud.google.com/load-balancing/docs/load-balancing-overview).",
    }),
  ),
  loadBalancerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the load balancer the forwarding rule points to. Empty for forwarding rules not related to load balancers.',
      readOnly: true,
    }),
  ),
  loadBalancerType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. Type of the load balancer the forwarding rule points to.',
      readOnly: true,
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Compute Engine network URI.' }),
  ),
  networkType: Schema.optionalKey(
    Schema.Literals(['NETWORK_TYPE_UNSPECIFIED', 'GCP_NETWORK', 'NON_GCP_NETWORK']).annotate({
      description:
        'Type of the network where the endpoint is located. Applicable only to source endpoint, as destination network type can be inferred from the source.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The IP protocol port of the endpoint. Only applicable when protocol is TCP or UDP.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Project ID where the endpoint is located. The Project ID can be derived from the URI if you provide a VM instance or network URI. The following are two cases where you must provide the project ID: 1. Only the IP address is specified, and the IP address is within a GCP project. 2. When you are using Shared VPC and the IP address that you provide is from the service project. In this case, the network that the IP address resides in is defined in the host project.',
    }),
  ),
}).annotate({ description: 'Source or destination of the Connectivity Test.' })

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const EdgeLocationSchema = Schema.Struct({
  metropolitanArea: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the metropolitan area.' }),
  ),
}).annotate({
  description:
    'Representation of a network edge location as per https://cloud.google.com/vpc/docs/edge-locations.',
})

export type EdgeLocation = Schema.Schema.Type<typeof EdgeLocationSchema>

export const EndpointInfoSchema = Schema.Struct({
  destinationIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination IP address.' }),
  ),
  destinationNetworkUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the network where this packet is sent to.' }),
  ),
  destinationPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Destination port. Only valid when protocol is TCP or UDP.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP protocol in string format, for example: "TCP", "UDP", "ICMP".',
    }),
  ),
  sourceAgentUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI of the source telemetry agent this packet originates from.',
    }),
  ),
  sourceIp: Schema.optionalKey(Schema.String.annotate({ description: 'Source IP address.' })),
  sourceNetworkUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI of the network where this packet originates from.',
    }),
  ),
  sourcePort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Source port. Only valid when protocol is TCP or UDP.',
    }),
  ),
}).annotate({
  description:
    'For display only. The specification of the endpoints for the test. EndpointInfo is derived from source and destination Endpoint and validated by the backend data plane model.',
})

export type EndpointInfo = Schema.Schema.Type<typeof EndpointInfoSchema>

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
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const LatencyPercentileSchema = Schema.Struct({
  latencyMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'percent-th percentile of latency observed, in microseconds. Fraction of percent/100 of samples have latency lower or equal to the value of this field.',
    }),
  ),
  percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Percentage of samples this data point applies to.',
    }),
  ),
}).annotate({ description: 'Latency percentile rank and value.' })

export type LatencyPercentile = Schema.Schema.Type<typeof LatencyPercentileSchema>

export const LatencyDistributionSchema = Schema.Struct({
  latencyPercentiles: Schema.optionalKey(
    Schema.Array(LatencyPercentileSchema).annotate({
      description: 'Representative latency percentiles.',
    }),
  ),
}).annotate({ description: 'Describes measured latency distribution.' })

export type LatencyDistribution = Schema.Schema.Type<typeof LatencyDistributionSchema>

export const ProbingDetailsSchema = Schema.Struct({
  abortCause: Schema.optionalKey(
    Schema.Literals([
      'PROBING_ABORT_CAUSE_UNSPECIFIED',
      'PERMISSION_DENIED',
      'NO_SOURCE_LOCATION',
    ]).annotate({ description: 'The reason probing was aborted.' }),
  ),
  destinationEgressLocation: Schema.optionalKey(
    EdgeLocationSchema.annotate({
      description:
        'The EdgeLocation from which a packet destined for/originating from the internet will egress/ingress the Google network. This will only be populated for a connectivity test which has an internet destination/source address. The absence of this field *must not* be used as an indication that the destination/source is part of the Google network.',
    }),
  ),
  endpointInfo: Schema.optionalKey(
    EndpointInfoSchema.annotate({
      description:
        'The source and destination endpoints derived from the test input and used for active probing.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Details about an internal failure or the cancellation of active probing.',
    }),
  ),
  probingLatency: Schema.optionalKey(
    LatencyDistributionSchema.annotate({
      description:
        'Latency as measured by active probing in one direction: from the source to the destination endpoint.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Literals([
      'PROBING_RESULT_UNSPECIFIED',
      'REACHABLE',
      'UNREACHABLE',
      'REACHABILITY_INCONSISTENT',
      'UNDETERMINED',
    ]).annotate({ description: 'The overall result of active probing.' }),
  ),
  sentProbeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of probes sent.' }),
  ),
  successfulProbeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of probes that reached the destination.',
    }),
  ),
  verifyTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time that reachability was assessed through active probing.',
    }),
  ),
}).annotate({ description: 'Results of active probing from the last run of the test.' })

export type ProbingDetails = Schema.Schema.Type<typeof ProbingDetailsSchema>

export const DeliverInfoSchema = Schema.Struct({
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the resource that the packet is delivered to.' }),
  ),
  target: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Target type where the packet is delivered to.' }),
  ),
}).annotate({ description: 'Details of the final state "deliver" and associated resource.' })

export type DeliverInfo = Schema.Schema.Type<typeof DeliverInfoSchema>

export const DropInfoSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Cause that the packet is dropped.' }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the resource that caused the drop.' }),
  ),
}).annotate({ description: 'Details of the final state "drop" and associated resource.' })

export type DropInfo = Schema.Schema.Type<typeof DropInfoSchema>

export const FirewallInfoSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Possible values: ALLOW, DENY' }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Possible values: INGRESS, EGRESS' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
    }),
  ),
  firewallRuleType: Schema.optionalKey(
    Schema.Literals([
      'FIREWALL_RULE_TYPE_UNSPECIFIED',
      'HIERARCHICAL_FIREWALL_POLICY_RULE',
      'VPC_FIREWALL_RULE',
      'IMPLIED_VPC_FIREWALL_RULE',
      'SERVERLESS_VPC_ACCESS_MANAGED_FIREWALL_RULE',
      'NETWORK_FIREWALL_POLICY_RULE',
    ]).annotate({ description: "The firewall rule's type." }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI of the VPC network that the firewall rule is associated with. This field is not applicable to hierarchical firewall policy rules.',
    }),
  ),
  policy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hierarchical firewall policy that this rule is associated with. This field is not applicable to VPC firewall rules.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The priority of the firewall rule.',
    }),
  ),
  targetServiceAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The target service accounts specified by the firewall rule.',
    }),
  ),
  targetTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The target tags defined by the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI of the VPC firewall rule. This field is not applicable to implied firewall rules or hierarchical firewall policy rules.',
    }),
  ),
}).annotate({
  description:
    'For display only. Metadata associated with a VPC firewall rule, an implied VPC firewall rule, or a hierarchical firewall policy rule.',
})

export type FirewallInfo = Schema.Schema.Type<typeof FirewallInfoSchema>

export const ForwardInfoSchema = Schema.Struct({
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the resource that the packet is forwarded to.' }),
  ),
  target: Schema.optionalKey(
    Schema.Literals([
      'TARGET_UNSPECIFIED',
      'PEERING_VPC',
      'VPN_GATEWAY',
      'INTERCONNECT',
      'GKE_MASTER',
      'IMPORTED_CUSTOM_ROUTE_NEXT_HOP',
      'CLOUD_SQL_INSTANCE',
      'ANOTHER_PROJECT',
    ]).annotate({ description: 'Target type where this packet is forwarded to.' }),
  ),
}).annotate({ description: 'Details of the final state "forward" and associated resource.' })

export type ForwardInfo = Schema.Schema.Type<typeof ForwardInfoSchema>

export const ForwardingRuleInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a Compute Engine forwarding rule.' }),
  ),
  matchedPortRange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Port range defined in the forwarding rule that matches the test.',
    }),
  ),
  matchedProtocol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Protocol defined in the forwarding rule that matches the test.',
    }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Network URI. Only valid for Internal Load Balancer.' }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({ description: 'Target type of the forwarding rule.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of a Compute Engine forwarding rule.' }),
  ),
  vip: Schema.optionalKey(Schema.String.annotate({ description: 'VIP of the forwarding rule.' })),
}).annotate({
  description: 'For display only. Metadata associated with a Compute Engine forwarding rule.',
})

export type ForwardingRuleInfo = Schema.Schema.Type<typeof ForwardingRuleInfoSchema>

export const GKEMasterInfoSchema = Schema.Struct({
  clusterNetworkUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of a GKE cluster network.' }),
  ),
  clusterUri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of a GKE cluster.' })),
  externalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'External IP address of a GKE cluster master.' }),
  ),
  internalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal IP address of a GKE cluster master.' }),
  ),
}).annotate({
  description:
    'For display only. Metadata associated with a Google Kubernetes Engine (GKE) cluster master.',
})

export type GKEMasterInfo = Schema.Schema.Type<typeof GKEMasterInfoSchema>

export const InstanceInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a Compute Engine instance.' }),
  ),
  externalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'External IP address of the network interface.' }),
  ),
  interface: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the network interface of a Compute Engine instance.',
    }),
  ),
  internalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal IP address of the network interface.' }),
  ),
  networkTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Network tags configured on the instance.',
    }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of a Compute Engine network.' }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service account authorized for the instance.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of a Compute Engine instance.' }),
  ),
}).annotate({
  description: 'For display only. Metadata associated with a Compute Engine instance.',
})

export type InstanceInfo = Schema.Schema.Type<typeof InstanceInfoSchema>

export const LoadBalancerBackendSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of a Compute Engine instance or network endpoint.',
    }),
  ),
  healthCheckAllowingFirewallRules: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of firewall rule URIs allowing probes from health check IP ranges.',
    }),
  ),
  healthCheckBlockingFirewallRules: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of firewall rule URIs blocking probes from health check IP ranges.',
    }),
  ),
  healthCheckFirewallState: Schema.optionalKey(
    Schema.Literals([
      'HEALTH_CHECK_FIREWALL_STATE_UNSPECIFIED',
      'CONFIGURED',
      'MISCONFIGURED',
    ]).annotate({ description: 'State of the health check firewall configuration.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI of a Compute Engine instance or network endpoint.',
    }),
  ),
}).annotate({
  description: 'For display only. Metadata associated with a specific load balancer backend.',
})

export type LoadBalancerBackend = Schema.Schema.Type<typeof LoadBalancerBackendSchema>

export const LoadBalancerInfoSchema = Schema.Struct({
  backendType: Schema.optionalKey(
    Schema.Literals([
      'BACKEND_TYPE_UNSPECIFIED',
      'BACKEND_SERVICE',
      'TARGET_POOL',
      'TARGET_INSTANCE',
    ]).annotate({ description: "Type of load balancer's backend configuration." }),
  ),
  backendUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Backend configuration URI.' }),
  ),
  backends: Schema.optionalKey(
    Schema.Array(LoadBalancerBackendSchema).annotate({
      description: 'Information for the loadbalancer backends.',
    }),
  ),
  healthCheckUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the health check for the load balancer.' }),
  ),
  loadBalancerType: Schema.optionalKey(
    Schema.Literals([
      'LOAD_BALANCER_TYPE_UNSPECIFIED',
      'INTERNAL_TCP_UDP',
      'NETWORK_TCP_UDP',
      'HTTP_PROXY',
      'TCP_PROXY',
      'SSL_PROXY',
    ]).annotate({ description: 'Type of the load balancer.' }),
  ),
}).annotate({ description: 'For display only. Metadata associated with a load balancer.' })

export type LoadBalancerInfo = Schema.Schema.Type<typeof LoadBalancerInfoSchema>

export const NetworkInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a Compute Engine network.' }),
  ),
  matchedIpRange: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IP range that matches the test.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of a Compute Engine network.' }),
  ),
}).annotate({ description: 'For display only. Metadata associated with a Compute Engine network.' })

export type NetworkInfo = Schema.Schema.Type<typeof NetworkInfoSchema>

export const RouteInfoSchema = Schema.Struct({
  destIpRange: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination IP range of the route.' }),
  ),
  destPortRanges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Destination port ranges of the route. Policy based routes only.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a Compute Engine route.' }),
  ),
  instanceTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Instance tags of the route.' }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of a Compute Engine network.' }),
  ),
  nextHop: Schema.optionalKey(Schema.String.annotate({ description: 'Next hop of the route.' })),
  nextHopType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of next hop.' }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Priority of the route.' }),
  ),
  protocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Protocols of the route. Policy based routes only.',
    }),
  ),
  routeType: Schema.optionalKey(
    Schema.Literals([
      'ROUTE_TYPE_UNSPECIFIED',
      'SUBNET',
      'STATIC',
      'DYNAMIC',
      'PEERING_SUBNET',
      'PEERING_STATIC',
      'PEERING_DYNAMIC',
      'POLICY_BASED',
    ]).annotate({ description: 'Type of route.' }),
  ),
  srcIpRange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source IP address range of the route. Policy based routes only.',
    }),
  ),
  srcPortRanges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Source port ranges of the route. Policy based routes only.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI of a Compute Engine route. Dynamic route from cloud router does not have a URI. Advertised route from Google Cloud VPC to on-premises network also does not have a URI.',
    }),
  ),
}).annotate({ description: 'For display only. Metadata associated with a Compute Engine route.' })

export type RouteInfo = Schema.Schema.Type<typeof RouteInfoSchema>

export const VpcConnectorInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a VPC connector.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location in which the VPC connector is deployed.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of a VPC connector.' })),
}).annotate({ description: 'For display only. Metadata associated with a VPC connector.' })

export type VpcConnectorInfo = Schema.Schema.Type<typeof VpcConnectorInfoSchema>

export const VpnGatewayInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a VPN gateway.' }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the VPN gateway.' }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI of a Compute Engine network where the VPN gateway is configured.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of a Google Cloud region where this VPN gateway is configured.',
    }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of a VPN gateway.' })),
  vpnTunnelUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A VPN tunnel that is associated with this VPN gateway. There may be multiple VPN tunnels configured on a VPN gateway, and only the one relevant to the test is displayed.',
    }),
  ),
}).annotate({
  description: 'For display only. Metadata associated with a Compute Engine VPN gateway.',
})

export type VpnGatewayInfo = Schema.Schema.Type<typeof VpnGatewayInfoSchema>

export const VpnTunnelInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of a VPN tunnel.' })),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI of a Compute Engine network where the VPN tunnel is configured.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of a Google Cloud region where this VPN tunnel is configured.',
    }),
  ),
  remoteGateway: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of a VPN gateway at remote end of the tunnel.' }),
  ),
  remoteGatewayIp: Schema.optionalKey(
    Schema.String.annotate({ description: "Remote VPN gateway's IP address." }),
  ),
  routingType: Schema.optionalKey(
    Schema.Literals([
      'ROUTING_TYPE_UNSPECIFIED',
      'ROUTE_BASED',
      'POLICY_BASED',
      'DYNAMIC',
    ]).annotate({ description: 'Type of the routing policy.' }),
  ),
  sourceGateway: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the VPN gateway at local end of the tunnel.' }),
  ),
  sourceGatewayIp: Schema.optionalKey(
    Schema.String.annotate({ description: "Local VPN gateway's IP address." }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of a VPN tunnel.' })),
}).annotate({
  description: 'For display only. Metadata associated with a Compute Engine VPN tunnel.',
})

export type VpnTunnelInfo = Schema.Schema.Type<typeof VpnTunnelInfoSchema>

export const StepSchema = Schema.Struct({
  abort: Schema.optionalKey(
    AbortInfoSchema.annotate({
      description: 'Display information of the final state "abort" and reason.',
    }),
  ),
  appEngineVersion: Schema.optionalKey(
    AppEngineVersionInfoSchema.annotate({
      description: 'Display information of an App Engine service version.',
    }),
  ),
  causesDrop: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'This is a step that leads to the final state Drop.' }),
  ),
  cloudFunction: Schema.optionalKey(
    CloudFunctionInfoSchema.annotate({ description: 'Display information of a Cloud Function.' }),
  ),
  cloudRunRevision: Schema.optionalKey(
    CloudRunRevisionInfoSchema.annotate({
      description: 'Display information of a Cloud Run revision.',
    }),
  ),
  cloudSqlInstance: Schema.optionalKey(
    CloudSQLInstanceInfoSchema.annotate({
      description: 'Display information of a Cloud SQL instance.',
    }),
  ),
  deliver: Schema.optionalKey(
    DeliverInfoSchema.annotate({
      description: 'Display information of the final state "deliver" and reason.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the step. Usually this is a summary of the state.',
    }),
  ),
  drop: Schema.optionalKey(
    DropInfoSchema.annotate({
      description: 'Display information of the final state "drop" and reason.',
    }),
  ),
  endpoint: Schema.optionalKey(
    EndpointInfoSchema.annotate({
      description:
        'Display information of the source and destination under analysis. The endpoint information in an intermediate state may differ with the initial input, as it might be modified by state like NAT, or Connection Proxy.',
    }),
  ),
  firewall: Schema.optionalKey(
    FirewallInfoSchema.annotate({
      description: 'Display information of a Compute Engine firewall rule.',
    }),
  ),
  forward: Schema.optionalKey(
    ForwardInfoSchema.annotate({
      description: 'Display information of the final state "forward" and reason.',
    }),
  ),
  forwardingRule: Schema.optionalKey(
    ForwardingRuleInfoSchema.annotate({
      description: 'Display information of a Compute Engine forwarding rule.',
    }),
  ),
  gkeMaster: Schema.optionalKey(
    GKEMasterInfoSchema.annotate({
      description: 'Display information of a Google Kubernetes Engine cluster master.',
    }),
  ),
  instance: Schema.optionalKey(
    InstanceInfoSchema.annotate({
      description: 'Display information of a Compute Engine instance.',
    }),
  ),
  loadBalancer: Schema.optionalKey(
    LoadBalancerInfoSchema.annotate({ description: 'Display information of the load balancers.' }),
  ),
  network: Schema.optionalKey(
    NetworkInfoSchema.annotate({ description: 'Display information of a Google Cloud network.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Project ID that contains the configuration this step is validating.',
    }),
  ),
  route: Schema.optionalKey(
    RouteInfoSchema.annotate({ description: 'Display information of a Compute Engine route.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Each step is in one of the pre-defined states.' }),
  ),
  vpcConnector: Schema.optionalKey(
    VpcConnectorInfoSchema.annotate({ description: 'Display information of a VPC connector.' }),
  ),
  vpnGateway: Schema.optionalKey(
    VpnGatewayInfoSchema.annotate({
      description: 'Display information of a Compute Engine VPN gateway.',
    }),
  ),
  vpnTunnel: Schema.optionalKey(
    VpnTunnelInfoSchema.annotate({
      description: 'Display information of a Compute Engine VPN tunnel.',
    }),
  ),
}).annotate({
  description:
    'A simulated forwarding path is composed of multiple steps. Each step has a well-defined state and an associated configuration.',
})

export type Step = Schema.Schema.Type<typeof StepSchema>

export const TraceSchema = Schema.Struct({
  endpointInfo: Schema.optionalKey(
    EndpointInfoSchema.annotate({
      description:
        'Derived from the source and destination endpoints definition specified by user request, and validated by the data plane model. If there are multiple traces starting from different source locations, then the endpoint_info may be different between traces.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(StepSchema).annotate({
      description:
        'A trace of a test contains multiple steps from the initial state to the final state (delivered, dropped, forwarded, or aborted). The steps are ordered by the processing sequence within the simulated network state machine. It is critical to preserve the order of the steps and avoid reordering or sorting them.',
    }),
  ),
}).annotate({
  description:
    'Trace represents one simulated packet forwarding path. * Each trace contains multiple ordered steps. * Each step is in a particular state with associated configuration. * State is categorized as final or non-final states. * Each final state has a reason associated. * Each trace must end with a final state (the last step). ``` |---------------------Trace----------------------| Step1(State) Step2(State) --- StepN(State(final)) ```',
})

export type Trace = Schema.Schema.Type<typeof TraceSchema>

export const ReachabilityDetailsSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The details of a failure or a cancellation of reachability analysis.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Literals([
      'RESULT_UNSPECIFIED',
      'REACHABLE',
      'UNREACHABLE',
      'AMBIGUOUS',
      'UNDETERMINED',
    ]).annotate({ description: "The overall result of the test's configuration analysis." }),
  ),
  traces: Schema.optionalKey(
    Schema.Array(TraceSchema).annotate({
      description:
        'Result may contain a list of traces if a test has multiple possible paths in the network, such as when destination endpoint is a load balancer with multiple backends.',
    }),
  ),
  verifyTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time of the configuration analysis.' }),
  ),
}).annotate({ description: 'Results of the configuration analysis from the last run of the test.' })

export type ReachabilityDetails = Schema.Schema.Type<typeof ReachabilityDetailsSchema>

export const ConnectivityTestSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the test was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-supplied description of the Connectivity Test. Maximum of 512 characters.',
    }),
  ),
  destination: Schema.optionalKey(
    EndpointSchema.annotate({
      description:
        "Required. Destination specification of the Connectivity Test. You can use a combination of destination IP address, Compute Engine VM instance, or VPC network to uniquely identify the destination location. Even if the destination IP address is not unique, the source IP location is unique. Usually, the analysis can infer the destination endpoint from route information. If the destination you specify is a VM instance and the instance has multiple network interfaces, then you must also specify either a destination IP address or VPC network to identify the destination interface. A reachability analysis proceeds even if the destination location is ambiguous. However, the result can include endpoints that you don't intend to test.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of a Connectivity Test.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Resource labels to represent user-provided metadata.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique name of the resource using the form: `projects/{project_id}/locations/global/connectivityTests/{test}`',
    }),
  ),
  probingDetails: Schema.optionalKey(
    ProbingDetailsSchema.annotate({
      description:
        'Output only. The probing details of this test from the latest run, present for applicable tests only. The details are updated when creating a new test, updating an existing test, or triggering a one-time rerun of an existing test.',
      readOnly: true,
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP Protocol of the test. When not provided, "TCP" is assumed.',
    }),
  ),
  reachabilityDetails: Schema.optionalKey(
    ReachabilityDetailsSchema.annotate({
      description:
        'Output only. The reachability details of this test from the latest run. The details are updated when creating a new test, updating an existing test, or triggering a one-time rerun of an existing test.',
      readOnly: true,
    }),
  ),
  relatedProjects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Other projects that may be relevant for reachability analysis. This is applicable to scenarios where a test can cross project boundaries.',
    }),
  ),
  source: Schema.optionalKey(
    EndpointSchema.annotate({
      description:
        "Required. Source specification of the Connectivity Test. You can use a combination of source IP address, virtual machine (VM) instance, or Compute Engine network to uniquely identify the source location. Examples: If the source IP address is an internal IP address within a Google Cloud Virtual Private Cloud (VPC) network, then you must also specify the VPC network. Otherwise, specify the VM instance, which already contains its internal IP address and VPC network information. If the source of the test is within an on-premises network, then you must provide the destination VPC network. If the source endpoint is a Compute Engine VM instance with multiple network interfaces, the instance itself is not sufficient to identify the endpoint. So, you must also specify the source IP address or VPC network. A reachability analysis proceeds even if the source location is ambiguous. However, the test result may include endpoints that you don't intend to test.",
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The time the test's configuration was updated.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Connectivity Test for a network reachability analysis.' })

export type ConnectivityTest = Schema.Schema.Type<typeof ConnectivityTestSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ListConnectivityTestsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page token to fetch the next set of Connectivity Tests.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(ConnectivityTestSchema).annotate({ description: 'List of Connectivity Tests.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Locations that could not be reached (when querying all locations with `-`).',
    }),
  ),
}).annotate({ description: 'Response for the `ListConnectivityTests` method.' })

export type ListConnectivityTestsResponse = Schema.Schema.Type<
  typeof ListConnectivityTestsResponseSchema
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
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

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
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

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
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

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
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(Schema.String.annotate({ description: 'API version.' })),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if cancellation was requested for the operation.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation finished running.' }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable status of the operation, if any.' }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target of the operation - for example projects/project-1/locations/global/connectivityTests/test-1',
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the verb executed by the operation.' }),
  ),
}).annotate({ description: 'Metadata describing an Operation' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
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
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const RerunConnectivityTestRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for the `RerunConnectivityTest` method.',
})

export type RerunConnectivityTestRequest = Schema.Schema.Type<
  typeof RerunConnectivityTestRequestSchema
>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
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

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConnectivityTestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1beta1NameRerunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RerunConnectivityTestRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentConnectivityTestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ListConnectivityTestsResponseSchema),
})

export const postV1beta1ParentConnectivityTestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      testId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConnectivityTestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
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
      'options.requestedPolicyVersion': Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})
