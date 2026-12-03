import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AbortInfoSchema = type({
  'cause?': type
    .enumerated(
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
    )
    .describe('Causes that the analysis is aborted.'),
  'projectsMissingPermission?': type('string[]').describe(
    'List of project IDs that the user has specified in the request but does not have permission to access network configs. Analysis is aborted in this case with the PERMISSION_DENIED cause.',
  ),
  'resourceUri?': type('string').describe('URI of the resource that caused the abort.'),
}).describe('Details of the final state "abort" and associated resource.')

export type AbortInfo = typeof AbortInfoSchema.infer

export const AppEngineVersionEndpointSchema = type({
  'uri?': type('string').describe(
    'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions) name.',
  ),
}).describe('Wrapper for app engine service version attributes.')

export type AppEngineVersionEndpoint = typeof AppEngineVersionEndpointSchema.infer

export const AppEngineVersionInfoSchema = type({
  'displayName?': type('string').describe('Name of an App Engine version.'),
  'environment?': type('string').describe('App Engine execution environment for a version.'),
  'runtime?': type('string').describe('Runtime of the App Engine version.'),
  'uri?': type('string').describe('URI of an App Engine version.'),
}).describe('For display only. Metadata associated with an App Engine version.')

export type AppEngineVersionInfo = typeof AppEngineVersionInfoSchema.infer

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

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

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CloudFunctionEndpointSchema = type({
  'uri?': type('string').describe('A [Cloud Function](https://cloud.google.com/functions) name.'),
}).describe('Wrapper for Cloud Function attributes.')

export type CloudFunctionEndpoint = typeof CloudFunctionEndpointSchema.infer

export const CloudFunctionInfoSchema = type({
  'displayName?': type('string').describe('Name of a Cloud Function.'),
  'location?': type('string').describe('Location in which the Cloud Function is deployed.'),
  'uri?': type('string').describe('URI of a Cloud Function.'),
  'versionId?': type('string').describe(
    'Latest successfully deployed version id of the Cloud Function.',
  ),
}).describe('For display only. Metadata associated with a Cloud Function.')

export type CloudFunctionInfo = typeof CloudFunctionInfoSchema.infer

export const CloudRunRevisionEndpointSchema = type({
  'uri?': type('string').describe(
    'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get) URI. The format is: projects/{project}/locations/{location}/revisions/{revision}',
  ),
}).describe('Wrapper for Cloud Run revision attributes.')

export type CloudRunRevisionEndpoint = typeof CloudRunRevisionEndpointSchema.infer

export const CloudRunRevisionInfoSchema = type({
  'displayName?': type('string').describe('Name of a Cloud Run revision.'),
  'location?': type('string').describe('Location in which this revision is deployed.'),
  'serviceName?': type('string').describe('ID of Cloud Run Service this revision belongs to.'),
  'serviceUri?': type('string').describe('URI of Cloud Run service this revision belongs to.'),
  'uri?': type('string').describe('URI of a Cloud Run revision.'),
}).describe('For display only. Metadata associated with a Cloud Run revision.')

export type CloudRunRevisionInfo = typeof CloudRunRevisionInfoSchema.infer

export const CloudSQLInstanceInfoSchema = type({
  'displayName?': type('string').describe('Name of a Cloud SQL instance.'),
  'externalIp?': type('string').describe('External IP address of a Cloud SQL instance.'),
  'internalIp?': type('string').describe('Internal IP address of a Cloud SQL instance.'),
  'networkUri?': type('string').describe(
    'URI of a Cloud SQL instance network or empty string if the instance does not have one.',
  ),
  'region?': type('string').describe('Region in which the Cloud SQL instance is running.'),
  'uri?': type('string').describe('URI of a Cloud SQL instance.'),
}).describe('For display only. Metadata associated with a Cloud SQL instance.')

export type CloudSQLInstanceInfo = typeof CloudSQLInstanceInfoSchema.infer

export const EndpointSchema = type({
  'appEngineVersion?': AppEngineVersionEndpointSchema.describe(
    'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions).',
  ),
  'cloudFunction?': CloudFunctionEndpointSchema.describe(
    'A [Cloud Function](https://cloud.google.com/functions).',
  ),
  'cloudRunRevision?': CloudRunRevisionEndpointSchema.describe(
    'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get)',
  ),
  'cloudSqlInstance?': type('string').describe(
    'A [Cloud SQL](https://cloud.google.com/sql) instance URI.',
  ),
  'forwardingRule?': type('string').describe(
    'Forwarding rule URI. Forwarding rules are frontends for load balancers, PSC endpoints and Protocol Forwarding. Format: projects/{project}/global/forwardingRules/{id} or projects/{project}/regions/{region}/forwardingRules/{id}',
  ),
  'forwardingRuleTarget?': type(
    "'FORWARDING_RULE_TARGET_UNSPECIFIED' | 'INSTANCE' | 'LOAD_BALANCER' | 'VPN_GATEWAY' | 'PSC'",
  ).describe('Output only. Specifies the type of the target of the forwarding rule.'),
  'gkeMasterCluster?': type('string').describe(
    'A cluster URI for [Google Kubernetes Engine master](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture).',
  ),
  'instance?': type('string').describe('A Compute Engine instance URI.'),
  'ipAddress?': type('string').describe(
    "The IP address of the endpoint, which can be an external or internal IP. An IPv6 address is only allowed when the test's destination is a [global load balancer VIP](https://cloud.google.com/load-balancing/docs/load-balancing-overview).",
  ),
  'loadBalancerId?': type('string').describe(
    'Output only. ID of the load balancer the forwarding rule points to. Empty for forwarding rules not related to load balancers.',
  ),
  'loadBalancerType?': type(
    "'LOAD_BALANCER_TYPE_UNSPECIFIED' | 'HTTPS_ADVANCED_LOAD_BALANCER' | 'HTTPS_LOAD_BALANCER' | 'REGIONAL_HTTPS_LOAD_BALANCER' | 'INTERNAL_HTTPS_LOAD_BALANCER' | 'SSL_PROXY_LOAD_BALANCER' | 'TCP_PROXY_LOAD_BALANCER' | 'INTERNAL_TCP_PROXY_LOAD_BALANCER' | 'NETWORK_LOAD_BALANCER' | 'LEGACY_NETWORK_LOAD_BALANCER' | 'TCP_UDP_INTERNAL_LOAD_BALANCER'",
  ).describe('Output only. Type of the load balancer the forwarding rule points to.'),
  'network?': type('string').describe('A Compute Engine network URI.'),
  'networkType?': type("'NETWORK_TYPE_UNSPECIFIED' | 'GCP_NETWORK' | 'NON_GCP_NETWORK'").describe(
    'Type of the network where the endpoint is located. Applicable only to source endpoint, as destination network type can be inferred from the source.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The IP protocol port of the endpoint. Only applicable when protocol is TCP or UDP.',
  ),
  'projectId?': type('string').describe(
    'Project ID where the endpoint is located. The Project ID can be derived from the URI if you provide a VM instance or network URI. The following are two cases where you must provide the project ID: 1. Only the IP address is specified, and the IP address is within a GCP project. 2. When you are using Shared VPC and the IP address that you provide is from the service project. In this case, the network that the IP address resides in is defined in the host project.',
  ),
}).describe('Source or destination of the Connectivity Test.')

export type Endpoint = typeof EndpointSchema.infer

export const EdgeLocationSchema = type({
  'metropolitanArea?': type('string').describe('Name of the metropolitan area.'),
}).describe(
  'Representation of a network edge location as per https://cloud.google.com/vpc/docs/edge-locations.',
)

export type EdgeLocation = typeof EdgeLocationSchema.infer

export const EndpointInfoSchema = type({
  'destinationIp?': type('string').describe('Destination IP address.'),
  'destinationNetworkUri?': type('string').describe(
    'URI of the network where this packet is sent to.',
  ),
  'destinationPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Destination port. Only valid when protocol is TCP or UDP.',
  ),
  'protocol?': type('string').describe(
    'IP protocol in string format, for example: "TCP", "UDP", "ICMP".',
  ),
  'sourceAgentUri?': type('string').describe(
    'URI of the source telemetry agent this packet originates from.',
  ),
  'sourceIp?': type('string').describe('Source IP address.'),
  'sourceNetworkUri?': type('string').describe(
    'URI of the network where this packet originates from.',
  ),
  'sourcePort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Source port. Only valid when protocol is TCP or UDP.',
  ),
}).describe(
  'For display only. The specification of the endpoints for the test. EndpointInfo is derived from source and destination Endpoint and validated by the backend data plane model.',
)

export type EndpointInfo = typeof EndpointInfoSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const LatencyPercentileSchema = type({
  'latencyMicros?': type('string').describe(
    'percent-th percentile of latency observed, in microseconds. Fraction of percent/100 of samples have latency lower or equal to the value of this field.',
  ),
  'percent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Percentage of samples this data point applies to.',
  ),
}).describe('Latency percentile rank and value.')

export type LatencyPercentile = typeof LatencyPercentileSchema.infer

export const LatencyDistributionSchema = type({
  'latencyPercentiles?': type(LatencyPercentileSchema)
    .array()
    .describe('Representative latency percentiles.'),
}).describe('Describes measured latency distribution.')

export type LatencyDistribution = typeof LatencyDistributionSchema.infer

export const ProbingDetailsSchema = type({
  'abortCause?': type(
    "'PROBING_ABORT_CAUSE_UNSPECIFIED' | 'PERMISSION_DENIED' | 'NO_SOURCE_LOCATION'",
  ).describe('The reason probing was aborted.'),
  'destinationEgressLocation?': EdgeLocationSchema.describe(
    'The EdgeLocation from which a packet destined for/originating from the internet will egress/ingress the Google network. This will only be populated for a connectivity test which has an internet destination/source address. The absence of this field *must not* be used as an indication that the destination/source is part of the Google network.',
  ),
  'endpointInfo?': EndpointInfoSchema.describe(
    'The source and destination endpoints derived from the test input and used for active probing.',
  ),
  'error?': StatusSchema.describe(
    'Details about an internal failure or the cancellation of active probing.',
  ),
  'probingLatency?': LatencyDistributionSchema.describe(
    'Latency as measured by active probing in one direction: from the source to the destination endpoint.',
  ),
  'result?': type(
    "'PROBING_RESULT_UNSPECIFIED' | 'REACHABLE' | 'UNREACHABLE' | 'REACHABILITY_INCONSISTENT' | 'UNDETERMINED'",
  ).describe('The overall result of active probing.'),
  'sentProbeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of probes sent.',
  ),
  'successfulProbeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of probes that reached the destination.'),
  'verifyTime?': type('string').describe(
    'The time that reachability was assessed through active probing.',
  ),
}).describe('Results of active probing from the last run of the test.')

export type ProbingDetails = typeof ProbingDetailsSchema.infer

export const DeliverInfoSchema = type({
  'resourceUri?': type('string').describe('URI of the resource that the packet is delivered to.'),
  'target?': type(
    "'TARGET_UNSPECIFIED' | 'INSTANCE' | 'INTERNET' | 'GOOGLE_API' | 'GKE_MASTER' | 'CLOUD_SQL_INSTANCE' | 'PSC_PUBLISHED_SERVICE' | 'PSC_GOOGLE_API' | 'PSC_VPC_SC' | 'SERVERLESS_NEG'",
  ).describe('Target type where the packet is delivered to.'),
}).describe('Details of the final state "deliver" and associated resource.')

export type DeliverInfo = typeof DeliverInfoSchema.infer

export const DropInfoSchema = type({
  'cause?': type
    .enumerated(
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
    )
    .describe('Cause that the packet is dropped.'),
  'resourceUri?': type('string').describe('URI of the resource that caused the drop.'),
}).describe('Details of the final state "drop" and associated resource.')

export type DropInfo = typeof DropInfoSchema.infer

export const FirewallInfoSchema = type({
  'action?': type('string').describe('Possible values: ALLOW, DENY'),
  'direction?': type('string').describe('Possible values: INGRESS, EGRESS'),
  'displayName?': type('string').describe(
    'The display name of the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
  ),
  'firewallRuleType?': type(
    "'FIREWALL_RULE_TYPE_UNSPECIFIED' | 'HIERARCHICAL_FIREWALL_POLICY_RULE' | 'VPC_FIREWALL_RULE' | 'IMPLIED_VPC_FIREWALL_RULE' | 'SERVERLESS_VPC_ACCESS_MANAGED_FIREWALL_RULE' | 'NETWORK_FIREWALL_POLICY_RULE'",
  ).describe("The firewall rule's type."),
  'networkUri?': type('string').describe(
    'The URI of the VPC network that the firewall rule is associated with. This field is not applicable to hierarchical firewall policy rules.',
  ),
  'policy?': type('string').describe(
    'The hierarchical firewall policy that this rule is associated with. This field is not applicable to VPC firewall rules.',
  ),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The priority of the firewall rule.',
  ),
  'targetServiceAccounts?': type('string[]').describe(
    'The target service accounts specified by the firewall rule.',
  ),
  'targetTags?': type('string[]').describe(
    'The target tags defined by the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
  ),
  'uri?': type('string').describe(
    'The URI of the VPC firewall rule. This field is not applicable to implied firewall rules or hierarchical firewall policy rules.',
  ),
}).describe(
  'For display only. Metadata associated with a VPC firewall rule, an implied VPC firewall rule, or a hierarchical firewall policy rule.',
)

export type FirewallInfo = typeof FirewallInfoSchema.infer

export const ForwardInfoSchema = type({
  'resourceUri?': type('string').describe('URI of the resource that the packet is forwarded to.'),
  'target?': type(
    "'TARGET_UNSPECIFIED' | 'PEERING_VPC' | 'VPN_GATEWAY' | 'INTERCONNECT' | 'GKE_MASTER' | 'IMPORTED_CUSTOM_ROUTE_NEXT_HOP' | 'CLOUD_SQL_INSTANCE' | 'ANOTHER_PROJECT'",
  ).describe('Target type where this packet is forwarded to.'),
}).describe('Details of the final state "forward" and associated resource.')

export type ForwardInfo = typeof ForwardInfoSchema.infer

export const ForwardingRuleInfoSchema = type({
  'displayName?': type('string').describe('Name of a Compute Engine forwarding rule.'),
  'matchedPortRange?': type('string').describe(
    'Port range defined in the forwarding rule that matches the test.',
  ),
  'matchedProtocol?': type('string').describe(
    'Protocol defined in the forwarding rule that matches the test.',
  ),
  'networkUri?': type('string').describe('Network URI. Only valid for Internal Load Balancer.'),
  'target?': type('string').describe('Target type of the forwarding rule.'),
  'uri?': type('string').describe('URI of a Compute Engine forwarding rule.'),
  'vip?': type('string').describe('VIP of the forwarding rule.'),
}).describe('For display only. Metadata associated with a Compute Engine forwarding rule.')

export type ForwardingRuleInfo = typeof ForwardingRuleInfoSchema.infer

export const GKEMasterInfoSchema = type({
  'clusterNetworkUri?': type('string').describe('URI of a GKE cluster network.'),
  'clusterUri?': type('string').describe('URI of a GKE cluster.'),
  'externalIp?': type('string').describe('External IP address of a GKE cluster master.'),
  'internalIp?': type('string').describe('Internal IP address of a GKE cluster master.'),
}).describe(
  'For display only. Metadata associated with a Google Kubernetes Engine (GKE) cluster master.',
)

export type GKEMasterInfo = typeof GKEMasterInfoSchema.infer

export const InstanceInfoSchema = type({
  'displayName?': type('string').describe('Name of a Compute Engine instance.'),
  'externalIp?': type('string').describe('External IP address of the network interface.'),
  'interface?': type('string').describe(
    'Name of the network interface of a Compute Engine instance.',
  ),
  'internalIp?': type('string').describe('Internal IP address of the network interface.'),
  'networkTags?': type('string[]').describe('Network tags configured on the instance.'),
  'networkUri?': type('string').describe('URI of a Compute Engine network.'),
  'serviceAccount?': type('string').describe('Service account authorized for the instance.'),
  'uri?': type('string').describe('URI of a Compute Engine instance.'),
}).describe('For display only. Metadata associated with a Compute Engine instance.')

export type InstanceInfo = typeof InstanceInfoSchema.infer

export const LoadBalancerBackendSchema = type({
  'displayName?': type('string').describe('Name of a Compute Engine instance or network endpoint.'),
  'healthCheckAllowingFirewallRules?': type('string[]').describe(
    'A list of firewall rule URIs allowing probes from health check IP ranges.',
  ),
  'healthCheckBlockingFirewallRules?': type('string[]').describe(
    'A list of firewall rule URIs blocking probes from health check IP ranges.',
  ),
  'healthCheckFirewallState?': type(
    "'HEALTH_CHECK_FIREWALL_STATE_UNSPECIFIED' | 'CONFIGURED' | 'MISCONFIGURED'",
  ).describe('State of the health check firewall configuration.'),
  'uri?': type('string').describe('URI of a Compute Engine instance or network endpoint.'),
}).describe('For display only. Metadata associated with a specific load balancer backend.')

export type LoadBalancerBackend = typeof LoadBalancerBackendSchema.infer

export const LoadBalancerInfoSchema = type({
  'backendType?': type(
    "'BACKEND_TYPE_UNSPECIFIED' | 'BACKEND_SERVICE' | 'TARGET_POOL' | 'TARGET_INSTANCE'",
  ).describe("Type of load balancer's backend configuration."),
  'backendUri?': type('string').describe('Backend configuration URI.'),
  'backends?': type(LoadBalancerBackendSchema)
    .array()
    .describe('Information for the loadbalancer backends.'),
  'healthCheckUri?': type('string').describe('URI of the health check for the load balancer.'),
  'loadBalancerType?': type(
    "'LOAD_BALANCER_TYPE_UNSPECIFIED' | 'INTERNAL_TCP_UDP' | 'NETWORK_TCP_UDP' | 'HTTP_PROXY' | 'TCP_PROXY' | 'SSL_PROXY'",
  ).describe('Type of the load balancer.'),
}).describe('For display only. Metadata associated with a load balancer.')

export type LoadBalancerInfo = typeof LoadBalancerInfoSchema.infer

export const NetworkInfoSchema = type({
  'displayName?': type('string').describe('Name of a Compute Engine network.'),
  'matchedIpRange?': type('string').describe('The IP range that matches the test.'),
  'uri?': type('string').describe('URI of a Compute Engine network.'),
}).describe('For display only. Metadata associated with a Compute Engine network.')

export type NetworkInfo = typeof NetworkInfoSchema.infer

export const RouteInfoSchema = type({
  'destIpRange?': type('string').describe('Destination IP range of the route.'),
  'destPortRanges?': type('string[]').describe(
    'Destination port ranges of the route. Policy based routes only.',
  ),
  'displayName?': type('string').describe('Name of a Compute Engine route.'),
  'instanceTags?': type('string[]').describe('Instance tags of the route.'),
  'networkUri?': type('string').describe('URI of a Compute Engine network.'),
  'nextHop?': type('string').describe('Next hop of the route.'),
  'nextHopType?': type(
    "'NEXT_HOP_TYPE_UNSPECIFIED' | 'NEXT_HOP_IP' | 'NEXT_HOP_INSTANCE' | 'NEXT_HOP_NETWORK' | 'NEXT_HOP_PEERING' | 'NEXT_HOP_INTERCONNECT' | 'NEXT_HOP_VPN_TUNNEL' | 'NEXT_HOP_VPN_GATEWAY' | 'NEXT_HOP_INTERNET_GATEWAY' | 'NEXT_HOP_BLACKHOLE' | 'NEXT_HOP_ILB' | 'NEXT_HOP_ROUTER_APPLIANCE'",
  ).describe('Type of next hop.'),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Priority of the route.',
  ),
  'protocols?': type('string[]').describe('Protocols of the route. Policy based routes only.'),
  'routeType?': type(
    "'ROUTE_TYPE_UNSPECIFIED' | 'SUBNET' | 'STATIC' | 'DYNAMIC' | 'PEERING_SUBNET' | 'PEERING_STATIC' | 'PEERING_DYNAMIC' | 'POLICY_BASED'",
  ).describe('Type of route.'),
  'srcIpRange?': type('string').describe(
    'Source IP address range of the route. Policy based routes only.',
  ),
  'srcPortRanges?': type('string[]').describe(
    'Source port ranges of the route. Policy based routes only.',
  ),
  'uri?': type('string').describe(
    'URI of a Compute Engine route. Dynamic route from cloud router does not have a URI. Advertised route from Google Cloud VPC to on-premises network also does not have a URI.',
  ),
}).describe('For display only. Metadata associated with a Compute Engine route.')

export type RouteInfo = typeof RouteInfoSchema.infer

export const VpcConnectorInfoSchema = type({
  'displayName?': type('string').describe('Name of a VPC connector.'),
  'location?': type('string').describe('Location in which the VPC connector is deployed.'),
  'uri?': type('string').describe('URI of a VPC connector.'),
}).describe('For display only. Metadata associated with a VPC connector.')

export type VpcConnectorInfo = typeof VpcConnectorInfoSchema.infer

export const VpnGatewayInfoSchema = type({
  'displayName?': type('string').describe('Name of a VPN gateway.'),
  'ipAddress?': type('string').describe('IP address of the VPN gateway.'),
  'networkUri?': type('string').describe(
    'URI of a Compute Engine network where the VPN gateway is configured.',
  ),
  'region?': type('string').describe(
    'Name of a Google Cloud region where this VPN gateway is configured.',
  ),
  'uri?': type('string').describe('URI of a VPN gateway.'),
  'vpnTunnelUri?': type('string').describe(
    'A VPN tunnel that is associated with this VPN gateway. There may be multiple VPN tunnels configured on a VPN gateway, and only the one relevant to the test is displayed.',
  ),
}).describe('For display only. Metadata associated with a Compute Engine VPN gateway.')

export type VpnGatewayInfo = typeof VpnGatewayInfoSchema.infer

export const VpnTunnelInfoSchema = type({
  'displayName?': type('string').describe('Name of a VPN tunnel.'),
  'networkUri?': type('string').describe(
    'URI of a Compute Engine network where the VPN tunnel is configured.',
  ),
  'region?': type('string').describe(
    'Name of a Google Cloud region where this VPN tunnel is configured.',
  ),
  'remoteGateway?': type('string').describe('URI of a VPN gateway at remote end of the tunnel.'),
  'remoteGatewayIp?': type('string').describe("Remote VPN gateway's IP address."),
  'routingType?': type(
    "'ROUTING_TYPE_UNSPECIFIED' | 'ROUTE_BASED' | 'POLICY_BASED' | 'DYNAMIC'",
  ).describe('Type of the routing policy.'),
  'sourceGateway?': type('string').describe('URI of the VPN gateway at local end of the tunnel.'),
  'sourceGatewayIp?': type('string').describe("Local VPN gateway's IP address."),
  'uri?': type('string').describe('URI of a VPN tunnel.'),
}).describe('For display only. Metadata associated with a Compute Engine VPN tunnel.')

export type VpnTunnelInfo = typeof VpnTunnelInfoSchema.infer

export const StepSchema = type({
  'abort?': AbortInfoSchema.describe('Display information of the final state "abort" and reason.'),
  'appEngineVersion?': AppEngineVersionInfoSchema.describe(
    'Display information of an App Engine service version.',
  ),
  'causesDrop?': type('boolean').describe('This is a step that leads to the final state Drop.'),
  'cloudFunction?': CloudFunctionInfoSchema.describe('Display information of a Cloud Function.'),
  'cloudRunRevision?': CloudRunRevisionInfoSchema.describe(
    'Display information of a Cloud Run revision.',
  ),
  'cloudSqlInstance?': CloudSQLInstanceInfoSchema.describe(
    'Display information of a Cloud SQL instance.',
  ),
  'deliver?': DeliverInfoSchema.describe(
    'Display information of the final state "deliver" and reason.',
  ),
  'description?': type('string').describe(
    'A description of the step. Usually this is a summary of the state.',
  ),
  'drop?': DropInfoSchema.describe('Display information of the final state "drop" and reason.'),
  'endpoint?': EndpointInfoSchema.describe(
    'Display information of the source and destination under analysis. The endpoint information in an intermediate state may differ with the initial input, as it might be modified by state like NAT, or Connection Proxy.',
  ),
  'firewall?': FirewallInfoSchema.describe(
    'Display information of a Compute Engine firewall rule.',
  ),
  'forward?': ForwardInfoSchema.describe(
    'Display information of the final state "forward" and reason.',
  ),
  'forwardingRule?': ForwardingRuleInfoSchema.describe(
    'Display information of a Compute Engine forwarding rule.',
  ),
  'gkeMaster?': GKEMasterInfoSchema.describe(
    'Display information of a Google Kubernetes Engine cluster master.',
  ),
  'instance?': InstanceInfoSchema.describe('Display information of a Compute Engine instance.'),
  'loadBalancer?': LoadBalancerInfoSchema.describe('Display information of the load balancers.'),
  'network?': NetworkInfoSchema.describe('Display information of a Google Cloud network.'),
  'projectId?': type('string').describe(
    'Project ID that contains the configuration this step is validating.',
  ),
  'route?': RouteInfoSchema.describe('Display information of a Compute Engine route.'),
  'state?': type
    .enumerated(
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
    )
    .describe('Each step is in one of the pre-defined states.'),
  'vpcConnector?': VpcConnectorInfoSchema.describe('Display information of a VPC connector.'),
  'vpnGateway?': VpnGatewayInfoSchema.describe(
    'Display information of a Compute Engine VPN gateway.',
  ),
  'vpnTunnel?': VpnTunnelInfoSchema.describe('Display information of a Compute Engine VPN tunnel.'),
}).describe(
  'A simulated forwarding path is composed of multiple steps. Each step has a well-defined state and an associated configuration.',
)

export type Step = typeof StepSchema.infer

export const TraceSchema = type({
  'endpointInfo?': EndpointInfoSchema.describe(
    'Derived from the source and destination endpoints definition specified by user request, and validated by the data plane model. If there are multiple traces starting from different source locations, then the endpoint_info may be different between traces.',
  ),
  'steps?': type(StepSchema)
    .array()
    .describe(
      'A trace of a test contains multiple steps from the initial state to the final state (delivered, dropped, forwarded, or aborted). The steps are ordered by the processing sequence within the simulated network state machine. It is critical to preserve the order of the steps and avoid reordering or sorting them.',
    ),
}).describe(
  'Trace represents one simulated packet forwarding path. * Each trace contains multiple ordered steps. * Each step is in a particular state with associated configuration. * State is categorized as final or non-final states. * Each final state has a reason associated. * Each trace must end with a final state (the last step). ``` |---------------------Trace----------------------| Step1(State) Step2(State) --- StepN(State(final)) ```',
)

export type Trace = typeof TraceSchema.infer

export const ReachabilityDetailsSchema = type({
  'error?': StatusSchema.describe(
    'The details of a failure or a cancellation of reachability analysis.',
  ),
  'result?': type(
    "'RESULT_UNSPECIFIED' | 'REACHABLE' | 'UNREACHABLE' | 'AMBIGUOUS' | 'UNDETERMINED'",
  ).describe("The overall result of the test's configuration analysis."),
  'traces?': type(TraceSchema)
    .array()
    .describe(
      'Result may contain a list of traces if a test has multiple possible paths in the network, such as when destination endpoint is a load balancer with multiple backends.',
    ),
  'verifyTime?': type('string').describe('The time of the configuration analysis.'),
}).describe('Results of the configuration analysis from the last run of the test.')

export type ReachabilityDetails = typeof ReachabilityDetailsSchema.infer

export const ConnectivityTestSchema = type({
  'createTime?': type('string').describe('Output only. The time the test was created.'),
  'description?': type('string').describe(
    'The user-supplied description of the Connectivity Test. Maximum of 512 characters.',
  ),
  'destination?': EndpointSchema.describe(
    "Required. Destination specification of the Connectivity Test. You can use a combination of destination IP address, Compute Engine VM instance, or VPC network to uniquely identify the destination location. Even if the destination IP address is not unique, the source IP location is unique. Usually, the analysis can infer the destination endpoint from route information. If the destination you specify is a VM instance and the instance has multiple network interfaces, then you must also specify either a destination IP address or VPC network to identify the destination interface. A reachability analysis proceeds even if the destination location is ambiguous. However, the result can include endpoints that you don't intend to test.",
  ),
  'displayName?': type('string').describe('Output only. The display name of a Connectivity Test.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Resource labels to represent user-provided metadata.',
  ),
  'name?': type('string').describe(
    'Required. Unique name of the resource using the form: `projects/{project_id}/locations/global/connectivityTests/{test}`',
  ),
  'probingDetails?': ProbingDetailsSchema.describe(
    'Output only. The probing details of this test from the latest run, present for applicable tests only. The details are updated when creating a new test, updating an existing test, or triggering a one-time rerun of an existing test.',
  ),
  'protocol?': type('string').describe(
    'IP Protocol of the test. When not provided, "TCP" is assumed.',
  ),
  'reachabilityDetails?': ReachabilityDetailsSchema.describe(
    'Output only. The reachability details of this test from the latest run. The details are updated when creating a new test, updating an existing test, or triggering a one-time rerun of an existing test.',
  ),
  'relatedProjects?': type('string[]').describe(
    'Other projects that may be relevant for reachability analysis. This is applicable to scenarios where a test can cross project boundaries.',
  ),
  'source?': EndpointSchema.describe(
    "Required. Source specification of the Connectivity Test. You can use a combination of source IP address, virtual machine (VM) instance, or Compute Engine network to uniquely identify the source location. Examples: If the source IP address is an internal IP address within a Google Cloud Virtual Private Cloud (VPC) network, then you must also specify the VPC network. Otherwise, specify the VM instance, which already contains its internal IP address and VPC network information. If the source of the test is within an on-premises network, then you must provide the destination VPC network. If the source endpoint is a Compute Engine VM instance with multiple network interfaces, the instance itself is not sufficient to identify the endpoint. So, you must also specify the source IP address or VPC network. A reachability analysis proceeds even if the source location is ambiguous. However, the test result may include endpoints that you don't intend to test.",
  ),
  'updateTime?': type('string').describe(
    "Output only. The time the test's configuration was updated.",
  ),
}).describe('A Connectivity Test for a network reachability analysis.')

export type ConnectivityTest = typeof ConnectivityTestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ListConnectivityTestsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Page token to fetch the next set of Connectivity Tests.',
  ),
  'resources?': type(ConnectivityTestSchema).array().describe('List of Connectivity Tests.'),
  'unreachable?': type('string[]').describe(
    'Locations that could not be reached (when querying all locations with `-`).',
  ),
}).describe('Response for the `ListConnectivityTests` method.')

export type ListConnectivityTestsResponse = typeof ListConnectivityTestsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('API version.'),
  'cancelRequested?': type('boolean').describe(
    'Specifies if cancellation was requested for the operation.',
  ),
  'createTime?': type('string').describe('The time the operation was created.'),
  'endTime?': type('string').describe('The time the operation finished running.'),
  'statusDetail?': type('string').describe('Human-readable status of the operation, if any.'),
  'target?': type('string').describe(
    'Target of the operation - for example projects/project-1/locations/global/connectivityTests/test-1',
  ),
  'verb?': type('string').describe('Name of the verb executed by the operation.'),
}).describe('Metadata describing an Operation')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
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
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const RerunConnectivityTestRequestSchema = type({}).describe(
  'Request for the `RerunConnectivityTest` method.',
)

export type RerunConnectivityTestRequest = typeof RerunConnectivityTestRequestSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConnectivityTestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1NameRerunHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': RerunConnectivityTestRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ParentConnectivityTestsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConnectivityTestsResponseSchema['~standard'] },
})

export const postV1beta1ParentConnectivityTestsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'testId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConnectivityTestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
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
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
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
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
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
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
