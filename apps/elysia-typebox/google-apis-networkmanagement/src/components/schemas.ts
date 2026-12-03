import { t } from 'elysia'

export const AbortInfoSchema = t.Object(
  {
    cause: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Causes that the analysis is aborted.', default: undefined },
      ),
    ),
    projectsMissingPermission: t.Optional(
      t.Array(t.String(), {
        description:
          'List of project IDs that the user has specified in the request but does not have permission to access network configs. Analysis is aborted in this case with the PERMISSION_DENIED cause.',
      }),
    ),
    resourceUri: t.Optional(
      t.String({ description: 'URI of the resource that caused the abort.' }),
    ),
  },
  { description: 'Details of the final state "abort" and associated resource.' },
)

export const AppEngineVersionEndpointSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions) name.',
      }),
    ),
  },
  { description: 'Wrapper for app engine service version attributes.' },
)

export const AppEngineVersionInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of an App Engine version.' })),
    environment: t.Optional(
      t.String({ description: 'App Engine execution environment for a version.' }),
    ),
    runtime: t.Optional(t.String({ description: 'Runtime of the App Engine version.' })),
    uri: t.Optional(t.String({ description: 'URI of an App Engine version.' })),
  },
  { description: 'For display only. Metadata associated with an App Engine version.' },
)

export const AuditLogConfigSchema = t.Object(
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

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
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

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const CloudFunctionEndpointSchema = t.Object(
  {
    uri: t.Optional(
      t.String({ description: 'A [Cloud Function](https://cloud.google.com/functions) name.' }),
    ),
  },
  { description: 'Wrapper for Cloud Function attributes.' },
)

export const CloudFunctionInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a Cloud Function.' })),
    location: t.Optional(
      t.String({ description: 'Location in which the Cloud Function is deployed.' }),
    ),
    uri: t.Optional(t.String({ description: 'URI of a Cloud Function.' })),
    versionId: t.Optional(
      t.String({ description: 'Latest successfully deployed version id of the Cloud Function.' }),
    ),
  },
  { description: 'For display only. Metadata associated with a Cloud Function.' },
)

export const CloudRunRevisionEndpointSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get) URI. The format is: projects/{project}/locations/{location}/revisions/{revision}',
      }),
    ),
  },
  { description: 'Wrapper for Cloud Run revision attributes.' },
)

export const CloudRunRevisionInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a Cloud Run revision.' })),
    location: t.Optional(t.String({ description: 'Location in which this revision is deployed.' })),
    serviceName: t.Optional(
      t.String({ description: 'ID of Cloud Run Service this revision belongs to.' }),
    ),
    serviceUri: t.Optional(
      t.String({ description: 'URI of Cloud Run service this revision belongs to.' }),
    ),
    uri: t.Optional(t.String({ description: 'URI of a Cloud Run revision.' })),
  },
  { description: 'For display only. Metadata associated with a Cloud Run revision.' },
)

export const CloudSQLInstanceInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a Cloud SQL instance.' })),
    externalIp: t.Optional(
      t.String({ description: 'External IP address of a Cloud SQL instance.' }),
    ),
    internalIp: t.Optional(
      t.String({ description: 'Internal IP address of a Cloud SQL instance.' }),
    ),
    networkUri: t.Optional(
      t.String({
        description:
          'URI of a Cloud SQL instance network or empty string if the instance does not have one.',
      }),
    ),
    region: t.Optional(
      t.String({ description: 'Region in which the Cloud SQL instance is running.' }),
    ),
    uri: t.Optional(t.String({ description: 'URI of a Cloud SQL instance.' })),
  },
  { description: 'For display only. Metadata associated with a Cloud SQL instance.' },
)

export const EndpointSchema = t.Object(
  {
    appEngineVersion: t.Optional(AppEngineVersionEndpointSchema),
    cloudFunction: t.Optional(CloudFunctionEndpointSchema),
    cloudRunRevision: t.Optional(CloudRunRevisionEndpointSchema),
    cloudSqlInstance: t.Optional(
      t.String({ description: 'A [Cloud SQL](https://cloud.google.com/sql) instance URI.' }),
    ),
    forwardingRule: t.Optional(
      t.String({
        description:
          'Forwarding rule URI. Forwarding rules are frontends for load balancers, PSC endpoints and Protocol Forwarding. Format: projects/{project}/global/forwardingRules/{id} or projects/{project}/regions/{region}/forwardingRules/{id}',
      }),
    ),
    forwardingRuleTarget: t.ReadonlyOptional(
      t.UnionEnum(
        ['FORWARDING_RULE_TARGET_UNSPECIFIED', 'INSTANCE', 'LOAD_BALANCER', 'VPN_GATEWAY', 'PSC'],
        {
          description: 'Output only. Specifies the type of the target of the forwarding rule.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    gkeMasterCluster: t.Optional(
      t.String({
        description:
          'A cluster URI for [Google Kubernetes Engine master](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture).',
      }),
    ),
    instance: t.Optional(t.String({ description: 'A Compute Engine instance URI.' })),
    ipAddress: t.Optional(
      t.String({
        description:
          "The IP address of the endpoint, which can be an external or internal IP. An IPv6 address is only allowed when the test's destination is a [global load balancer VIP](https://cloud.google.com/load-balancing/docs/load-balancing-overview).",
      }),
    ),
    loadBalancerId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the load balancer the forwarding rule points to. Empty for forwarding rules not related to load balancers.',
        readOnly: true,
      }),
    ),
    loadBalancerType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. Type of the load balancer the forwarding rule points to.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    network: t.Optional(t.String({ description: 'A Compute Engine network URI.' })),
    networkType: t.Optional(
      t.UnionEnum(['NETWORK_TYPE_UNSPECIFIED', 'GCP_NETWORK', 'NON_GCP_NETWORK'], {
        description:
          'Type of the network where the endpoint is located. Applicable only to source endpoint, as destination network type can be inferred from the source.',
        default: undefined,
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The IP protocol port of the endpoint. Only applicable when protocol is TCP or UDP.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Project ID where the endpoint is located. The Project ID can be derived from the URI if you provide a VM instance or network URI. The following are two cases where you must provide the project ID: 1. Only the IP address is specified, and the IP address is within a GCP project. 2. When you are using Shared VPC and the IP address that you provide is from the service project. In this case, the network that the IP address resides in is defined in the host project.',
      }),
    ),
  },
  { description: 'Source or destination of the Connectivity Test.' },
)

export const EdgeLocationSchema = t.Object(
  { metropolitanArea: t.Optional(t.String({ description: 'Name of the metropolitan area.' })) },
  {
    description:
      'Representation of a network edge location as per https://cloud.google.com/vpc/docs/edge-locations.',
  },
)

export const EndpointInfoSchema = t.Object(
  {
    destinationIp: t.Optional(t.String({ description: 'Destination IP address.' })),
    destinationNetworkUri: t.Optional(
      t.String({ description: 'URI of the network where this packet is sent to.' }),
    ),
    destinationPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Destination port. Only valid when protocol is TCP or UDP.',
      }),
    ),
    protocol: t.Optional(
      t.String({ description: 'IP protocol in string format, for example: "TCP", "UDP", "ICMP".' }),
    ),
    sourceAgentUri: t.Optional(
      t.String({ description: 'URI of the source telemetry agent this packet originates from.' }),
    ),
    sourceIp: t.Optional(t.String({ description: 'Source IP address.' })),
    sourceNetworkUri: t.Optional(
      t.String({ description: 'URI of the network where this packet originates from.' }),
    ),
    sourcePort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Source port. Only valid when protocol is TCP or UDP.',
      }),
    ),
  },
  {
    description:
      'For display only. The specification of the endpoints for the test. EndpointInfo is derived from source and destination Endpoint and validated by the backend data plane model.',
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const LatencyPercentileSchema = t.Object(
  {
    latencyMicros: t.Optional(
      t.String({
        description:
          'percent-th percentile of latency observed, in microseconds. Fraction of percent/100 of samples have latency lower or equal to the value of this field.',
      }),
    ),
    percent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Percentage of samples this data point applies to.',
      }),
    ),
  },
  { description: 'Latency percentile rank and value.' },
)

export const LatencyDistributionSchema = t.Object(
  {
    latencyPercentiles: t.Optional(
      t.Array(LatencyPercentileSchema, { description: 'Representative latency percentiles.' }),
    ),
  },
  { description: 'Describes measured latency distribution.' },
)

export const ProbingDetailsSchema = t.Object(
  {
    abortCause: t.Optional(
      t.UnionEnum(['PROBING_ABORT_CAUSE_UNSPECIFIED', 'PERMISSION_DENIED', 'NO_SOURCE_LOCATION'], {
        description: 'The reason probing was aborted.',
        default: undefined,
      }),
    ),
    destinationEgressLocation: t.Optional(EdgeLocationSchema),
    endpointInfo: t.Optional(EndpointInfoSchema),
    error: t.Optional(StatusSchema),
    probingLatency: t.Optional(LatencyDistributionSchema),
    result: t.Optional(
      t.UnionEnum(
        [
          'PROBING_RESULT_UNSPECIFIED',
          'REACHABLE',
          'UNREACHABLE',
          'REACHABILITY_INCONSISTENT',
          'UNDETERMINED',
        ],
        { description: 'The overall result of active probing.', default: undefined },
      ),
    ),
    sentProbeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of probes sent.',
      }),
    ),
    successfulProbeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of probes that reached the destination.',
      }),
    ),
    verifyTime: t.Optional(
      t.String({ description: 'The time that reachability was assessed through active probing.' }),
    ),
  },
  { description: 'Results of active probing from the last run of the test.' },
)

export const DeliverInfoSchema = t.Object(
  {
    resourceUri: t.Optional(
      t.String({ description: 'URI of the resource that the packet is delivered to.' }),
    ),
    target: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Target type where the packet is delivered to.', default: undefined },
      ),
    ),
  },
  { description: 'Details of the final state "deliver" and associated resource.' },
)

export const DropInfoSchema = t.Object(
  {
    cause: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Cause that the packet is dropped.', default: undefined },
      ),
    ),
    resourceUri: t.Optional(t.String({ description: 'URI of the resource that caused the drop.' })),
  },
  { description: 'Details of the final state "drop" and associated resource.' },
)

export const FirewallInfoSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'Possible values: ALLOW, DENY' })),
    direction: t.Optional(t.String({ description: 'Possible values: INGRESS, EGRESS' })),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
      }),
    ),
    firewallRuleType: t.Optional(
      t.UnionEnum(
        [
          'FIREWALL_RULE_TYPE_UNSPECIFIED',
          'HIERARCHICAL_FIREWALL_POLICY_RULE',
          'VPC_FIREWALL_RULE',
          'IMPLIED_VPC_FIREWALL_RULE',
          'SERVERLESS_VPC_ACCESS_MANAGED_FIREWALL_RULE',
          'NETWORK_FIREWALL_POLICY_RULE',
        ],
        { description: "The firewall rule's type.", default: undefined },
      ),
    ),
    networkUri: t.Optional(
      t.String({
        description:
          'The URI of the VPC network that the firewall rule is associated with. This field is not applicable to hierarchical firewall policy rules.',
      }),
    ),
    policy: t.Optional(
      t.String({
        description:
          'The hierarchical firewall policy that this rule is associated with. This field is not applicable to VPC firewall rules.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The priority of the firewall rule.',
      }),
    ),
    targetServiceAccounts: t.Optional(
      t.Array(t.String(), {
        description: 'The target service accounts specified by the firewall rule.',
      }),
    ),
    targetTags: t.Optional(
      t.Array(t.String(), {
        description:
          'The target tags defined by the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'The URI of the VPC firewall rule. This field is not applicable to implied firewall rules or hierarchical firewall policy rules.',
      }),
    ),
  },
  {
    description:
      'For display only. Metadata associated with a VPC firewall rule, an implied VPC firewall rule, or a hierarchical firewall policy rule.',
  },
)

export const ForwardInfoSchema = t.Object(
  {
    resourceUri: t.Optional(
      t.String({ description: 'URI of the resource that the packet is forwarded to.' }),
    ),
    target: t.Optional(
      t.UnionEnum(
        [
          'TARGET_UNSPECIFIED',
          'PEERING_VPC',
          'VPN_GATEWAY',
          'INTERCONNECT',
          'GKE_MASTER',
          'IMPORTED_CUSTOM_ROUTE_NEXT_HOP',
          'CLOUD_SQL_INSTANCE',
          'ANOTHER_PROJECT',
        ],
        { description: 'Target type where this packet is forwarded to.', default: undefined },
      ),
    ),
  },
  { description: 'Details of the final state "forward" and associated resource.' },
)

export const ForwardingRuleInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a Compute Engine forwarding rule.' })),
    matchedPortRange: t.Optional(
      t.String({ description: 'Port range defined in the forwarding rule that matches the test.' }),
    ),
    matchedProtocol: t.Optional(
      t.String({ description: 'Protocol defined in the forwarding rule that matches the test.' }),
    ),
    networkUri: t.Optional(
      t.String({ description: 'Network URI. Only valid for Internal Load Balancer.' }),
    ),
    target: t.Optional(t.String({ description: 'Target type of the forwarding rule.' })),
    uri: t.Optional(t.String({ description: 'URI of a Compute Engine forwarding rule.' })),
    vip: t.Optional(t.String({ description: 'VIP of the forwarding rule.' })),
  },
  { description: 'For display only. Metadata associated with a Compute Engine forwarding rule.' },
)

export const GKEMasterInfoSchema = t.Object(
  {
    clusterNetworkUri: t.Optional(t.String({ description: 'URI of a GKE cluster network.' })),
    clusterUri: t.Optional(t.String({ description: 'URI of a GKE cluster.' })),
    externalIp: t.Optional(
      t.String({ description: 'External IP address of a GKE cluster master.' }),
    ),
    internalIp: t.Optional(
      t.String({ description: 'Internal IP address of a GKE cluster master.' }),
    ),
  },
  {
    description:
      'For display only. Metadata associated with a Google Kubernetes Engine (GKE) cluster master.',
  },
)

export const InstanceInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a Compute Engine instance.' })),
    externalIp: t.Optional(
      t.String({ description: 'External IP address of the network interface.' }),
    ),
    interface: t.Optional(
      t.String({ description: 'Name of the network interface of a Compute Engine instance.' }),
    ),
    internalIp: t.Optional(
      t.String({ description: 'Internal IP address of the network interface.' }),
    ),
    networkTags: t.Optional(
      t.Array(t.String(), { description: 'Network tags configured on the instance.' }),
    ),
    networkUri: t.Optional(t.String({ description: 'URI of a Compute Engine network.' })),
    serviceAccount: t.Optional(
      t.String({ description: 'Service account authorized for the instance.' }),
    ),
    uri: t.Optional(t.String({ description: 'URI of a Compute Engine instance.' })),
  },
  { description: 'For display only. Metadata associated with a Compute Engine instance.' },
)

export const LoadBalancerBackendSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'Name of a Compute Engine instance or network endpoint.' }),
    ),
    healthCheckAllowingFirewallRules: t.Optional(
      t.Array(t.String(), {
        description: 'A list of firewall rule URIs allowing probes from health check IP ranges.',
      }),
    ),
    healthCheckBlockingFirewallRules: t.Optional(
      t.Array(t.String(), {
        description: 'A list of firewall rule URIs blocking probes from health check IP ranges.',
      }),
    ),
    healthCheckFirewallState: t.Optional(
      t.UnionEnum(['HEALTH_CHECK_FIREWALL_STATE_UNSPECIFIED', 'CONFIGURED', 'MISCONFIGURED'], {
        description: 'State of the health check firewall configuration.',
        default: undefined,
      }),
    ),
    uri: t.Optional(
      t.String({ description: 'URI of a Compute Engine instance or network endpoint.' }),
    ),
  },
  { description: 'For display only. Metadata associated with a specific load balancer backend.' },
)

export const LoadBalancerInfoSchema = t.Object(
  {
    backendType: t.Optional(
      t.UnionEnum(
        ['BACKEND_TYPE_UNSPECIFIED', 'BACKEND_SERVICE', 'TARGET_POOL', 'TARGET_INSTANCE'],
        { description: "Type of load balancer's backend configuration.", default: undefined },
      ),
    ),
    backendUri: t.Optional(t.String({ description: 'Backend configuration URI.' })),
    backends: t.Optional(
      t.Array(LoadBalancerBackendSchema, {
        description: 'Information for the loadbalancer backends.',
      }),
    ),
    healthCheckUri: t.Optional(
      t.String({ description: 'URI of the health check for the load balancer.' }),
    ),
    loadBalancerType: t.Optional(
      t.UnionEnum(
        [
          'LOAD_BALANCER_TYPE_UNSPECIFIED',
          'INTERNAL_TCP_UDP',
          'NETWORK_TCP_UDP',
          'HTTP_PROXY',
          'TCP_PROXY',
          'SSL_PROXY',
        ],
        { description: 'Type of the load balancer.', default: undefined },
      ),
    ),
  },
  { description: 'For display only. Metadata associated with a load balancer.' },
)

export const NetworkInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a Compute Engine network.' })),
    matchedIpRange: t.Optional(t.String({ description: 'The IP range that matches the test.' })),
    uri: t.Optional(t.String({ description: 'URI of a Compute Engine network.' })),
  },
  { description: 'For display only. Metadata associated with a Compute Engine network.' },
)

export const RouteInfoSchema = t.Object(
  {
    destIpRange: t.Optional(t.String({ description: 'Destination IP range of the route.' })),
    destPortRanges: t.Optional(
      t.Array(t.String(), {
        description: 'Destination port ranges of the route. Policy based routes only.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Name of a Compute Engine route.' })),
    instanceTags: t.Optional(t.Array(t.String(), { description: 'Instance tags of the route.' })),
    networkUri: t.Optional(t.String({ description: 'URI of a Compute Engine network.' })),
    nextHop: t.Optional(t.String({ description: 'Next hop of the route.' })),
    nextHopType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of next hop.', default: undefined },
      ),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Priority of the route.',
      }),
    ),
    protocols: t.Optional(
      t.Array(t.String(), { description: 'Protocols of the route. Policy based routes only.' }),
    ),
    routeType: t.Optional(
      t.UnionEnum(
        [
          'ROUTE_TYPE_UNSPECIFIED',
          'SUBNET',
          'STATIC',
          'DYNAMIC',
          'PEERING_SUBNET',
          'PEERING_STATIC',
          'PEERING_DYNAMIC',
          'POLICY_BASED',
        ],
        { description: 'Type of route.', default: undefined },
      ),
    ),
    srcIpRange: t.Optional(
      t.String({ description: 'Source IP address range of the route. Policy based routes only.' }),
    ),
    srcPortRanges: t.Optional(
      t.Array(t.String(), {
        description: 'Source port ranges of the route. Policy based routes only.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'URI of a Compute Engine route. Dynamic route from cloud router does not have a URI. Advertised route from Google Cloud VPC to on-premises network also does not have a URI.',
      }),
    ),
  },
  { description: 'For display only. Metadata associated with a Compute Engine route.' },
)

export const VpcConnectorInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a VPC connector.' })),
    location: t.Optional(
      t.String({ description: 'Location in which the VPC connector is deployed.' }),
    ),
    uri: t.Optional(t.String({ description: 'URI of a VPC connector.' })),
  },
  { description: 'For display only. Metadata associated with a VPC connector.' },
)

export const VpnGatewayInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a VPN gateway.' })),
    ipAddress: t.Optional(t.String({ description: 'IP address of the VPN gateway.' })),
    networkUri: t.Optional(
      t.String({
        description: 'URI of a Compute Engine network where the VPN gateway is configured.',
      }),
    ),
    region: t.Optional(
      t.String({
        description: 'Name of a Google Cloud region where this VPN gateway is configured.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'URI of a VPN gateway.' })),
    vpnTunnelUri: t.Optional(
      t.String({
        description:
          'A VPN tunnel that is associated with this VPN gateway. There may be multiple VPN tunnels configured on a VPN gateway, and only the one relevant to the test is displayed.',
      }),
    ),
  },
  { description: 'For display only. Metadata associated with a Compute Engine VPN gateway.' },
)

export const VpnTunnelInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Name of a VPN tunnel.' })),
    networkUri: t.Optional(
      t.String({
        description: 'URI of a Compute Engine network where the VPN tunnel is configured.',
      }),
    ),
    region: t.Optional(
      t.String({
        description: 'Name of a Google Cloud region where this VPN tunnel is configured.',
      }),
    ),
    remoteGateway: t.Optional(
      t.String({ description: 'URI of a VPN gateway at remote end of the tunnel.' }),
    ),
    remoteGatewayIp: t.Optional(t.String({ description: "Remote VPN gateway's IP address." })),
    routingType: t.Optional(
      t.UnionEnum(['ROUTING_TYPE_UNSPECIFIED', 'ROUTE_BASED', 'POLICY_BASED', 'DYNAMIC'], {
        description: 'Type of the routing policy.',
        default: undefined,
      }),
    ),
    sourceGateway: t.Optional(
      t.String({ description: 'URI of the VPN gateway at local end of the tunnel.' }),
    ),
    sourceGatewayIp: t.Optional(t.String({ description: "Local VPN gateway's IP address." })),
    uri: t.Optional(t.String({ description: 'URI of a VPN tunnel.' })),
  },
  { description: 'For display only. Metadata associated with a Compute Engine VPN tunnel.' },
)

export const StepSchema = t.Object(
  {
    abort: t.Optional(AbortInfoSchema),
    appEngineVersion: t.Optional(AppEngineVersionInfoSchema),
    causesDrop: t.Optional(
      t.Boolean({ description: 'This is a step that leads to the final state Drop.' }),
    ),
    cloudFunction: t.Optional(CloudFunctionInfoSchema),
    cloudRunRevision: t.Optional(CloudRunRevisionInfoSchema),
    cloudSqlInstance: t.Optional(CloudSQLInstanceInfoSchema),
    deliver: t.Optional(DeliverInfoSchema),
    description: t.Optional(
      t.String({
        description: 'A description of the step. Usually this is a summary of the state.',
      }),
    ),
    drop: t.Optional(DropInfoSchema),
    endpoint: t.Optional(EndpointInfoSchema),
    firewall: t.Optional(FirewallInfoSchema),
    forward: t.Optional(ForwardInfoSchema),
    forwardingRule: t.Optional(ForwardingRuleInfoSchema),
    gkeMaster: t.Optional(GKEMasterInfoSchema),
    instance: t.Optional(InstanceInfoSchema),
    loadBalancer: t.Optional(LoadBalancerInfoSchema),
    network: t.Optional(NetworkInfoSchema),
    projectId: t.Optional(
      t.String({
        description: 'Project ID that contains the configuration this step is validating.',
      }),
    ),
    route: t.Optional(RouteInfoSchema),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Each step is in one of the pre-defined states.', default: undefined },
      ),
    ),
    vpcConnector: t.Optional(VpcConnectorInfoSchema),
    vpnGateway: t.Optional(VpnGatewayInfoSchema),
    vpnTunnel: t.Optional(VpnTunnelInfoSchema),
  },
  {
    description:
      'A simulated forwarding path is composed of multiple steps. Each step has a well-defined state and an associated configuration.',
  },
)

export const TraceSchema = t.Object(
  {
    endpointInfo: t.Optional(EndpointInfoSchema),
    steps: t.Optional(
      t.Array(StepSchema, {
        description:
          'A trace of a test contains multiple steps from the initial state to the final state (delivered, dropped, forwarded, or aborted). The steps are ordered by the processing sequence within the simulated network state machine. It is critical to preserve the order of the steps and avoid reordering or sorting them.',
      }),
    ),
  },
  {
    description:
      'Trace represents one simulated packet forwarding path. * Each trace contains multiple ordered steps. * Each step is in a particular state with associated configuration. * State is categorized as final or non-final states. * Each final state has a reason associated. * Each trace must end with a final state (the last step). ``` |---------------------Trace----------------------| Step1(State) Step2(State) --- StepN(State(final)) ```',
  },
)

export const ReachabilityDetailsSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    result: t.Optional(
      t.UnionEnum(['RESULT_UNSPECIFIED', 'REACHABLE', 'UNREACHABLE', 'AMBIGUOUS', 'UNDETERMINED'], {
        description: "The overall result of the test's configuration analysis.",
        default: undefined,
      }),
    ),
    traces: t.Optional(
      t.Array(TraceSchema, {
        description:
          'Result may contain a list of traces if a test has multiple possible paths in the network, such as when destination endpoint is a load balancer with multiple backends.',
      }),
    ),
    verifyTime: t.Optional(t.String({ description: 'The time of the configuration analysis.' })),
  },
  { description: 'Results of the configuration analysis from the last run of the test.' },
)

export const ConnectivityTestSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the test was created.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The user-supplied description of the Connectivity Test. Maximum of 512 characters.',
      }),
    ),
    destination: t.Optional(EndpointSchema),
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of a Connectivity Test.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Resource labels to represent user-provided metadata.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Unique name of the resource using the form: `projects/{project_id}/locations/global/connectivityTests/{test}`',
      }),
    ),
    probingDetails: t.ReadonlyOptional(ProbingDetailsSchema),
    protocol: t.Optional(
      t.String({ description: 'IP Protocol of the test. When not provided, "TCP" is assumed.' }),
    ),
    reachabilityDetails: t.ReadonlyOptional(ReachabilityDetailsSchema),
    relatedProjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Other projects that may be relevant for reachability analysis. This is applicable to scenarios where a test can cross project boundaries.',
      }),
    ),
    source: t.Optional(EndpointSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: "Output only. The time the test's configuration was updated.",
        readOnly: true,
      }),
    ),
  },
  { description: 'A Connectivity Test for a network reachability analysis.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ListConnectivityTestsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Page token to fetch the next set of Connectivity Tests.' }),
    ),
    resources: t.Optional(
      t.Array(ConnectivityTestSchema, { description: 'List of Connectivity Tests.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), {
        description: 'Locations that could not be reached (when querying all locations with `-`).',
      }),
    ),
  },
  { description: 'Response for the `ListConnectivityTests` method.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'API version.' })),
    cancelRequested: t.Optional(
      t.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    createTime: t.Optional(t.String({ description: 'The time the operation was created.' })),
    endTime: t.Optional(t.String({ description: 'The time the operation finished running.' })),
    statusDetail: t.Optional(
      t.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: t.Optional(
      t.String({
        description:
          'Target of the operation - for example projects/project-1/locations/global/connectivityTests/test-1',
      }),
    ),
    verb: t.Optional(t.String({ description: 'Name of the verb executed by the operation.' })),
  },
  { description: 'Metadata describing an Operation' },
)

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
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
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const RerunConnectivityTestRequestSchema = t.Object(
  {},
  { description: 'Request for the `RerunConnectivityTest` method.' },
)

export const SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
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

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)
