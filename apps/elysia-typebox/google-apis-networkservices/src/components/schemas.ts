import { t } from 'elysia'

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

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const MetadataLabelsSchema = t.Object(
  {
    labelName: t.Optional(
      t.String({ description: 'Required. Label name presented as key in xDS Node Metadata.' }),
    ),
    labelValue: t.Optional(
      t.String({
        description:
          'Required. Label value presented as value corresponding to the above key, in xDS Node Metadata.',
      }),
    ),
  },
  { description: 'Defines a name-pair value for a single label.' },
)

export const MetadataLabelMatcherSchema = t.Object(
  {
    metadataLabelMatchCriteria: t.Optional(
      t.UnionEnum(['METADATA_LABEL_MATCH_CRITERIA_UNSPECIFIED', 'MATCH_ANY', 'MATCH_ALL'], {
        description:
          'Specifies how matching should be done. Supported values are: MATCH_ANY: At least one of the Labels specified in the matcher should match the metadata presented by xDS client. MATCH_ALL: The metadata presented by the xDS client should contain all of the labels specified here. The selection is determined based on the best match. For example, suppose there are three EndpointPolicy resources P1, P2 and P3 and if P1 has a the matcher as MATCH_ANY , P2 has MATCH_ALL , and P3 has MATCH_ALL . If a client with label connects, the config from P1 will be selected. If a client with label connects, the config from P2 will be selected. If a client with label connects, the config from P3 will be selected. If there is more than one best match, (for example, if a config P4 with selector exists and if a client with label connects), an error will be thrown.',
        default: undefined,
      }),
    ),
    metadataLabels: t.Optional(
      t.Array(MetadataLabelsSchema, {
        description:
          'The list of label value pairs that must match labels in the provided metadata based on filterMatchCriteria This list can have at most 64 entries. The list can be empty if the match criteria is MATCH_ANY, to specify a wildcard match (i.e this matches any client).',
      }),
    ),
  },
  { description: 'The matcher that is based on node metadata presented by xDS clients.' },
)

export const EndpointMatcherSchema = t.Object(
  { metadataLabelMatcher: t.Optional(MetadataLabelMatcherSchema) },
  {
    description:
      'A definition of a matcher that selects endpoints to which the policies should be applied.',
  },
)

export const TrafficPortSelectorSchema = t.Object(
  {
    ports: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of ports. Can be port numbers or port range (example, [80-90] specifies all ports from 80 to 90, including 80 and 90) or named ports or * to specify all ports. If the list is empty, all ports are selected.',
      }),
    ),
  },
  { description: 'Specification of a port-based selector.' },
)

export const EndpointPolicySchema = t.Object(
  {
    authorizationPolicy: t.Optional(
      t.String({
        description:
          'Optional. This field specifies the URL of AuthorizationPolicy resource that applies authorization policies to the inbound traffic at the matched endpoints. Refer to Authorization. If this field is not specified, authorization is disabled(no authz checks) for this endpoint.',
      }),
    ),
    clientTlsPolicy: t.Optional(
      t.String({
        description:
          'Optional. A URL referring to a ClientTlsPolicy resource. ClientTlsPolicy can be set to specify the authentication for traffic from the proxy to the actual endpoints. More specifically, it is applied to the outgoing traffic from the proxy to the endpoint. This is typically used for sidecar model where the proxy identifies itself as endpoint to the control plane, with the connection between sidecar and endpoint requiring authentication. If this field is not set, authentication is disabled(open). Applicable only when EndpointPolicyType is SIDECAR_PROXY.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    endpointMatcher: t.Optional(EndpointMatcherSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the EndpointPolicy resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the EndpointPolicy resource. It matches pattern `projects/{project}/locations/global/endpointPolicies/{endpoint_policy}`.',
      }),
    ),
    serverTlsPolicy: t.Optional(
      t.String({
        description:
          'Optional. A URL referring to ServerTlsPolicy resource. ServerTlsPolicy is used to determine the authentication policy to be applied to terminate the inbound traffic at the identified backends. If this field is not set, authentication is disabled(open) for this endpoint.',
      }),
    ),
    trafficPortSelector: t.Optional(TrafficPortSelectorSchema),
    type: t.Optional(
      t.UnionEnum(['ENDPOINT_POLICY_TYPE_UNSPECIFIED', 'SIDECAR_PROXY', 'GRPC_SERVER'], {
        description:
          'Required. The type of endpoint policy. This is primarily used to validate the configuration.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'EndpointPolicy is a resource that helps apply desired configuration on the endpoints that match specific criteria. For example, this resource can be used to apply "authentication config" an all endpoints that serve on port 8080.',
  },
)

export const GatewaySchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. Zero or one IPv4-address on which the Gateway will receive the traffic. When no address is provided, an IP from the subnetwork is allocated This field only applies to gateways of type 'SECURE_WEB_GATEWAY'. Gateways of type 'OPEN_MESH' listen on 0.0.0.0.",
      }),
    ),
    certificateUrls: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. A fully-qualified Certificates URL reference. The proxy presents a Certificate (selected based on SNI) when establishing a TLS connection. This feature only applies to gateways of type 'SECURE_WEB_GATEWAY'.",
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    gatewaySecurityPolicy: t.Optional(
      t.String({
        description:
          "Optional. A fully-qualified GatewaySecurityPolicy URL reference. Defines how a server should apply security policy to inbound (VM to Proxy) initiated connections. For example: `projects/*/locations/*/gatewaySecurityPolicies/swg-policy`. This policy is specific to gateways of type 'SECURE_WEB_GATEWAY'.",
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the Gateway resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the Gateway resource. It matches pattern `projects/*/locations/*/gateways/`.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          "Optional. The relative resource name identifying the VPC network that is using this configuration. For example: `projects/*/global/networks/network-1`. Currently, this field is specific to gateways of type 'SECURE_WEB_GATEWAY'.",
      }),
    ),
    ports: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "Required. One or more port numbers (1-65535), on which the Gateway will receive traffic. The proxy binds to the specified ports. Gateways of type 'SECURE_WEB_GATEWAY' are limited to 1 port. Gateways of type 'OPEN_MESH' listen on 0.0.0.0 and support multiple ports.",
      }),
    ),
    scope: t.Optional(
      t.String({
        description:
          'Optional. Scope determines how configuration across multiple Gateway instances are merged. The configuration for multiple Gateway instances with the same scope will be merged as presented as a single coniguration to the proxy/load balancer. Max length 64 characters. Scope should start with a letter and can only have letters, numbers, hyphens.',
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Output only. Server-defined URL of this resource', readOnly: true }),
    ),
    serverTlsPolicy: t.Optional(
      t.String({
        description:
          'Optional. A fully-qualified ServerTLSPolicy URL reference. Specifies how TLS traffic is terminated. If empty, TLS termination is disabled.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Optional. The relative resource name identifying the subnetwork in which this SWG is allocated. For example: `projects/*/regions/us-central1/subnetworks/network-1` Currently, this field is specific to gateways of type \'SECURE_WEB_GATEWAY".',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'OPEN_MESH', 'SECURE_WEB_GATEWAY'], {
        description:
          'Immutable. The type of the customer managed gateway. This field is required. If unspecified, an error is returned.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Gateway represents the configuration for a proxy, typically a load balancer. It captures the ip:port over which the services are exposed by the proxy, along with any policy configurations. Routes have reference to to Gateways to dictate how requests should be routed by this Gateway.',
  },
)

export const GrpcRouteDestinationSchema = t.Object(
  {
    serviceName: t.Optional(
      t.String({
        description:
          'Required. The URL of a destination service to which to route traffic. Must refer to either a BackendService or ServiceDirectoryService.',
      }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
      }),
    ),
  },
  { description: 'The destination to which traffic will be routed.' },
)

export const GrpcRouteFaultInjectionPolicyAbortSchema = t.Object(
  {
    httpStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The HTTP status code used to abort the request. The value must be between 200 and 599 inclusive.',
      }),
    ),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of traffic which will be aborted. The value must be between [0, 100]',
      }),
    ),
  },
  {
    description:
      'Specification of how client requests are aborted as part of fault injection before being sent to a destination.',
  },
)

export const GrpcRouteFaultInjectionPolicyDelaySchema = t.Object(
  {
    fixedDelay: t.Optional(
      t.String({ description: 'Specify a fixed delay before forwarding the request.' }),
    ),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of traffic on which delay will be injected. The value must be between [0, 100]',
      }),
    ),
  },
  {
    description:
      'Specification of how client requests are delayed as part of fault injection before being sent to a destination.',
  },
)

export const GrpcRouteFaultInjectionPolicySchema = t.Object(
  {
    abort: t.Optional(GrpcRouteFaultInjectionPolicyAbortSchema),
    delay: t.Optional(GrpcRouteFaultInjectionPolicyDelaySchema),
  },
  {
    description:
      'The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced on a percentage of requests before sending those requests to the destination service. Similarly requests from clients can be aborted by for a percentage of requests.',
  },
)

export const GrpcRouteRetryPolicySchema = t.Object(
  {
    numRetries: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Specifies the allowed number of retries. This number must be > 0. If not specified, default to 1.',
      }),
    ),
    retryConditions: t.Optional(
      t.Array(t.String(), {
        description:
          '- connect-failure: Router will retry on failures connecting to Backend Services, for example due to connection timeouts. - refused-stream: Router will retry if the backend service resets the stream with a REFUSED_STREAM error code. This reset type indicates that it is safe to retry. - cancelled: Router will retry if the gRPC status code in the response header is set to cancelled - deadline-exceeded: Router will retry if the gRPC status code in the response header is set to deadline-exceeded - resource-exhausted: Router will retry if the gRPC status code in the response header is set to resource-exhausted - unavailable: Router will retry if the gRPC status code in the response header is set to unavailable',
      }),
    ),
  },
  { description: 'The specifications for retries.' },
)

export const GrpcRouteRouteActionSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(GrpcRouteDestinationSchema, {
        description:
          'Optional. The destination services to which traffic should be forwarded. If multiple destinations are specified, traffic will be split between Backend Service(s) according to the weight field of these destinations.',
      }),
    ),
    faultInjectionPolicy: t.Optional(GrpcRouteFaultInjectionPolicySchema),
    retryPolicy: t.Optional(GrpcRouteRetryPolicySchema),
    timeout: t.Optional(
      t.String({
        description:
          'Optional. Specifies the timeout for selected route. Timeout is computed from the time the request has been fully processed (i.e. end of stream) up until the response has been completely processed. Timeout includes all retries.',
      }),
    ),
  },
  { description: 'Specifies how to route matched traffic.' },
)

export const GrpcRouteHeaderMatchSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Required. The key of the header.' })),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'EXACT', 'REGULAR_EXPRESSION'], {
        description:
          'Optional. Specifies how to match against the value of the header. If not specified, a default value of EXACT is used.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.String({ description: 'Required. The value of the header.' })),
  },
  { description: 'A match against a collection of headers.' },
)

export const GrpcRouteMethodMatchSchema = t.Object(
  {
    caseSensitive: t.Optional(
      t.Boolean({
        description:
          'Optional. Specifies that matches are case sensitive. The default value is true. case_sensitive must not be used with a type of REGULAR_EXPRESSION.',
      }),
    ),
    grpcMethod: t.Optional(
      t.String({
        description:
          'Required. Name of the method to match against. If unspecified, will match all methods.',
      }),
    ),
    grpcService: t.Optional(
      t.String({
        description:
          'Required. Name of the service to match against. If unspecified, will match all services.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'EXACT', 'REGULAR_EXPRESSION'], {
        description:
          'Optional. Specifies how to match against the name. If not specified, a default value of "EXACT" is used.',
        default: undefined,
      }),
    ),
  },
  { description: 'Specifies a match against a method.' },
)

export const GrpcRouteRouteMatchSchema = t.Object(
  {
    headers: t.Optional(
      t.Array(GrpcRouteHeaderMatchSchema, {
        description: 'Optional. Specifies a collection of headers to match.',
      }),
    ),
    method: t.Optional(GrpcRouteMethodMatchSchema),
  },
  {
    description:
      'Criteria for matching traffic. A RouteMatch will be considered to match when all supplied fields match.',
  },
)

export const GrpcRouteRouteRuleSchema = t.Object(
  {
    action: t.Optional(GrpcRouteRouteActionSchema),
    matches: t.Optional(
      t.Array(GrpcRouteRouteMatchSchema, {
        description:
          'Optional. Matches define conditions used for matching the rule against incoming gRPC requests. Each match is independent, i.e. this rule will be matched if ANY one of the matches is satisfied. If no matches field is specified, this rule will unconditionally match traffic.',
      }),
    ),
  },
  { description: 'Describes how to route traffic.' },
)

export const GrpcRouteSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    gateways: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Gateways defines a list of gateways this GrpcRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
      }),
    ),
    hostnames: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Service hostnames with an optional port for which this route describes traffic. Format: [:] Hostname is the fully qualified domain name of a network host. This matches the RFC 1123 definition of a hostname with 2 notable exceptions: - IPs are not allowed. - A hostname may be prefixed with a wildcard label (*.). The wildcard label must appear by itself as the first label. Hostname can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.example.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. *.example.com). Note that as per RFC1035 and RFC1123, a label must consist of lower case alphanumeric characters or \'-\', and must start and end with an alphanumeric character. No other punctuation is allowed. The routes associated with a Mesh or Gateway must have unique hostnames. If you attempt to attach multiple routes with conflicting hostnames, the configuration will be rejected. For example, while it is acceptable for routes for the hostnames "*.foo.bar.com" and "*.bar.com" to be associated with the same route, it is not possible to associate two routes both with "*.bar.com" or both with "bar.com". If a port is specified, then gRPC clients must use the channel URI with the port to match this rule (i.e. "xds:///service:123"), otherwise they must supply the URI without a port (i.e. "xds:///service").',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the GrpcRoute resource.',
      }),
    ),
    meshes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Meshes defines a list of meshes this GrpcRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/`',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the GrpcRoute resource. It matches pattern `projects/*/locations/global/grpcRoutes/`',
      }),
    ),
    rules: t.Optional(
      t.Array(GrpcRouteRouteRuleSchema, {
        description:
          'Required. A list of detailed rules defining how to route traffic. Within a single GrpcRoute, the GrpcRoute.RouteAction associated with the first matching GrpcRoute.RouteRule will be executed. At least one rule must be supplied.',
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Output only. Server-defined URL of this resource', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'GrpcRoute is the resource defining how gRPC traffic routed by a Mesh or Gateway resource is routed.',
  },
)

export const HttpRouteCorsPolicySchema = t.Object(
  {
    allowCredentials: t.Optional(
      t.Boolean({
        description:
          'In response to a preflight request, setting this to true indicates that the actual request can include user credentials. This translates to the Access-Control-Allow-Credentials header. Default value is false.',
      }),
    ),
    allowHeaders: t.Optional(
      t.Array(t.String(), {
        description: 'Specifies the content for Access-Control-Allow-Headers header.',
      }),
    ),
    allowMethods: t.Optional(
      t.Array(t.String(), {
        description: 'Specifies the content for Access-Control-Allow-Methods header.',
      }),
    ),
    allowOriginRegexes: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the regular expression patterns that match allowed origins. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax.',
      }),
    ),
    allowOrigins: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the list of origins that will be allowed to do CORS requests. An origin is allowed if it matches either an item in allow_origins or an item in allow_origin_regexes.',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        description:
          'If true, the CORS policy is disabled. The default value is false, which indicates that the CORS policy is in effect.',
      }),
    ),
    exposeHeaders: t.Optional(
      t.Array(t.String(), {
        description: 'Specifies the content for Access-Control-Expose-Headers header.',
      }),
    ),
    maxAge: t.Optional(
      t.String({
        description:
          'Specifies how long result of a preflight request can be cached in seconds. This translates to the Access-Control-Max-Age header.',
      }),
    ),
  },
  { description: 'The Specification for allowing client side cross-origin requests.' },
)

export const HttpRouteDestinationSchema = t.Object(
  {
    serviceName: t.Optional(
      t.String({ description: 'The URL of a BackendService to route traffic to.' }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
      }),
    ),
  },
  { description: 'Specifications of a destination to which the request should be routed to.' },
)

export const HttpRouteFaultInjectionPolicyAbortSchema = t.Object(
  {
    httpStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The HTTP status code used to abort the request. The value must be between 200 and 599 inclusive.',
      }),
    ),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of traffic which will be aborted. The value must be between [0, 100]',
      }),
    ),
  },
  {
    description:
      'Specification of how client requests are aborted as part of fault injection before being sent to a destination.',
  },
)

export const HttpRouteFaultInjectionPolicyDelaySchema = t.Object(
  {
    fixedDelay: t.Optional(
      t.String({ description: 'Specify a fixed delay before forwarding the request.' }),
    ),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of traffic on which delay will be injected. The value must be between [0, 100]',
      }),
    ),
  },
  {
    description:
      'Specification of how client requests are delayed as part of fault injection before being sent to a destination.',
  },
)

export const HttpRouteFaultInjectionPolicySchema = t.Object(
  {
    abort: t.Optional(HttpRouteFaultInjectionPolicyAbortSchema),
    delay: t.Optional(HttpRouteFaultInjectionPolicyDelaySchema),
  },
  {
    description:
      'The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced by client proxy on a percentage of requests before sending those requests to the destination service. Similarly requests can be aborted by client proxy for a percentage of requests.',
  },
)

export const HttpRouteRedirectSchema = t.Object(
  {
    hostRedirect: t.Optional(
      t.String({
        description:
          'The host that will be used in the redirect response instead of the one that was supplied in the request.',
      }),
    ),
    httpsRedirect: t.Optional(
      t.Boolean({
        description:
          'If set to true, the URL scheme in the redirected request is set to https. If set to false, the URL scheme of the redirected request will remain the same as that of the request. The default is set to false.',
      }),
    ),
    pathRedirect: t.Optional(
      t.String({
        description:
          'The path that will be used in the redirect response instead of the one that was supplied in the request. path_redirect can not be supplied together with prefix_redirect. Supply one alone or neither. If neither is supplied, the path of the original request will be used for the redirect.',
      }),
    ),
    portRedirect: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The port that will be used in the redirected request instead of the one that was supplied in the request.',
      }),
    ),
    prefixRewrite: t.Optional(
      t.String({
        description:
          'Indicates that during redirection, the matched prefix (or path) should be swapped with this value. This option allows URLs be dynamically created based on the request.',
      }),
    ),
    responseCode: t.Optional(
      t.UnionEnum(
        [
          'RESPONSE_CODE_UNSPECIFIED',
          'MOVED_PERMANENTLY_DEFAULT',
          'FOUND',
          'SEE_OTHER',
          'TEMPORARY_REDIRECT',
          'PERMANENT_REDIRECT',
        ],
        { description: 'The HTTP Status code to use for the redirect.', default: undefined },
      ),
    ),
    stripQuery: t.Optional(
      t.Boolean({
        description:
          'if set to true, any accompanying query portion of the original URL is removed prior to redirecting the request. If set to false, the query portion of the original URL is retained. The default is set to false.',
      }),
    ),
  },
  { description: 'The specification for redirecting traffic.' },
)

export const HttpRouteHeaderModifierSchema = t.Object(
  {
    add: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Add the headers with given map where key is the name of the header, value is the value of the header.',
      }),
    ),
    remove: t.Optional(
      t.Array(t.String(), {
        description: 'Remove headers (matching by header names) specified in the list.',
      }),
    ),
    set: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Completely overwrite/replace the headers with given map where key is the name of the header, value is the value of the header.',
      }),
    ),
  },
  { description: 'The specification for modifying HTTP header in HTTP request and HTTP response.' },
)

export const HttpRouteRequestMirrorPolicySchema = t.Object(
  { destination: t.Optional(HttpRouteDestinationSchema) },
  {
    description:
      'Specifies the policy on how requests are shadowed to a separate mirrored destination service. The proxy does not wait for responses from the shadow service. Prior to sending traffic to the shadow service, the host/authority header is suffixed with -shadow.',
  },
)

export const HttpRouteRetryPolicySchema = t.Object(
  {
    numRetries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the allowed number of retries. This number must be > 0. If not specified, default to 1.',
      }),
    ),
    perTryTimeout: t.Optional(
      t.String({ description: 'Specifies a non-zero timeout per retry attempt.' }),
    ),
    retryConditions: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies one or more conditions when this retry policy applies. Valid values are: 5xx: Proxy will attempt a retry if the destination service responds with any 5xx response code, of if the destination service does not respond at all, example: disconnect, reset, read timeout, connection failure and refused streams. gateway-error: Similar to 5xx, but only applies to response codes 502, 503, 504. reset: Proxy will attempt a retry if the destination service does not respond at all (disconnect/reset/read timeout) connect-failure: Proxy will retry on failures connecting to destination for example due to connection timeouts. retriable-4xx: Proxy will retry fro retriable 4xx response codes. Currently the only retriable error supported is 409. refused-stream: Proxy will retry if the destination resets the stream with a REFUSED_STREAM error code. This reset type indicates that it is safe to retry.',
      }),
    ),
  },
  { description: 'The specifications for retries.' },
)

export const HttpRouteURLRewriteSchema = t.Object(
  {
    hostRewrite: t.Optional(
      t.String({
        description:
          'Prior to forwarding the request to the selected destination, the requests host header is replaced by this value.',
      }),
    ),
    pathPrefixRewrite: t.Optional(
      t.String({
        description:
          'Prior to forwarding the request to the selected destination, the matching portion of the requests path is replaced by this value.',
      }),
    ),
  },
  {
    description:
      'The specification for modifying the URL of the request, prior to forwarding the request to the destination.',
  },
)

export const HttpRouteRouteActionSchema = t.Object(
  {
    corsPolicy: t.Optional(HttpRouteCorsPolicySchema),
    destinations: t.Optional(
      t.Array(HttpRouteDestinationSchema, {
        description: 'The destination to which traffic should be forwarded.',
      }),
    ),
    faultInjectionPolicy: t.Optional(HttpRouteFaultInjectionPolicySchema),
    redirect: t.Optional(HttpRouteRedirectSchema),
    requestHeaderModifier: t.Optional(HttpRouteHeaderModifierSchema),
    requestMirrorPolicy: t.Optional(HttpRouteRequestMirrorPolicySchema),
    responseHeaderModifier: t.Optional(HttpRouteHeaderModifierSchema),
    retryPolicy: t.Optional(HttpRouteRetryPolicySchema),
    timeout: t.Optional(
      t.String({
        description:
          'Specifies the timeout for selected route. Timeout is computed from the time the request has been fully processed (i.e. end of stream) up until the response has been completely processed. Timeout includes all retries.',
      }),
    ),
    urlRewrite: t.Optional(HttpRouteURLRewriteSchema),
  },
  { description: 'The specifications for routing traffic and applying associated policies.' },
)

export const HttpRouteHeaderMatchIntegerRangeSchema = t.Object(
  {
    end: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'End of the range (exclusive)',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Start of the range (inclusive)',
      }),
    ),
  },
  { description: 'Represents an integer value range.' },
)

export const HttpRouteHeaderMatchSchema = t.Object(
  {
    exactMatch: t.Optional(
      t.String({
        description: 'The value of the header should match exactly the content of exact_match.',
      }),
    ),
    header: t.Optional(t.String({ description: 'The name of the HTTP header to match against.' })),
    invertMatch: t.Optional(
      t.Boolean({
        description:
          'If specified, the match result will be inverted before checking. Default value is set to false.',
      }),
    ),
    prefixMatch: t.Optional(
      t.String({
        description: 'The value of the header must start with the contents of prefix_match.',
      }),
    ),
    presentMatch: t.Optional(
      t.Boolean({
        description:
          'A header with header_name must exist. The match takes place whether or not the header has a value.',
      }),
    ),
    rangeMatch: t.Optional(HttpRouteHeaderMatchIntegerRangeSchema),
    regexMatch: t.Optional(
      t.String({
        description:
          'The value of the header must match the regular expression specified in regex_match. For regular expression grammar, please see: https://github.com/google/re2/wiki/Syntax',
      }),
    ),
    suffixMatch: t.Optional(
      t.String({
        description: 'The value of the header must end with the contents of suffix_match.',
      }),
    ),
  },
  { description: 'Specifies how to select a route rule based on HTTP request headers.' },
)

export const HttpRouteQueryParameterMatchSchema = t.Object(
  {
    exactMatch: t.Optional(
      t.String({
        description:
          'The value of the query parameter must exactly match the contents of exact_match. Only one of exact_match, regex_match, or present_match must be set.',
      }),
    ),
    presentMatch: t.Optional(
      t.Boolean({
        description:
          'Specifies that the QueryParameterMatcher matches if request contains query parameter, irrespective of whether the parameter has a value or not. Only one of exact_match, regex_match, or present_match must be set.',
      }),
    ),
    queryParameter: t.Optional(
      t.String({ description: 'The name of the query parameter to match.' }),
    ),
    regexMatch: t.Optional(
      t.String({
        description:
          'The value of the query parameter must match the regular expression specified by regex_match. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax Only one of exact_match, regex_match, or present_match must be set.',
      }),
    ),
  },
  { description: 'Specifications to match a query parameter in the request.' },
)

export const HttpRouteRouteMatchSchema = t.Object(
  {
    fullPathMatch: t.Optional(
      t.String({
        description:
          'The HTTP request path value should exactly match this value. Only one of full_path_match, prefix_match, or regex_match should be used.',
      }),
    ),
    headers: t.Optional(
      t.Array(HttpRouteHeaderMatchSchema, {
        description:
          'Specifies a list of HTTP request headers to match against. ALL of the supplied headers must be matched.',
      }),
    ),
    ignoreCase: t.Optional(
      t.Boolean({
        description:
          'Specifies if prefix_match and full_path_match matches are case sensitive. The default value is false.',
      }),
    ),
    prefixMatch: t.Optional(
      t.String({
        description:
          'The HTTP request path value must begin with specified prefix_match. prefix_match must begin with a /. Only one of full_path_match, prefix_match, or regex_match should be used.',
      }),
    ),
    queryParameters: t.Optional(
      t.Array(HttpRouteQueryParameterMatchSchema, {
        description:
          'Specifies a list of query parameters to match against. ALL of the query parameters must be matched.',
      }),
    ),
    regexMatch: t.Optional(
      t.String({
        description:
          'The HTTP request path value must satisfy the regular expression specified by regex_match after removing any query parameters and anchor supplied with the original URL. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax Only one of full_path_match, prefix_match, or regex_match should be used.',
      }),
    ),
  },
  {
    description:
      'RouteMatch defines specifications used to match requests. If multiple match types are set, this RouteMatch will match if ALL type of matches are matched.',
  },
)

export const HttpRouteRouteRuleSchema = t.Object(
  {
    action: t.Optional(HttpRouteRouteActionSchema),
    matches: t.Optional(
      t.Array(HttpRouteRouteMatchSchema, {
        description:
          'A list of matches define conditions used for matching the rule against incoming HTTP requests. Each match is independent, i.e. this rule will be matched if ANY one of the matches is satisfied. If no matches field is specified, this rule will unconditionally match traffic. If a default rule is desired to be configured, add a rule with no matches specified to the end of the rules list.',
      }),
    ),
  },
  {
    description: 'Specifies how to match traffic and how to route traffic when traffic is matched.',
  },
)

export const HttpRouteSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    gateways: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Gateways defines a list of gateways this HttpRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
      }),
    ),
    hostnames: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Hostnames define a set of hosts that should match against the HTTP host header to select a HttpRoute to process the request. Hostname is the fully qualified domain name of a network host, as defined by RFC 1123 with the exception that: - IPs are not allowed. - A hostname may be prefixed with a wildcard label (*.). The wildcard label must appear by itself as the first label. Hostname can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.example.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. *.example.com). Note that as per RFC1035 and RFC1123, a label must consist of lower case alphanumeric characters or \'-\', and must start and end with an alphanumeric character. No other punctuation is allowed. The routes associated with a Mesh or Gateways must have unique hostnames. If you attempt to attach multiple routes with conflicting hostnames, the configuration will be rejected. For example, while it is acceptable for routes for the hostnames "*.foo.bar.com" and "*.bar.com" to be associated with the same Mesh (or Gateways under the same scope), it is not possible to associate two routes both with "*.bar.com" or both with "bar.com".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the HttpRoute resource.',
      }),
    ),
    meshes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Meshes defines a list of meshes this HttpRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the HttpRoute resource. It matches pattern `projects/*/locations/global/httpRoutes/http_route_name>`.',
      }),
    ),
    rules: t.Optional(
      t.Array(HttpRouteRouteRuleSchema, {
        description:
          'Required. Rules that define how traffic is routed and handled. Rules will be matched sequentially based on the RouteMatch specified for the rule.',
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Output only. Server-defined URL of this resource', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'HttpRoute is the resource defining how HTTP traffic should be routed by a Mesh or Gateway resource.',
  },
)

export const ListEndpointPoliciesResponseSchema = t.Object(
  {
    endpointPolicies: t.Optional(
      t.Array(EndpointPolicySchema, { description: 'List of EndpointPolicy resources.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListEndpointPolicies method.' },
)

export const ListGatewaysResponseSchema = t.Object(
  {
    gateways: t.Optional(t.Array(GatewaySchema, { description: 'List of Gateway resources.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListGateways method.' },
)

export const ListGrpcRoutesResponseSchema = t.Object(
  {
    grpcRoutes: t.Optional(
      t.Array(GrpcRouteSchema, { description: 'List of GrpcRoute resources.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListGrpcRoutes method.' },
)

export const ListHttpRoutesResponseSchema = t.Object(
  {
    httpRoutes: t.Optional(
      t.Array(HttpRouteSchema, { description: 'List of HttpRoute resources.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListHttpRoutes method.' },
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

export const MeshSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    interceptionPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Optional. If set to a valid TCP port (1-65535), instructs the SIDECAR proxy to listen on the specified port of localhost (127.0.0.1) address. The SIDECAR proxy will expect all traffic to be redirected to this port regardless of its actual ip:port destination. If unset, a port '15001' is used as the interception port. This will is applicable only for sidecar proxy deployments.",
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the Mesh resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the Mesh resource. It matches pattern `projects/*/locations/global/meshes/`.',
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Output only. Server-defined URL of this resource', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Mesh represents a logical configuration grouping for workload to workload communication within a service mesh. Routes that point to mesh dictate how requests are routed within this logical mesh boundary.',
  },
)

export const ListMeshesResponseSchema = t.Object(
  {
    meshes: t.Optional(t.Array(MeshSchema, { description: 'List of Mesh resources.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListMeshes method.' },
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

export const ServiceBindingSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the ServiceBinding resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the ServiceBinding resource. It matches pattern `projects/*/locations/global/serviceBindings/service_binding_name`.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Required. The full Service Directory Service name of the format projects/*/locations/*/namespaces/*/services/*',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'ServiceBinding is the resource that defines a Service Directory Service to be used in a BackendService resource.',
  },
)

export const ListServiceBindingsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    serviceBindings: t.Optional(
      t.Array(ServiceBindingSchema, { description: 'List of ServiceBinding resources.' }),
    ),
  },
  { description: 'Response returned by the ListServiceBindings method.' },
)

export const TcpRouteRouteDestinationSchema = t.Object(
  {
    serviceName: t.Optional(
      t.String({ description: 'Required. The URL of a BackendService to route traffic to.' }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
      }),
    ),
  },
  { description: 'Describe the destination for traffic to be routed to.' },
)

export const TcpRouteRouteActionSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(TcpRouteRouteDestinationSchema, {
        description:
          'Optional. The destination services to which traffic should be forwarded. At least one destination service is required.',
      }),
    ),
    originalDestination: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, Router will use the destination IP and port of the original connection as the destination of the request. Default is false.',
      }),
    ),
  },
  { description: 'The specifications for routing traffic and applying associated policies.' },
)

export const TcpRouteRouteMatchSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        description:
          'Required. Must be specified in the CIDR range format. A CIDR range consists of an IP Address and a prefix length to construct the subnet mask. By default, the prefix length is 32 (i.e. matches a single IP address). Only IPV4 addresses are supported. Examples: "10.0.0.1" - matches against this exact IP address. "10.0.0.0/8" - matches against any IP address within the 10.0.0.0 subnet and 255.255.255.0 mask. "0.0.0.0/0" - matches against any IP address\'.',
      }),
    ),
    port: t.Optional(
      t.String({ description: 'Required. Specifies the destination port to match against.' }),
    ),
  },
  {
    description:
      'RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
  },
)

export const TcpRouteRouteRuleSchema = t.Object(
  {
    action: t.Optional(TcpRouteRouteActionSchema),
    matches: t.Optional(
      t.Array(TcpRouteRouteMatchSchema, {
        description:
          'Optional. RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
      }),
    ),
  },
  {
    description: 'Specifies how to match traffic and how to route traffic when traffic is matched.',
  },
)

export const TcpRouteSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    gateways: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Gateways defines a list of gateways this TcpRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the TcpRoute resource.',
      }),
    ),
    meshes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Meshes defines a list of meshes this TcpRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the TcpRoute resource. It matches pattern `projects/*/locations/global/tcpRoutes/tcp_route_name>`.',
      }),
    ),
    rules: t.Optional(
      t.Array(TcpRouteRouteRuleSchema, {
        description:
          'Required. Rules that define how traffic is routed and handled. At least one RouteRule must be supplied. If there are multiple rules then the action taken will be the first rule to match.',
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Output only. Server-defined URL of this resource', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'TcpRoute is the resource defining how TCP traffic should be routed by a Mesh/Gateway resource.',
  },
)

export const ListTcpRoutesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    tcpRoutes: t.Optional(t.Array(TcpRouteSchema, { description: 'List of TcpRoute resources.' })),
  },
  { description: 'Response returned by the ListTcpRoutes method.' },
)

export const TlsRouteRouteDestinationSchema = t.Object(
  {
    serviceName: t.Optional(
      t.String({ description: 'Required. The URL of a BackendService to route traffic to.' }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Specifies the proportion of requests forwareded to the backend referenced by the service_name field. This is computed as: weight/Sum(weights in destinations) Weights in all destinations does not need to sum up to 100.',
      }),
    ),
  },
  { description: 'Describe the destination for traffic to be routed to.' },
)

export const TlsRouteRouteActionSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(TlsRouteRouteDestinationSchema, {
        description:
          'Required. The destination services to which traffic should be forwarded. At least one destination service is required.',
      }),
    ),
  },
  { description: 'The specifications for routing traffic and applying associated policies.' },
)

export const TlsRouteRouteMatchSchema = t.Object(
  {
    alpn: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. ALPN (Application-Layer Protocol Negotiation) to match against. Examples: "http/1.1", "h2". At least one of sni_host and alpn is required. Up to 5 alpns across all matches can be set.',
      }),
    ),
    sniHost: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. SNI (server name indicator) to match against. SNI will be matched against all wildcard domains, i.e. www.example.com will be first matched against www.example.com, then *.example.com, then *.com. Partial wildcards are not supported, and values like *w.example.com are invalid. At least one of sni_host and alpn is required. Up to 5 sni hosts across all matches can be set.',
      }),
    ),
  },
  {
    description:
      'RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "AND"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
  },
)

export const TlsRouteRouteRuleSchema = t.Object(
  {
    action: t.Optional(TlsRouteRouteActionSchema),
    matches: t.Optional(
      t.Array(TlsRouteRouteMatchSchema, {
        description:
          'Required. RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation.',
      }),
    ),
  },
  {
    description: 'Specifies how to match traffic and how to route traffic when traffic is matched.',
  },
)

export const TlsRouteSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. A free-text description of the resource. Max length 1024 characters.',
      }),
    ),
    gateways: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Gateways defines a list of gateways this TlsRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
      }),
    ),
    meshes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Meshes defines a list of meshes this TlsRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the TlsRoute resource. It matches pattern `projects/*/locations/global/tlsRoutes/tls_route_name>`.',
      }),
    ),
    rules: t.Optional(
      t.Array(TlsRouteRouteRuleSchema, {
        description:
          'Required. Rules that define how traffic is routed and handled. At least one RouteRule must be supplied. If there are multiple rules then the action taken will be the first rule to match.',
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Output only. Server-defined URL of this resource', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'TlsRoute defines how traffic should be routed based on SNI and other matching L3 attributes.',
  },
)

export const ListTlsRoutesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    tlsRoutes: t.Optional(t.Array(TlsRouteSchema, { description: 'List of TlsRoute resources.' })),
  },
  { description: 'Response returned by the ListTlsRoutes method.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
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
