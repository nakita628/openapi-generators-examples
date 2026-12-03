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

export const AbortInfoSchema = Type.Object(
  {
    cause: Type.Optional(
      Type.Union(
        [
          Type.Literal('CAUSE_UNSPECIFIED'),
          Type.Literal('UNKNOWN_NETWORK'),
          Type.Literal('UNKNOWN_IP'),
          Type.Literal('UNKNOWN_PROJECT'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('NO_SOURCE_LOCATION'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('NO_EXTERNAL_IP'),
          Type.Literal('UNINTENDED_DESTINATION'),
          Type.Literal('TRACE_TOO_LONG'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('SOURCE_ENDPOINT_NOT_FOUND'),
          Type.Literal('MISMATCHED_SOURCE_NETWORK'),
          Type.Literal('DESTINATION_ENDPOINT_NOT_FOUND'),
          Type.Literal('MISMATCHED_DESTINATION_NETWORK'),
          Type.Literal('UNSUPPORTED'),
          Type.Literal('MISMATCHED_IP_VERSION'),
          Type.Literal('GKE_KONNECTIVITY_PROXY_UNSUPPORTED'),
        ],
        { description: 'Causes that the analysis is aborted.' },
      ),
    ),
    projectsMissingPermission: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of project IDs that the user has specified in the request but does not have permission to access network configs. Analysis is aborted in this case with the PERMISSION_DENIED cause.',
      }),
    ),
    resourceUri: Type.Optional(
      Type.String({ description: 'URI of the resource that caused the abort.' }),
    ),
  },
  { ref: 'AbortInfo', description: 'Details of the final state "abort" and associated resource.' },
)

export type AbortInfo = Static<typeof AbortInfoSchema>

export const AppEngineVersionEndpointSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'An [App Engine](https://cloud.google.com/appengine) [service version](https://cloud.google.com/appengine/docs/admin-api/reference/rest/v1/apps.services.versions) name.',
      }),
    ),
  },
  {
    ref: 'AppEngineVersionEndpoint',
    description: 'Wrapper for app engine service version attributes.',
  },
)

export type AppEngineVersionEndpoint = Static<typeof AppEngineVersionEndpointSchema>

export const AppEngineVersionInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of an App Engine version.' })),
    environment: Type.Optional(
      Type.String({ description: 'App Engine execution environment for a version.' }),
    ),
    runtime: Type.Optional(Type.String({ description: 'Runtime of the App Engine version.' })),
    uri: Type.Optional(Type.String({ description: 'URI of an App Engine version.' })),
  },
  {
    ref: 'AppEngineVersionInfo',
    description: 'For display only. Metadata associated with an App Engine version.',
  },
)

export type AppEngineVersionInfo = Static<typeof AppEngineVersionInfoSchema>

export const AuditLogConfigSchema = Type.Object(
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
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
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
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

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

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CloudFunctionEndpointSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({ description: 'A [Cloud Function](https://cloud.google.com/functions) name.' }),
    ),
  },
  { ref: 'CloudFunctionEndpoint', description: 'Wrapper for Cloud Function attributes.' },
)

export type CloudFunctionEndpoint = Static<typeof CloudFunctionEndpointSchema>

export const CloudFunctionInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a Cloud Function.' })),
    location: Type.Optional(
      Type.String({ description: 'Location in which the Cloud Function is deployed.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI of a Cloud Function.' })),
    versionId: Type.Optional(
      Type.String({
        description: 'Latest successfully deployed version id of the Cloud Function.',
      }),
    ),
  },
  {
    ref: 'CloudFunctionInfo',
    description: 'For display only. Metadata associated with a Cloud Function.',
  },
)

export type CloudFunctionInfo = Static<typeof CloudFunctionInfoSchema>

export const CloudRunRevisionEndpointSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'A [Cloud Run](https://cloud.google.com/run) [revision](https://cloud.google.com/run/docs/reference/rest/v1/namespaces.revisions/get) URI. The format is: projects/{project}/locations/{location}/revisions/{revision}',
      }),
    ),
  },
  { ref: 'CloudRunRevisionEndpoint', description: 'Wrapper for Cloud Run revision attributes.' },
)

export type CloudRunRevisionEndpoint = Static<typeof CloudRunRevisionEndpointSchema>

export const CloudRunRevisionInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a Cloud Run revision.' })),
    location: Type.Optional(
      Type.String({ description: 'Location in which this revision is deployed.' }),
    ),
    serviceName: Type.Optional(
      Type.String({ description: 'ID of Cloud Run Service this revision belongs to.' }),
    ),
    serviceUri: Type.Optional(
      Type.String({ description: 'URI of Cloud Run service this revision belongs to.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI of a Cloud Run revision.' })),
  },
  {
    ref: 'CloudRunRevisionInfo',
    description: 'For display only. Metadata associated with a Cloud Run revision.',
  },
)

export type CloudRunRevisionInfo = Static<typeof CloudRunRevisionInfoSchema>

export const CloudSQLInstanceInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a Cloud SQL instance.' })),
    externalIp: Type.Optional(
      Type.String({ description: 'External IP address of a Cloud SQL instance.' }),
    ),
    internalIp: Type.Optional(
      Type.String({ description: 'Internal IP address of a Cloud SQL instance.' }),
    ),
    networkUri: Type.Optional(
      Type.String({
        description:
          'URI of a Cloud SQL instance network or empty string if the instance does not have one.',
      }),
    ),
    region: Type.Optional(
      Type.String({ description: 'Region in which the Cloud SQL instance is running.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI of a Cloud SQL instance.' })),
  },
  {
    ref: 'CloudSQLInstanceInfo',
    description: 'For display only. Metadata associated with a Cloud SQL instance.',
  },
)

export type CloudSQLInstanceInfo = Static<typeof CloudSQLInstanceInfoSchema>

export const EndpointSchema = Type.Object(
  {
    appEngineVersion: Type.Optional(AppEngineVersionEndpointSchema),
    cloudFunction: Type.Optional(CloudFunctionEndpointSchema),
    cloudRunRevision: Type.Optional(CloudRunRevisionEndpointSchema),
    cloudSqlInstance: Type.Optional(
      Type.String({ description: 'A [Cloud SQL](https://cloud.google.com/sql) instance URI.' }),
    ),
    forwardingRule: Type.Optional(
      Type.String({
        description:
          'Forwarding rule URI. Forwarding rules are frontends for load balancers, PSC endpoints and Protocol Forwarding. Format: projects/{project}/global/forwardingRules/{id} or projects/{project}/regions/{region}/forwardingRules/{id}',
      }),
    ),
    forwardingRuleTarget: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORWARDING_RULE_TARGET_UNSPECIFIED'),
          Type.Literal('INSTANCE'),
          Type.Literal('LOAD_BALANCER'),
          Type.Literal('VPN_GATEWAY'),
          Type.Literal('PSC'),
        ],
        {
          description: 'Output only. Specifies the type of the target of the forwarding rule.',
          readOnly: true,
        },
      ),
    ),
    gkeMasterCluster: Type.Optional(
      Type.String({
        description:
          'A cluster URI for [Google Kubernetes Engine master](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture).',
      }),
    ),
    instance: Type.Optional(Type.String({ description: 'A Compute Engine instance URI.' })),
    ipAddress: Type.Optional(
      Type.String({
        description:
          "The IP address of the endpoint, which can be an external or internal IP. An IPv6 address is only allowed when the test's destination is a [global load balancer VIP](https://cloud.google.com/load-balancing/docs/load-balancing-overview).",
      }),
    ),
    loadBalancerId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the load balancer the forwarding rule points to. Empty for forwarding rules not related to load balancers.',
        readOnly: true,
      }),
    ),
    loadBalancerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOAD_BALANCER_TYPE_UNSPECIFIED'),
          Type.Literal('HTTPS_ADVANCED_LOAD_BALANCER'),
          Type.Literal('HTTPS_LOAD_BALANCER'),
          Type.Literal('REGIONAL_HTTPS_LOAD_BALANCER'),
          Type.Literal('INTERNAL_HTTPS_LOAD_BALANCER'),
          Type.Literal('SSL_PROXY_LOAD_BALANCER'),
          Type.Literal('TCP_PROXY_LOAD_BALANCER'),
          Type.Literal('INTERNAL_TCP_PROXY_LOAD_BALANCER'),
          Type.Literal('NETWORK_LOAD_BALANCER'),
          Type.Literal('LEGACY_NETWORK_LOAD_BALANCER'),
          Type.Literal('TCP_UDP_INTERNAL_LOAD_BALANCER'),
        ],
        {
          description: 'Output only. Type of the load balancer the forwarding rule points to.',
          readOnly: true,
        },
      ),
    ),
    network: Type.Optional(Type.String({ description: 'A Compute Engine network URI.' })),
    networkType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NETWORK_TYPE_UNSPECIFIED'),
          Type.Literal('GCP_NETWORK'),
          Type.Literal('NON_GCP_NETWORK'),
        ],
        {
          description:
            'Type of the network where the endpoint is located. Applicable only to source endpoint, as destination network type can be inferred from the source.',
        },
      ),
    ),
    port: Type.Optional(
      Type.Integer({
        description:
          'The IP protocol port of the endpoint. Only applicable when protocol is TCP or UDP.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Project ID where the endpoint is located. The Project ID can be derived from the URI if you provide a VM instance or network URI. The following are two cases where you must provide the project ID: 1. Only the IP address is specified, and the IP address is within a GCP project. 2. When you are using Shared VPC and the IP address that you provide is from the service project. In this case, the network that the IP address resides in is defined in the host project.',
      }),
    ),
  },
  { ref: 'Endpoint', description: 'Source or destination of the Connectivity Test.' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EdgeLocationSchema = Type.Object(
  {
    metropolitanArea: Type.Optional(Type.String({ description: 'Name of the metropolitan area.' })),
  },
  {
    ref: 'EdgeLocation',
    description:
      'Representation of a network edge location as per https://cloud.google.com/vpc/docs/edge-locations.',
  },
)

export type EdgeLocation = Static<typeof EdgeLocationSchema>

export const EndpointInfoSchema = Type.Object(
  {
    destinationIp: Type.Optional(Type.String({ description: 'Destination IP address.' })),
    destinationNetworkUri: Type.Optional(
      Type.String({ description: 'URI of the network where this packet is sent to.' }),
    ),
    destinationPort: Type.Optional(
      Type.Integer({ description: 'Destination port. Only valid when protocol is TCP or UDP.' }),
    ),
    protocol: Type.Optional(
      Type.String({
        description: 'IP protocol in string format, for example: "TCP", "UDP", "ICMP".',
      }),
    ),
    sourceAgentUri: Type.Optional(
      Type.String({
        description: 'URI of the source telemetry agent this packet originates from.',
      }),
    ),
    sourceIp: Type.Optional(Type.String({ description: 'Source IP address.' })),
    sourceNetworkUri: Type.Optional(
      Type.String({ description: 'URI of the network where this packet originates from.' }),
    ),
    sourcePort: Type.Optional(
      Type.Integer({ description: 'Source port. Only valid when protocol is TCP or UDP.' }),
    ),
  },
  {
    ref: 'EndpointInfo',
    description:
      'For display only. The specification of the endpoints for the test. EndpointInfo is derived from source and destination Endpoint and validated by the backend data plane model.',
  },
)

export type EndpointInfo = Static<typeof EndpointInfoSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const LatencyPercentileSchema = Type.Object(
  {
    latencyMicros: Type.Optional(
      Type.String({
        description:
          'percent-th percentile of latency observed, in microseconds. Fraction of percent/100 of samples have latency lower or equal to the value of this field.',
      }),
    ),
    percent: Type.Optional(
      Type.Integer({ description: 'Percentage of samples this data point applies to.' }),
    ),
  },
  { ref: 'LatencyPercentile', description: 'Latency percentile rank and value.' },
)

export type LatencyPercentile = Static<typeof LatencyPercentileSchema>

export const LatencyDistributionSchema = Type.Object(
  {
    latencyPercentiles: Type.Optional(
      Type.Array(LatencyPercentileSchema, { description: 'Representative latency percentiles.' }),
    ),
  },
  { ref: 'LatencyDistribution', description: 'Describes measured latency distribution.' },
)

export type LatencyDistribution = Static<typeof LatencyDistributionSchema>

export const ProbingDetailsSchema = Type.Object(
  {
    abortCause: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROBING_ABORT_CAUSE_UNSPECIFIED'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('NO_SOURCE_LOCATION'),
        ],
        { description: 'The reason probing was aborted.' },
      ),
    ),
    destinationEgressLocation: Type.Optional(EdgeLocationSchema),
    endpointInfo: Type.Optional(EndpointInfoSchema),
    error: Type.Optional(StatusSchema),
    probingLatency: Type.Optional(LatencyDistributionSchema),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROBING_RESULT_UNSPECIFIED'),
          Type.Literal('REACHABLE'),
          Type.Literal('UNREACHABLE'),
          Type.Literal('REACHABILITY_INCONSISTENT'),
          Type.Literal('UNDETERMINED'),
        ],
        { description: 'The overall result of active probing.' },
      ),
    ),
    sentProbeCount: Type.Optional(Type.Integer({ description: 'Number of probes sent.' })),
    successfulProbeCount: Type.Optional(
      Type.Integer({ description: 'Number of probes that reached the destination.' }),
    ),
    verifyTime: Type.Optional(
      Type.String({
        description: 'The time that reachability was assessed through active probing.',
      }),
    ),
  },
  {
    ref: 'ProbingDetails',
    description: 'Results of active probing from the last run of the test.',
  },
)

export type ProbingDetails = Static<typeof ProbingDetailsSchema>

export const DeliverInfoSchema = Type.Object(
  {
    resourceUri: Type.Optional(
      Type.String({ description: 'URI of the resource that the packet is delivered to.' }),
    ),
    target: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGET_UNSPECIFIED'),
          Type.Literal('INSTANCE'),
          Type.Literal('INTERNET'),
          Type.Literal('GOOGLE_API'),
          Type.Literal('GKE_MASTER'),
          Type.Literal('CLOUD_SQL_INSTANCE'),
          Type.Literal('PSC_PUBLISHED_SERVICE'),
          Type.Literal('PSC_GOOGLE_API'),
          Type.Literal('PSC_VPC_SC'),
          Type.Literal('SERVERLESS_NEG'),
        ],
        { description: 'Target type where the packet is delivered to.' },
      ),
    ),
  },
  {
    ref: 'DeliverInfo',
    description: 'Details of the final state "deliver" and associated resource.',
  },
)

export type DeliverInfo = Static<typeof DeliverInfoSchema>

export const DropInfoSchema = Type.Object(
  {
    cause: Type.Optional(
      Type.Union(
        [
          Type.Literal('CAUSE_UNSPECIFIED'),
          Type.Literal('UNKNOWN_EXTERNAL_ADDRESS'),
          Type.Literal('FOREIGN_IP_DISALLOWED'),
          Type.Literal('FIREWALL_RULE'),
          Type.Literal('NO_ROUTE'),
          Type.Literal('ROUTE_BLACKHOLE'),
          Type.Literal('ROUTE_WRONG_NETWORK'),
          Type.Literal('PRIVATE_TRAFFIC_TO_INTERNET'),
          Type.Literal('PRIVATE_GOOGLE_ACCESS_DISALLOWED'),
          Type.Literal('NO_EXTERNAL_ADDRESS'),
          Type.Literal('UNKNOWN_INTERNAL_ADDRESS'),
          Type.Literal('FORWARDING_RULE_MISMATCH'),
          Type.Literal('FORWARDING_RULE_REGION_MISMATCH'),
          Type.Literal('FORWARDING_RULE_NO_INSTANCES'),
          Type.Literal('FIREWALL_BLOCKING_LOAD_BALANCER_BACKEND_HEALTH_CHECK'),
          Type.Literal('INSTANCE_NOT_RUNNING'),
          Type.Literal('GKE_CLUSTER_NOT_RUNNING'),
          Type.Literal('CLOUD_SQL_INSTANCE_NOT_RUNNING'),
          Type.Literal('TRAFFIC_TYPE_BLOCKED'),
          Type.Literal('GKE_MASTER_UNAUTHORIZED_ACCESS'),
          Type.Literal('CLOUD_SQL_INSTANCE_UNAUTHORIZED_ACCESS'),
          Type.Literal('DROPPED_INSIDE_GKE_SERVICE'),
          Type.Literal('DROPPED_INSIDE_CLOUD_SQL_SERVICE'),
          Type.Literal('GOOGLE_MANAGED_SERVICE_NO_PEERING'),
          Type.Literal('GKE_PSC_ENDPOINT_MISSING'),
          Type.Literal('CLOUD_SQL_INSTANCE_NO_IP_ADDRESS'),
          Type.Literal('GKE_CONTROL_PLANE_REGION_MISMATCH'),
          Type.Literal('PUBLIC_GKE_CONTROL_PLANE_TO_PRIVATE_DESTINATION'),
          Type.Literal('GKE_CONTROL_PLANE_NO_ROUTE'),
          Type.Literal('CLOUD_SQL_INSTANCE_NOT_CONFIGURED_FOR_EXTERNAL_TRAFFIC'),
          Type.Literal('PUBLIC_CLOUD_SQL_INSTANCE_TO_PRIVATE_DESTINATION'),
          Type.Literal('CLOUD_SQL_INSTANCE_NO_ROUTE'),
          Type.Literal('CLOUD_FUNCTION_NOT_ACTIVE'),
          Type.Literal('VPC_CONNECTOR_NOT_SET'),
          Type.Literal('VPC_CONNECTOR_NOT_RUNNING'),
          Type.Literal('PSC_CONNECTION_NOT_ACCEPTED'),
          Type.Literal('CLOUD_RUN_REVISION_NOT_READY'),
          Type.Literal('DROPPED_INSIDE_PSC_SERVICE_PRODUCER'),
        ],
        { description: 'Cause that the packet is dropped.' },
      ),
    ),
    resourceUri: Type.Optional(
      Type.String({ description: 'URI of the resource that caused the drop.' }),
    ),
  },
  { ref: 'DropInfo', description: 'Details of the final state "drop" and associated resource.' },
)

export type DropInfo = Static<typeof DropInfoSchema>

export const FirewallInfoSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'Possible values: ALLOW, DENY' })),
    direction: Type.Optional(Type.String({ description: 'Possible values: INGRESS, EGRESS' })),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
      }),
    ),
    firewallRuleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIREWALL_RULE_TYPE_UNSPECIFIED'),
          Type.Literal('HIERARCHICAL_FIREWALL_POLICY_RULE'),
          Type.Literal('VPC_FIREWALL_RULE'),
          Type.Literal('IMPLIED_VPC_FIREWALL_RULE'),
          Type.Literal('SERVERLESS_VPC_ACCESS_MANAGED_FIREWALL_RULE'),
          Type.Literal('NETWORK_FIREWALL_POLICY_RULE'),
        ],
        { description: "The firewall rule's type." },
      ),
    ),
    networkUri: Type.Optional(
      Type.String({
        description:
          'The URI of the VPC network that the firewall rule is associated with. This field is not applicable to hierarchical firewall policy rules.',
      }),
    ),
    policy: Type.Optional(
      Type.String({
        description:
          'The hierarchical firewall policy that this rule is associated with. This field is not applicable to VPC firewall rules.',
      }),
    ),
    priority: Type.Optional(Type.Integer({ description: 'The priority of the firewall rule.' })),
    targetServiceAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The target service accounts specified by the firewall rule.',
      }),
    ),
    targetTags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The target tags defined by the VPC firewall rule. This field is not applicable to hierarchical firewall policy rules.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'The URI of the VPC firewall rule. This field is not applicable to implied firewall rules or hierarchical firewall policy rules.',
      }),
    ),
  },
  {
    ref: 'FirewallInfo',
    description:
      'For display only. Metadata associated with a VPC firewall rule, an implied VPC firewall rule, or a hierarchical firewall policy rule.',
  },
)

export type FirewallInfo = Static<typeof FirewallInfoSchema>

export const ForwardInfoSchema = Type.Object(
  {
    resourceUri: Type.Optional(
      Type.String({ description: 'URI of the resource that the packet is forwarded to.' }),
    ),
    target: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGET_UNSPECIFIED'),
          Type.Literal('PEERING_VPC'),
          Type.Literal('VPN_GATEWAY'),
          Type.Literal('INTERCONNECT'),
          Type.Literal('GKE_MASTER'),
          Type.Literal('IMPORTED_CUSTOM_ROUTE_NEXT_HOP'),
          Type.Literal('CLOUD_SQL_INSTANCE'),
          Type.Literal('ANOTHER_PROJECT'),
        ],
        { description: 'Target type where this packet is forwarded to.' },
      ),
    ),
  },
  {
    ref: 'ForwardInfo',
    description: 'Details of the final state "forward" and associated resource.',
  },
)

export type ForwardInfo = Static<typeof ForwardInfoSchema>

export const ForwardingRuleInfoSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Name of a Compute Engine forwarding rule.' }),
    ),
    matchedPortRange: Type.Optional(
      Type.String({
        description: 'Port range defined in the forwarding rule that matches the test.',
      }),
    ),
    matchedProtocol: Type.Optional(
      Type.String({
        description: 'Protocol defined in the forwarding rule that matches the test.',
      }),
    ),
    networkUri: Type.Optional(
      Type.String({ description: 'Network URI. Only valid for Internal Load Balancer.' }),
    ),
    target: Type.Optional(Type.String({ description: 'Target type of the forwarding rule.' })),
    uri: Type.Optional(Type.String({ description: 'URI of a Compute Engine forwarding rule.' })),
    vip: Type.Optional(Type.String({ description: 'VIP of the forwarding rule.' })),
  },
  {
    ref: 'ForwardingRuleInfo',
    description: 'For display only. Metadata associated with a Compute Engine forwarding rule.',
  },
)

export type ForwardingRuleInfo = Static<typeof ForwardingRuleInfoSchema>

export const GKEMasterInfoSchema = Type.Object(
  {
    clusterNetworkUri: Type.Optional(Type.String({ description: 'URI of a GKE cluster network.' })),
    clusterUri: Type.Optional(Type.String({ description: 'URI of a GKE cluster.' })),
    externalIp: Type.Optional(
      Type.String({ description: 'External IP address of a GKE cluster master.' }),
    ),
    internalIp: Type.Optional(
      Type.String({ description: 'Internal IP address of a GKE cluster master.' }),
    ),
  },
  {
    ref: 'GKEMasterInfo',
    description:
      'For display only. Metadata associated with a Google Kubernetes Engine (GKE) cluster master.',
  },
)

export type GKEMasterInfo = Static<typeof GKEMasterInfoSchema>

export const InstanceInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a Compute Engine instance.' })),
    externalIp: Type.Optional(
      Type.String({ description: 'External IP address of the network interface.' }),
    ),
    interface: Type.Optional(
      Type.String({ description: 'Name of the network interface of a Compute Engine instance.' }),
    ),
    internalIp: Type.Optional(
      Type.String({ description: 'Internal IP address of the network interface.' }),
    ),
    networkTags: Type.Optional(
      Type.Array(Type.String(), { description: 'Network tags configured on the instance.' }),
    ),
    networkUri: Type.Optional(Type.String({ description: 'URI of a Compute Engine network.' })),
    serviceAccount: Type.Optional(
      Type.String({ description: 'Service account authorized for the instance.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI of a Compute Engine instance.' })),
  },
  {
    ref: 'InstanceInfo',
    description: 'For display only. Metadata associated with a Compute Engine instance.',
  },
)

export type InstanceInfo = Static<typeof InstanceInfoSchema>

export const LoadBalancerBackendSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Name of a Compute Engine instance or network endpoint.' }),
    ),
    healthCheckAllowingFirewallRules: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of firewall rule URIs allowing probes from health check IP ranges.',
      }),
    ),
    healthCheckBlockingFirewallRules: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of firewall rule URIs blocking probes from health check IP ranges.',
      }),
    ),
    healthCheckFirewallState: Type.Optional(
      Type.Union(
        [
          Type.Literal('HEALTH_CHECK_FIREWALL_STATE_UNSPECIFIED'),
          Type.Literal('CONFIGURED'),
          Type.Literal('MISCONFIGURED'),
        ],
        { description: 'State of the health check firewall configuration.' },
      ),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI of a Compute Engine instance or network endpoint.' }),
    ),
  },
  {
    ref: 'LoadBalancerBackend',
    description: 'For display only. Metadata associated with a specific load balancer backend.',
  },
)

export type LoadBalancerBackend = Static<typeof LoadBalancerBackendSchema>

export const LoadBalancerInfoSchema = Type.Object(
  {
    backendType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BACKEND_TYPE_UNSPECIFIED'),
          Type.Literal('BACKEND_SERVICE'),
          Type.Literal('TARGET_POOL'),
          Type.Literal('TARGET_INSTANCE'),
        ],
        { description: "Type of load balancer's backend configuration." },
      ),
    ),
    backendUri: Type.Optional(Type.String({ description: 'Backend configuration URI.' })),
    backends: Type.Optional(
      Type.Array(LoadBalancerBackendSchema, {
        description: 'Information for the loadbalancer backends.',
      }),
    ),
    healthCheckUri: Type.Optional(
      Type.String({ description: 'URI of the health check for the load balancer.' }),
    ),
    loadBalancerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOAD_BALANCER_TYPE_UNSPECIFIED'),
          Type.Literal('INTERNAL_TCP_UDP'),
          Type.Literal('NETWORK_TCP_UDP'),
          Type.Literal('HTTP_PROXY'),
          Type.Literal('TCP_PROXY'),
          Type.Literal('SSL_PROXY'),
        ],
        { description: 'Type of the load balancer.' },
      ),
    ),
  },
  {
    ref: 'LoadBalancerInfo',
    description: 'For display only. Metadata associated with a load balancer.',
  },
)

export type LoadBalancerInfo = Static<typeof LoadBalancerInfoSchema>

export const NetworkInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a Compute Engine network.' })),
    matchedIpRange: Type.Optional(
      Type.String({ description: 'The IP range that matches the test.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI of a Compute Engine network.' })),
  },
  {
    ref: 'NetworkInfo',
    description: 'For display only. Metadata associated with a Compute Engine network.',
  },
)

export type NetworkInfo = Static<typeof NetworkInfoSchema>

export const RouteInfoSchema = Type.Object(
  {
    destIpRange: Type.Optional(Type.String({ description: 'Destination IP range of the route.' })),
    destPortRanges: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Destination port ranges of the route. Policy based routes only.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Name of a Compute Engine route.' })),
    instanceTags: Type.Optional(
      Type.Array(Type.String(), { description: 'Instance tags of the route.' }),
    ),
    networkUri: Type.Optional(Type.String({ description: 'URI of a Compute Engine network.' })),
    nextHop: Type.Optional(Type.String({ description: 'Next hop of the route.' })),
    nextHopType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXT_HOP_TYPE_UNSPECIFIED'),
          Type.Literal('NEXT_HOP_IP'),
          Type.Literal('NEXT_HOP_INSTANCE'),
          Type.Literal('NEXT_HOP_NETWORK'),
          Type.Literal('NEXT_HOP_PEERING'),
          Type.Literal('NEXT_HOP_INTERCONNECT'),
          Type.Literal('NEXT_HOP_VPN_TUNNEL'),
          Type.Literal('NEXT_HOP_VPN_GATEWAY'),
          Type.Literal('NEXT_HOP_INTERNET_GATEWAY'),
          Type.Literal('NEXT_HOP_BLACKHOLE'),
          Type.Literal('NEXT_HOP_ILB'),
          Type.Literal('NEXT_HOP_ROUTER_APPLIANCE'),
        ],
        { description: 'Type of next hop.' },
      ),
    ),
    priority: Type.Optional(Type.Integer({ description: 'Priority of the route.' })),
    protocols: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Protocols of the route. Policy based routes only.',
      }),
    ),
    routeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUTE_TYPE_UNSPECIFIED'),
          Type.Literal('SUBNET'),
          Type.Literal('STATIC'),
          Type.Literal('DYNAMIC'),
          Type.Literal('PEERING_SUBNET'),
          Type.Literal('PEERING_STATIC'),
          Type.Literal('PEERING_DYNAMIC'),
          Type.Literal('POLICY_BASED'),
        ],
        { description: 'Type of route.' },
      ),
    ),
    srcIpRange: Type.Optional(
      Type.String({
        description: 'Source IP address range of the route. Policy based routes only.',
      }),
    ),
    srcPortRanges: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Source port ranges of the route. Policy based routes only.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'URI of a Compute Engine route. Dynamic route from cloud router does not have a URI. Advertised route from Google Cloud VPC to on-premises network also does not have a URI.',
      }),
    ),
  },
  {
    ref: 'RouteInfo',
    description: 'For display only. Metadata associated with a Compute Engine route.',
  },
)

export type RouteInfo = Static<typeof RouteInfoSchema>

export const VpcConnectorInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a VPC connector.' })),
    location: Type.Optional(
      Type.String({ description: 'Location in which the VPC connector is deployed.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI of a VPC connector.' })),
  },
  {
    ref: 'VpcConnectorInfo',
    description: 'For display only. Metadata associated with a VPC connector.',
  },
)

export type VpcConnectorInfo = Static<typeof VpcConnectorInfoSchema>

export const VpnGatewayInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a VPN gateway.' })),
    ipAddress: Type.Optional(Type.String({ description: 'IP address of the VPN gateway.' })),
    networkUri: Type.Optional(
      Type.String({
        description: 'URI of a Compute Engine network where the VPN gateway is configured.',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'Name of a Google Cloud region where this VPN gateway is configured.',
      }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI of a VPN gateway.' })),
    vpnTunnelUri: Type.Optional(
      Type.String({
        description:
          'A VPN tunnel that is associated with this VPN gateway. There may be multiple VPN tunnels configured on a VPN gateway, and only the one relevant to the test is displayed.',
      }),
    ),
  },
  {
    ref: 'VpnGatewayInfo',
    description: 'For display only. Metadata associated with a Compute Engine VPN gateway.',
  },
)

export type VpnGatewayInfo = Static<typeof VpnGatewayInfoSchema>

export const VpnTunnelInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Name of a VPN tunnel.' })),
    networkUri: Type.Optional(
      Type.String({
        description: 'URI of a Compute Engine network where the VPN tunnel is configured.',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'Name of a Google Cloud region where this VPN tunnel is configured.',
      }),
    ),
    remoteGateway: Type.Optional(
      Type.String({ description: 'URI of a VPN gateway at remote end of the tunnel.' }),
    ),
    remoteGatewayIp: Type.Optional(
      Type.String({ description: "Remote VPN gateway's IP address." }),
    ),
    routingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUTING_TYPE_UNSPECIFIED'),
          Type.Literal('ROUTE_BASED'),
          Type.Literal('POLICY_BASED'),
          Type.Literal('DYNAMIC'),
        ],
        { description: 'Type of the routing policy.' },
      ),
    ),
    sourceGateway: Type.Optional(
      Type.String({ description: 'URI of the VPN gateway at local end of the tunnel.' }),
    ),
    sourceGatewayIp: Type.Optional(Type.String({ description: "Local VPN gateway's IP address." })),
    uri: Type.Optional(Type.String({ description: 'URI of a VPN tunnel.' })),
  },
  {
    ref: 'VpnTunnelInfo',
    description: 'For display only. Metadata associated with a Compute Engine VPN tunnel.',
  },
)

export type VpnTunnelInfo = Static<typeof VpnTunnelInfoSchema>

export const StepSchema = Type.Object(
  {
    abort: Type.Optional(AbortInfoSchema),
    appEngineVersion: Type.Optional(AppEngineVersionInfoSchema),
    causesDrop: Type.Optional(
      Type.Boolean({ description: 'This is a step that leads to the final state Drop.' }),
    ),
    cloudFunction: Type.Optional(CloudFunctionInfoSchema),
    cloudRunRevision: Type.Optional(CloudRunRevisionInfoSchema),
    cloudSqlInstance: Type.Optional(CloudSQLInstanceInfoSchema),
    deliver: Type.Optional(DeliverInfoSchema),
    description: Type.Optional(
      Type.String({
        description: 'A description of the step. Usually this is a summary of the state.',
      }),
    ),
    drop: Type.Optional(DropInfoSchema),
    endpoint: Type.Optional(EndpointInfoSchema),
    firewall: Type.Optional(FirewallInfoSchema),
    forward: Type.Optional(ForwardInfoSchema),
    forwardingRule: Type.Optional(ForwardingRuleInfoSchema),
    gkeMaster: Type.Optional(GKEMasterInfoSchema),
    instance: Type.Optional(InstanceInfoSchema),
    loadBalancer: Type.Optional(LoadBalancerInfoSchema),
    network: Type.Optional(NetworkInfoSchema),
    projectId: Type.Optional(
      Type.String({
        description: 'Project ID that contains the configuration this step is validating.',
      }),
    ),
    route: Type.Optional(RouteInfoSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('START_FROM_INSTANCE'),
          Type.Literal('START_FROM_INTERNET'),
          Type.Literal('START_FROM_PRIVATE_NETWORK'),
          Type.Literal('START_FROM_GKE_MASTER'),
          Type.Literal('START_FROM_CLOUD_SQL_INSTANCE'),
          Type.Literal('START_FROM_CLOUD_FUNCTION'),
          Type.Literal('START_FROM_APP_ENGINE_VERSION'),
          Type.Literal('START_FROM_CLOUD_RUN_REVISION'),
          Type.Literal('APPLY_INGRESS_FIREWALL_RULE'),
          Type.Literal('APPLY_EGRESS_FIREWALL_RULE'),
          Type.Literal('APPLY_ROUTE'),
          Type.Literal('APPLY_FORWARDING_RULE'),
          Type.Literal('SPOOFING_APPROVED'),
          Type.Literal('ARRIVE_AT_INSTANCE'),
          Type.Literal('ARRIVE_AT_INTERNAL_LOAD_BALANCER'),
          Type.Literal('ARRIVE_AT_EXTERNAL_LOAD_BALANCER'),
          Type.Literal('ARRIVE_AT_VPN_GATEWAY'),
          Type.Literal('ARRIVE_AT_VPN_TUNNEL'),
          Type.Literal('ARRIVE_AT_VPC_CONNECTOR'),
          Type.Literal('NAT'),
          Type.Literal('PROXY_CONNECTION'),
          Type.Literal('DELIVER'),
          Type.Literal('DROP'),
          Type.Literal('FORWARD'),
          Type.Literal('ABORT'),
          Type.Literal('VIEWER_PERMISSION_MISSING'),
        ],
        { description: 'Each step is in one of the pre-defined states.' },
      ),
    ),
    vpcConnector: Type.Optional(VpcConnectorInfoSchema),
    vpnGateway: Type.Optional(VpnGatewayInfoSchema),
    vpnTunnel: Type.Optional(VpnTunnelInfoSchema),
  },
  {
    ref: 'Step',
    description:
      'A simulated forwarding path is composed of multiple steps. Each step has a well-defined state and an associated configuration.',
  },
)

export type Step = Static<typeof StepSchema>

export const TraceSchema = Type.Object(
  {
    endpointInfo: Type.Optional(EndpointInfoSchema),
    steps: Type.Optional(
      Type.Array(StepSchema, {
        description:
          'A trace of a test contains multiple steps from the initial state to the final state (delivered, dropped, forwarded, or aborted). The steps are ordered by the processing sequence within the simulated network state machine. It is critical to preserve the order of the steps and avoid reordering or sorting them.',
      }),
    ),
  },
  {
    ref: 'Trace',
    description:
      'Trace represents one simulated packet forwarding path. * Each trace contains multiple ordered steps. * Each step is in a particular state with associated configuration. * State is categorized as final or non-final states. * Each final state has a reason associated. * Each trace must end with a final state (the last step). ``` |---------------------Trace----------------------| Step1(State) Step2(State) --- StepN(State(final)) ```',
  },
)

export type Trace = Static<typeof TraceSchema>

export const ReachabilityDetailsSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESULT_UNSPECIFIED'),
          Type.Literal('REACHABLE'),
          Type.Literal('UNREACHABLE'),
          Type.Literal('AMBIGUOUS'),
          Type.Literal('UNDETERMINED'),
        ],
        { description: "The overall result of the test's configuration analysis." },
      ),
    ),
    traces: Type.Optional(
      Type.Array(TraceSchema, {
        description:
          'Result may contain a list of traces if a test has multiple possible paths in the network, such as when destination endpoint is a load balancer with multiple backends.',
      }),
    ),
    verifyTime: Type.Optional(
      Type.String({ description: 'The time of the configuration analysis.' }),
    ),
  },
  {
    ref: 'ReachabilityDetails',
    description: 'Results of the configuration analysis from the last run of the test.',
  },
)

export type ReachabilityDetails = Static<typeof ReachabilityDetailsSchema>

export const ConnectivityTestSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time the test was created.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The user-supplied description of the Connectivity Test. Maximum of 512 characters.',
      }),
    ),
    destination: Type.Optional(EndpointSchema),
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of a Connectivity Test.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Resource labels to represent user-provided metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Unique name of the resource using the form: `projects/{project_id}/locations/global/connectivityTests/{test}`',
      }),
    ),
    probingDetails: Type.Optional(ProbingDetailsSchema),
    protocol: Type.Optional(
      Type.String({ description: 'IP Protocol of the test. When not provided, "TCP" is assumed.' }),
    ),
    reachabilityDetails: Type.Optional(ReachabilityDetailsSchema),
    relatedProjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Other projects that may be relevant for reachability analysis. This is applicable to scenarios where a test can cross project boundaries.',
      }),
    ),
    source: Type.Optional(EndpointSchema),
    updateTime: Type.Optional(
      Type.String({
        description: "Output only. The time the test's configuration was updated.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ConnectivityTest',
    description: 'A Connectivity Test for a network reachability analysis.',
  },
)

export type ConnectivityTest = Static<typeof ConnectivityTestSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ListConnectivityTestsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to fetch the next set of Connectivity Tests.' }),
    ),
    resources: Type.Optional(
      Type.Array(ConnectivityTestSchema, { description: 'List of Connectivity Tests.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Locations that could not be reached (when querying all locations with `-`).',
      }),
    ),
  },
  {
    ref: 'ListConnectivityTestsResponse',
    description: 'Response for the `ListConnectivityTests` method.',
  },
)

export type ListConnectivityTestsResponse = Static<typeof ListConnectivityTestsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String({ description: 'API version.' })),
    cancelRequested: Type.Optional(
      Type.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    statusDetail: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Target of the operation - for example projects/project-1/locations/global/connectivityTests/test-1',
      }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  { ref: 'OperationMetadata', description: 'Metadata describing an Operation' },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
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
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const RerunConnectivityTestRequestSchema = Type.Object(
  {},
  {
    ref: 'RerunConnectivityTestRequest',
    description: 'Request for the `RerunConnectivityTest` method.',
  },
)

export type RerunConnectivityTestRequest = Static<typeof RerunConnectivityTestRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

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
