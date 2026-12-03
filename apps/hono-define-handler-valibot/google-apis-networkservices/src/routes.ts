import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuditLogConfigSchema = v.pipe(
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

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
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

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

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

export const BindingSchema = v.pipe(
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
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const MetadataLabelsSchema = v.pipe(
  v.partial(
    v.object({
      labelName: v.pipe(
        v.string(),
        v.description('Required. Label name presented as key in xDS Node Metadata.'),
      ),
      labelValue: v.pipe(
        v.string(),
        v.description(
          'Required. Label value presented as value corresponding to the above key, in xDS Node Metadata.',
        ),
      ),
    }),
  ),
  v.description('Defines a name-pair value for a single label.'),
)

export type MetadataLabels = v.InferOutput<typeof MetadataLabelsSchema>

export const MetadataLabelMatcherSchema = v.pipe(
  v.partial(
    v.object({
      metadataLabelMatchCriteria: v.pipe(
        v.picklist(['METADATA_LABEL_MATCH_CRITERIA_UNSPECIFIED', 'MATCH_ANY', 'MATCH_ALL']),
        v.description(
          'Specifies how matching should be done. Supported values are: MATCH_ANY: At least one of the Labels specified in the matcher should match the metadata presented by xDS client. MATCH_ALL: The metadata presented by the xDS client should contain all of the labels specified here. The selection is determined based on the best match. For example, suppose there are three EndpointPolicy resources P1, P2 and P3 and if P1 has a the matcher as MATCH_ANY , P2 has MATCH_ALL , and P3 has MATCH_ALL . If a client with label connects, the config from P1 will be selected. If a client with label connects, the config from P2 will be selected. If a client with label connects, the config from P3 will be selected. If there is more than one best match, (for example, if a config P4 with selector exists and if a client with label connects), an error will be thrown.',
        ),
      ),
      metadataLabels: v.pipe(
        v.array(MetadataLabelsSchema),
        v.description(
          'The list of label value pairs that must match labels in the provided metadata based on filterMatchCriteria This list can have at most 64 entries. The list can be empty if the match criteria is MATCH_ANY, to specify a wildcard match (i.e this matches any client).',
        ),
      ),
    }),
  ),
  v.description('The matcher that is based on node metadata presented by xDS clients.'),
)

export type MetadataLabelMatcher = v.InferOutput<typeof MetadataLabelMatcherSchema>

export const EndpointMatcherSchema = v.pipe(
  v.partial(
    v.object({
      metadataLabelMatcher: v.pipe(
        MetadataLabelMatcherSchema,
        v.description('The matcher is based on node metadata presented by xDS clients.'),
      ),
    }),
  ),
  v.description(
    'A definition of a matcher that selects endpoints to which the policies should be applied.',
  ),
)

export type EndpointMatcher = v.InferOutput<typeof EndpointMatcherSchema>

export const TrafficPortSelectorSchema = v.pipe(
  v.partial(
    v.object({
      ports: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A list of ports. Can be port numbers or port range (example, [80-90] specifies all ports from 80 to 90, including 80 and 90) or named ports or * to specify all ports. If the list is empty, all ports are selected.',
        ),
      ),
    }),
  ),
  v.description('Specification of a port-based selector.'),
)

export type TrafficPortSelector = v.InferOutput<typeof TrafficPortSelectorSchema>

export const EndpointPolicySchema = v.pipe(
  v.partial(
    v.object({
      authorizationPolicy: v.pipe(
        v.string(),
        v.description(
          'Optional. This field specifies the URL of AuthorizationPolicy resource that applies authorization policies to the inbound traffic at the matched endpoints. Refer to Authorization. If this field is not specified, authorization is disabled(no authz checks) for this endpoint.',
        ),
      ),
      clientTlsPolicy: v.pipe(
        v.string(),
        v.description(
          'Optional. A URL referring to a ClientTlsPolicy resource. ClientTlsPolicy can be set to specify the authentication for traffic from the proxy to the actual endpoints. More specifically, it is applied to the outgoing traffic from the proxy to the endpoint. This is typically used for sidecar model where the proxy identifies itself as endpoint to the control plane, with the connection between sidecar and endpoint requiring authentication. If this field is not set, authentication is disabled(open). Applicable only when EndpointPolicyType is SIDECAR_PROXY.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      endpointMatcher: v.pipe(
        EndpointMatcherSchema,
        v.description(
          'Required. A matcher that selects endpoints to which the policies should be applied.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Set of label tags associated with the EndpointPolicy resource.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the EndpointPolicy resource. It matches pattern `projects/{project}/locations/global/endpointPolicies/{endpoint_policy}`.',
        ),
      ),
      serverTlsPolicy: v.pipe(
        v.string(),
        v.description(
          'Optional. A URL referring to ServerTlsPolicy resource. ServerTlsPolicy is used to determine the authentication policy to be applied to terminate the inbound traffic at the identified backends. If this field is not set, authentication is disabled(open) for this endpoint.',
        ),
      ),
      trafficPortSelector: v.pipe(
        TrafficPortSelectorSchema,
        v.description(
          'Optional. Port selector for the (matched) endpoints. If no port selector is provided, the matched config is applied to all ports.',
        ),
      ),
      type: v.pipe(
        v.picklist(['ENDPOINT_POLICY_TYPE_UNSPECIFIED', 'SIDECAR_PROXY', 'GRPC_SERVER']),
        v.description(
          'Required. The type of endpoint policy. This is primarily used to validate the configuration.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'EndpointPolicy is a resource that helps apply desired configuration on the endpoints that match specific criteria. For example, this resource can be used to apply "authentication config" an all endpoints that serve on port 8080.',
  ),
)

export type EndpointPolicy = v.InferOutput<typeof EndpointPolicySchema>

export const GatewaySchema = v.pipe(
  v.partial(
    v.object({
      addresses: v.pipe(
        v.array(v.string()),
        v.description(
          "Optional. Zero or one IPv4-address on which the Gateway will receive the traffic. When no address is provided, an IP from the subnetwork is allocated This field only applies to gateways of type 'SECURE_WEB_GATEWAY'. Gateways of type 'OPEN_MESH' listen on 0.0.0.0.",
        ),
      ),
      certificateUrls: v.pipe(
        v.array(v.string()),
        v.description(
          "Optional. A fully-qualified Certificates URL reference. The proxy presents a Certificate (selected based on SNI) when establishing a TLS connection. This feature only applies to gateways of type 'SECURE_WEB_GATEWAY'.",
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      gatewaySecurityPolicy: v.pipe(
        v.string(),
        v.description(
          "Optional. A fully-qualified GatewaySecurityPolicy URL reference. Defines how a server should apply security policy to inbound (VM to Proxy) initiated connections. For example: `projects/*/locations/*/gatewaySecurityPolicies/swg-policy`. This policy is specific to gateways of type 'SECURE_WEB_GATEWAY'.",
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Set of label tags associated with the Gateway resource.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the Gateway resource. It matches pattern `projects/*/locations/*/gateways/`.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          "Optional. The relative resource name identifying the VPC network that is using this configuration. For example: `projects/*/global/networks/network-1`. Currently, this field is specific to gateways of type 'SECURE_WEB_GATEWAY'.",
        ),
      ),
      ports: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          "Required. One or more port numbers (1-65535), on which the Gateway will receive traffic. The proxy binds to the specified ports. Gateways of type 'SECURE_WEB_GATEWAY' are limited to 1 port. Gateways of type 'OPEN_MESH' listen on 0.0.0.0 and support multiple ports.",
        ),
      ),
      scope: v.pipe(
        v.string(),
        v.description(
          'Optional. Scope determines how configuration across multiple Gateway instances are merged. The configuration for multiple Gateway instances with the same scope will be merged as presented as a single coniguration to the proxy/load balancer. Max length 64 characters. Scope should start with a letter and can only have letters, numbers, hyphens.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server-defined URL of this resource'),
        v.metadata({ readOnly: true }),
      ),
      serverTlsPolicy: v.pipe(
        v.string(),
        v.description(
          'Optional. A fully-qualified ServerTLSPolicy URL reference. Specifies how TLS traffic is terminated. If empty, TLS termination is disabled.',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Optional. The relative resource name identifying the subnetwork in which this SWG is allocated. For example: `projects/*/regions/us-central1/subnetworks/network-1` Currently, this field is specific to gateways of type \'SECURE_WEB_GATEWAY".',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'OPEN_MESH', 'SECURE_WEB_GATEWAY']),
        v.description(
          'Immutable. The type of the customer managed gateway. This field is required. If unspecified, an error is returned.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Gateway represents the configuration for a proxy, typically a load balancer. It captures the ip:port over which the services are exposed by the proxy, along with any policy configurations. Routes have reference to to Gateways to dictate how requests should be routed by this Gateway.',
  ),
)

export type Gateway = v.InferOutput<typeof GatewaySchema>

export const GrpcRouteDestinationSchema = v.pipe(
  v.partial(
    v.object({
      serviceName: v.pipe(
        v.string(),
        v.description(
          'Required. The URL of a destination service to which to route traffic. Must refer to either a BackendService or ServiceDirectoryService.',
        ),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
        ),
      ),
    }),
  ),
  v.description('The destination to which traffic will be routed.'),
)

export type GrpcRouteDestination = v.InferOutput<typeof GrpcRouteDestinationSchema>

export const GrpcRouteFaultInjectionPolicyAbortSchema = v.pipe(
  v.partial(
    v.object({
      httpStatus: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The HTTP status code used to abort the request. The value must be between 200 and 599 inclusive.',
        ),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage of traffic which will be aborted. The value must be between [0, 100]',
        ),
      ),
    }),
  ),
  v.description(
    'Specification of how client requests are aborted as part of fault injection before being sent to a destination.',
  ),
)

export type GrpcRouteFaultInjectionPolicyAbort = v.InferOutput<
  typeof GrpcRouteFaultInjectionPolicyAbortSchema
>

export const GrpcRouteFaultInjectionPolicyDelaySchema = v.pipe(
  v.partial(
    v.object({
      fixedDelay: v.pipe(
        v.string(),
        v.description('Specify a fixed delay before forwarding the request.'),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage of traffic on which delay will be injected. The value must be between [0, 100]',
        ),
      ),
    }),
  ),
  v.description(
    'Specification of how client requests are delayed as part of fault injection before being sent to a destination.',
  ),
)

export type GrpcRouteFaultInjectionPolicyDelay = v.InferOutput<
  typeof GrpcRouteFaultInjectionPolicyDelaySchema
>

export const GrpcRouteFaultInjectionPolicySchema = v.pipe(
  v.partial(
    v.object({
      abort: v.pipe(
        GrpcRouteFaultInjectionPolicyAbortSchema,
        v.description('The specification for aborting to client requests.'),
      ),
      delay: v.pipe(
        GrpcRouteFaultInjectionPolicyDelaySchema,
        v.description('The specification for injecting delay to client requests.'),
      ),
    }),
  ),
  v.description(
    'The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced on a percentage of requests before sending those requests to the destination service. Similarly requests from clients can be aborted by for a percentage of requests.',
  ),
)

export type GrpcRouteFaultInjectionPolicy = v.InferOutput<
  typeof GrpcRouteFaultInjectionPolicySchema
>

export const GrpcRouteRetryPolicySchema = v.pipe(
  v.partial(
    v.object({
      numRetries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'Specifies the allowed number of retries. This number must be > 0. If not specified, default to 1.',
        ),
      ),
      retryConditions: v.pipe(
        v.array(v.string()),
        v.description(
          '- connect-failure: Router will retry on failures connecting to Backend Services, for example due to connection timeouts. - refused-stream: Router will retry if the backend service resets the stream with a REFUSED_STREAM error code. This reset type indicates that it is safe to retry. - cancelled: Router will retry if the gRPC status code in the response header is set to cancelled - deadline-exceeded: Router will retry if the gRPC status code in the response header is set to deadline-exceeded - resource-exhausted: Router will retry if the gRPC status code in the response header is set to resource-exhausted - unavailable: Router will retry if the gRPC status code in the response header is set to unavailable',
        ),
      ),
    }),
  ),
  v.description('The specifications for retries.'),
)

export type GrpcRouteRetryPolicy = v.InferOutput<typeof GrpcRouteRetryPolicySchema>

export const GrpcRouteRouteActionSchema = v.pipe(
  v.partial(
    v.object({
      destinations: v.pipe(
        v.array(GrpcRouteDestinationSchema),
        v.description(
          'Optional. The destination services to which traffic should be forwarded. If multiple destinations are specified, traffic will be split between Backend Service(s) according to the weight field of these destinations.',
        ),
      ),
      faultInjectionPolicy: v.pipe(
        GrpcRouteFaultInjectionPolicySchema,
        v.description(
          'Optional. The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced on a percentage of requests before sending those requests to the destination service. Similarly requests from clients can be aborted by for a percentage of requests. timeout and retry_policy will be ignored by clients that are configured with a fault_injection_policy',
        ),
      ),
      retryPolicy: v.pipe(
        GrpcRouteRetryPolicySchema,
        v.description('Optional. Specifies the retry policy associated with this route.'),
      ),
      timeout: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the timeout for selected route. Timeout is computed from the time the request has been fully processed (i.e. end of stream) up until the response has been completely processed. Timeout includes all retries.',
        ),
      ),
    }),
  ),
  v.description('Specifies how to route matched traffic.'),
)

export type GrpcRouteRouteAction = v.InferOutput<typeof GrpcRouteRouteActionSchema>

export const GrpcRouteHeaderMatchSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Required. The key of the header.')),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'EXACT', 'REGULAR_EXPRESSION']),
        v.description(
          'Optional. Specifies how to match against the value of the header. If not specified, a default value of EXACT is used.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Required. The value of the header.')),
    }),
  ),
  v.description('A match against a collection of headers.'),
)

export type GrpcRouteHeaderMatch = v.InferOutput<typeof GrpcRouteHeaderMatchSchema>

export const GrpcRouteMethodMatchSchema = v.pipe(
  v.partial(
    v.object({
      caseSensitive: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Specifies that matches are case sensitive. The default value is true. case_sensitive must not be used with a type of REGULAR_EXPRESSION.',
        ),
      ),
      grpcMethod: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the method to match against. If unspecified, will match all methods.',
        ),
      ),
      grpcService: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the service to match against. If unspecified, will match all services.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'EXACT', 'REGULAR_EXPRESSION']),
        v.description(
          'Optional. Specifies how to match against the name. If not specified, a default value of "EXACT" is used.',
        ),
      ),
    }),
  ),
  v.description('Specifies a match against a method.'),
)

export type GrpcRouteMethodMatch = v.InferOutput<typeof GrpcRouteMethodMatchSchema>

export const GrpcRouteRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.pipe(
        v.array(GrpcRouteHeaderMatchSchema),
        v.description('Optional. Specifies a collection of headers to match.'),
      ),
      method: v.pipe(
        GrpcRouteMethodMatchSchema,
        v.description(
          'Optional. A gRPC method to match against. If this field is empty or omitted, will match all methods.',
        ),
      ),
    }),
  ),
  v.description(
    'Criteria for matching traffic. A RouteMatch will be considered to match when all supplied fields match.',
  ),
)

export type GrpcRouteRouteMatch = v.InferOutput<typeof GrpcRouteRouteMatchSchema>

export const GrpcRouteRouteRuleSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        GrpcRouteRouteActionSchema,
        v.description(
          'Required. A detailed rule defining how to route traffic. This field is required.',
        ),
      ),
      matches: v.pipe(
        v.array(GrpcRouteRouteMatchSchema),
        v.description(
          'Optional. Matches define conditions used for matching the rule against incoming gRPC requests. Each match is independent, i.e. this rule will be matched if ANY one of the matches is satisfied. If no matches field is specified, this rule will unconditionally match traffic.',
        ),
      ),
    }),
  ),
  v.description('Describes how to route traffic.'),
)

export type GrpcRouteRouteRule = v.InferOutput<typeof GrpcRouteRouteRuleSchema>

export const GrpcRouteSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      gateways: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Gateways defines a list of gateways this GrpcRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
        ),
      ),
      hostnames: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Service hostnames with an optional port for which this route describes traffic. Format: [:] Hostname is the fully qualified domain name of a network host. This matches the RFC 1123 definition of a hostname with 2 notable exceptions: - IPs are not allowed. - A hostname may be prefixed with a wildcard label (*.). The wildcard label must appear by itself as the first label. Hostname can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.example.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. *.example.com). Note that as per RFC1035 and RFC1123, a label must consist of lower case alphanumeric characters or \'-\', and must start and end with an alphanumeric character. No other punctuation is allowed. The routes associated with a Mesh or Gateway must have unique hostnames. If you attempt to attach multiple routes with conflicting hostnames, the configuration will be rejected. For example, while it is acceptable for routes for the hostnames "*.foo.bar.com" and "*.bar.com" to be associated with the same route, it is not possible to associate two routes both with "*.bar.com" or both with "bar.com". If a port is specified, then gRPC clients must use the channel URI with the port to match this rule (i.e. "xds:///service:123"), otherwise they must supply the URI without a port (i.e. "xds:///service").',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Set of label tags associated with the GrpcRoute resource.'),
      ),
      meshes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Meshes defines a list of meshes this GrpcRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the GrpcRoute resource. It matches pattern `projects/*/locations/global/grpcRoutes/`',
        ),
      ),
      rules: v.pipe(
        v.array(GrpcRouteRouteRuleSchema),
        v.description(
          'Required. A list of detailed rules defining how to route traffic. Within a single GrpcRoute, the GrpcRoute.RouteAction associated with the first matching GrpcRoute.RouteRule will be executed. At least one rule must be supplied.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server-defined URL of this resource'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'GrpcRoute is the resource defining how gRPC traffic routed by a Mesh or Gateway resource is routed.',
  ),
)

export type GrpcRoute = v.InferOutput<typeof GrpcRouteSchema>

export const HttpRouteCorsPolicySchema = v.pipe(
  v.partial(
    v.object({
      allowCredentials: v.pipe(
        v.boolean(),
        v.description(
          'In response to a preflight request, setting this to true indicates that the actual request can include user credentials. This translates to the Access-Control-Allow-Credentials header. Default value is false.',
        ),
      ),
      allowHeaders: v.pipe(
        v.array(v.string()),
        v.description('Specifies the content for Access-Control-Allow-Headers header.'),
      ),
      allowMethods: v.pipe(
        v.array(v.string()),
        v.description('Specifies the content for Access-Control-Allow-Methods header.'),
      ),
      allowOriginRegexes: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the regular expression patterns that match allowed origins. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax.',
        ),
      ),
      allowOrigins: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the list of origins that will be allowed to do CORS requests. An origin is allowed if it matches either an item in allow_origins or an item in allow_origin_regexes.',
        ),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'If true, the CORS policy is disabled. The default value is false, which indicates that the CORS policy is in effect.',
        ),
      ),
      exposeHeaders: v.pipe(
        v.array(v.string()),
        v.description('Specifies the content for Access-Control-Expose-Headers header.'),
      ),
      maxAge: v.pipe(
        v.string(),
        v.description(
          'Specifies how long result of a preflight request can be cached in seconds. This translates to the Access-Control-Max-Age header.',
        ),
      ),
    }),
  ),
  v.description('The Specification for allowing client side cross-origin requests.'),
)

export type HttpRouteCorsPolicy = v.InferOutput<typeof HttpRouteCorsPolicySchema>

export const HttpRouteDestinationSchema = v.pipe(
  v.partial(
    v.object({
      serviceName: v.pipe(
        v.string(),
        v.description('The URL of a BackendService to route traffic to.'),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
        ),
      ),
    }),
  ),
  v.description('Specifications of a destination to which the request should be routed to.'),
)

export type HttpRouteDestination = v.InferOutput<typeof HttpRouteDestinationSchema>

export const HttpRouteFaultInjectionPolicyAbortSchema = v.pipe(
  v.partial(
    v.object({
      httpStatus: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The HTTP status code used to abort the request. The value must be between 200 and 599 inclusive.',
        ),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage of traffic which will be aborted. The value must be between [0, 100]',
        ),
      ),
    }),
  ),
  v.description(
    'Specification of how client requests are aborted as part of fault injection before being sent to a destination.',
  ),
)

export type HttpRouteFaultInjectionPolicyAbort = v.InferOutput<
  typeof HttpRouteFaultInjectionPolicyAbortSchema
>

export const HttpRouteFaultInjectionPolicyDelaySchema = v.pipe(
  v.partial(
    v.object({
      fixedDelay: v.pipe(
        v.string(),
        v.description('Specify a fixed delay before forwarding the request.'),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage of traffic on which delay will be injected. The value must be between [0, 100]',
        ),
      ),
    }),
  ),
  v.description(
    'Specification of how client requests are delayed as part of fault injection before being sent to a destination.',
  ),
)

export type HttpRouteFaultInjectionPolicyDelay = v.InferOutput<
  typeof HttpRouteFaultInjectionPolicyDelaySchema
>

export const HttpRouteFaultInjectionPolicySchema = v.pipe(
  v.partial(
    v.object({
      abort: v.pipe(
        HttpRouteFaultInjectionPolicyAbortSchema,
        v.description('The specification for aborting to client requests.'),
      ),
      delay: v.pipe(
        HttpRouteFaultInjectionPolicyDelaySchema,
        v.description('The specification for injecting delay to client requests.'),
      ),
    }),
  ),
  v.description(
    'The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced by client proxy on a percentage of requests before sending those requests to the destination service. Similarly requests can be aborted by client proxy for a percentage of requests.',
  ),
)

export type HttpRouteFaultInjectionPolicy = v.InferOutput<
  typeof HttpRouteFaultInjectionPolicySchema
>

export const HttpRouteRedirectSchema = v.pipe(
  v.partial(
    v.object({
      hostRedirect: v.pipe(
        v.string(),
        v.description(
          'The host that will be used in the redirect response instead of the one that was supplied in the request.',
        ),
      ),
      httpsRedirect: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the URL scheme in the redirected request is set to https. If set to false, the URL scheme of the redirected request will remain the same as that of the request. The default is set to false.',
        ),
      ),
      pathRedirect: v.pipe(
        v.string(),
        v.description(
          'The path that will be used in the redirect response instead of the one that was supplied in the request. path_redirect can not be supplied together with prefix_redirect. Supply one alone or neither. If neither is supplied, the path of the original request will be used for the redirect.',
        ),
      ),
      portRedirect: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The port that will be used in the redirected request instead of the one that was supplied in the request.',
        ),
      ),
      prefixRewrite: v.pipe(
        v.string(),
        v.description(
          'Indicates that during redirection, the matched prefix (or path) should be swapped with this value. This option allows URLs be dynamically created based on the request.',
        ),
      ),
      responseCode: v.pipe(
        v.picklist([
          'RESPONSE_CODE_UNSPECIFIED',
          'MOVED_PERMANENTLY_DEFAULT',
          'FOUND',
          'SEE_OTHER',
          'TEMPORARY_REDIRECT',
          'PERMANENT_REDIRECT',
        ]),
        v.description('The HTTP Status code to use for the redirect.'),
      ),
      stripQuery: v.pipe(
        v.boolean(),
        v.description(
          'if set to true, any accompanying query portion of the original URL is removed prior to redirecting the request. If set to false, the query portion of the original URL is retained. The default is set to false.',
        ),
      ),
    }),
  ),
  v.description('The specification for redirecting traffic.'),
)

export type HttpRouteRedirect = v.InferOutput<typeof HttpRouteRedirectSchema>

export const HttpRouteHeaderModifierSchema = v.pipe(
  v.partial(
    v.object({
      add: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Add the headers with given map where key is the name of the header, value is the value of the header.',
        ),
      ),
      remove: v.pipe(
        v.array(v.string()),
        v.description('Remove headers (matching by header names) specified in the list.'),
      ),
      set: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Completely overwrite/replace the headers with given map where key is the name of the header, value is the value of the header.',
        ),
      ),
    }),
  ),
  v.description('The specification for modifying HTTP header in HTTP request and HTTP response.'),
)

export type HttpRouteHeaderModifier = v.InferOutput<typeof HttpRouteHeaderModifierSchema>

export const HttpRouteRequestMirrorPolicySchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(
        HttpRouteDestinationSchema,
        v.description(
          'The destination the requests will be mirrored to. The weight of the destination will be ignored.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the policy on how requests are shadowed to a separate mirrored destination service. The proxy does not wait for responses from the shadow service. Prior to sending traffic to the shadow service, the host/authority header is suffixed with -shadow.',
  ),
)

export type HttpRouteRequestMirrorPolicy = v.InferOutput<typeof HttpRouteRequestMirrorPolicySchema>

export const HttpRouteRetryPolicySchema = v.pipe(
  v.partial(
    v.object({
      numRetries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the allowed number of retries. This number must be > 0. If not specified, default to 1.',
        ),
      ),
      perTryTimeout: v.pipe(
        v.string(),
        v.description('Specifies a non-zero timeout per retry attempt.'),
      ),
      retryConditions: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies one or more conditions when this retry policy applies. Valid values are: 5xx: Proxy will attempt a retry if the destination service responds with any 5xx response code, of if the destination service does not respond at all, example: disconnect, reset, read timeout, connection failure and refused streams. gateway-error: Similar to 5xx, but only applies to response codes 502, 503, 504. reset: Proxy will attempt a retry if the destination service does not respond at all (disconnect/reset/read timeout) connect-failure: Proxy will retry on failures connecting to destination for example due to connection timeouts. retriable-4xx: Proxy will retry fro retriable 4xx response codes. Currently the only retriable error supported is 409. refused-stream: Proxy will retry if the destination resets the stream with a REFUSED_STREAM error code. This reset type indicates that it is safe to retry.',
        ),
      ),
    }),
  ),
  v.description('The specifications for retries.'),
)

export type HttpRouteRetryPolicy = v.InferOutput<typeof HttpRouteRetryPolicySchema>

export const HttpRouteURLRewriteSchema = v.pipe(
  v.partial(
    v.object({
      hostRewrite: v.pipe(
        v.string(),
        v.description(
          'Prior to forwarding the request to the selected destination, the requests host header is replaced by this value.',
        ),
      ),
      pathPrefixRewrite: v.pipe(
        v.string(),
        v.description(
          'Prior to forwarding the request to the selected destination, the matching portion of the requests path is replaced by this value.',
        ),
      ),
    }),
  ),
  v.description(
    'The specification for modifying the URL of the request, prior to forwarding the request to the destination.',
  ),
)

export type HttpRouteURLRewrite = v.InferOutput<typeof HttpRouteURLRewriteSchema>

export const HttpRouteRouteActionSchema = v.pipe(
  v.partial(
    v.object({
      corsPolicy: v.pipe(
        HttpRouteCorsPolicySchema,
        v.description('The specification for allowing client side cross-origin requests.'),
      ),
      destinations: v.pipe(
        v.array(HttpRouteDestinationSchema),
        v.description('The destination to which traffic should be forwarded.'),
      ),
      faultInjectionPolicy: v.pipe(
        HttpRouteFaultInjectionPolicySchema,
        v.description(
          'The specification for fault injection introduced into traffic to test the resiliency of clients to backend service failure. As part of fault injection, when clients send requests to a backend service, delays can be introduced on a percentage of requests before sending those requests to the backend service. Similarly requests from clients can be aborted for a percentage of requests. timeout and retry_policy will be ignored by clients that are configured with a fault_injection_policy',
        ),
      ),
      redirect: v.pipe(
        HttpRouteRedirectSchema,
        v.description('If set, the request is directed as configured by this field.'),
      ),
      requestHeaderModifier: v.pipe(
        HttpRouteHeaderModifierSchema,
        v.description(
          'The specification for modifying the headers of a matching request prior to delivery of the request to the destination.',
        ),
      ),
      requestMirrorPolicy: v.pipe(
        HttpRouteRequestMirrorPolicySchema,
        v.description(
          'Specifies the policy on how requests intended for the routes destination are shadowed to a separate mirrored destination. Proxy will not wait for the shadow destination to respond before returning the response. Prior to sending traffic to the shadow service, the host/authority header is suffixed with -shadow.',
        ),
      ),
      responseHeaderModifier: v.pipe(
        HttpRouteHeaderModifierSchema,
        v.description(
          'The specification for modifying the headers of a response prior to sending the response back to the client.',
        ),
      ),
      retryPolicy: v.pipe(
        HttpRouteRetryPolicySchema,
        v.description('Specifies the retry policy associated with this route.'),
      ),
      timeout: v.pipe(
        v.string(),
        v.description(
          'Specifies the timeout for selected route. Timeout is computed from the time the request has been fully processed (i.e. end of stream) up until the response has been completely processed. Timeout includes all retries.',
        ),
      ),
      urlRewrite: v.pipe(
        HttpRouteURLRewriteSchema,
        v.description(
          'The specification for rewrite URL before forwarding requests to the destination.',
        ),
      ),
    }),
  ),
  v.description('The specifications for routing traffic and applying associated policies.'),
)

export type HttpRouteRouteAction = v.InferOutput<typeof HttpRouteRouteActionSchema>

export const HttpRouteHeaderMatchIntegerRangeSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('End of the range (exclusive)'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Start of the range (inclusive)'),
      ),
    }),
  ),
  v.description('Represents an integer value range.'),
)

export type HttpRouteHeaderMatchIntegerRange = v.InferOutput<
  typeof HttpRouteHeaderMatchIntegerRangeSchema
>

export const HttpRouteHeaderMatchSchema = v.pipe(
  v.partial(
    v.object({
      exactMatch: v.pipe(
        v.string(),
        v.description('The value of the header should match exactly the content of exact_match.'),
      ),
      header: v.pipe(v.string(), v.description('The name of the HTTP header to match against.')),
      invertMatch: v.pipe(
        v.boolean(),
        v.description(
          'If specified, the match result will be inverted before checking. Default value is set to false.',
        ),
      ),
      prefixMatch: v.pipe(
        v.string(),
        v.description('The value of the header must start with the contents of prefix_match.'),
      ),
      presentMatch: v.pipe(
        v.boolean(),
        v.description(
          'A header with header_name must exist. The match takes place whether or not the header has a value.',
        ),
      ),
      rangeMatch: v.pipe(
        HttpRouteHeaderMatchIntegerRangeSchema,
        v.description(
          'If specified, the rule will match if the request header value is within the range.',
        ),
      ),
      regexMatch: v.pipe(
        v.string(),
        v.description(
          'The value of the header must match the regular expression specified in regex_match. For regular expression grammar, please see: https://github.com/google/re2/wiki/Syntax',
        ),
      ),
      suffixMatch: v.pipe(
        v.string(),
        v.description('The value of the header must end with the contents of suffix_match.'),
      ),
    }),
  ),
  v.description('Specifies how to select a route rule based on HTTP request headers.'),
)

export type HttpRouteHeaderMatch = v.InferOutput<typeof HttpRouteHeaderMatchSchema>

export const HttpRouteQueryParameterMatchSchema = v.pipe(
  v.partial(
    v.object({
      exactMatch: v.pipe(
        v.string(),
        v.description(
          'The value of the query parameter must exactly match the contents of exact_match. Only one of exact_match, regex_match, or present_match must be set.',
        ),
      ),
      presentMatch: v.pipe(
        v.boolean(),
        v.description(
          'Specifies that the QueryParameterMatcher matches if request contains query parameter, irrespective of whether the parameter has a value or not. Only one of exact_match, regex_match, or present_match must be set.',
        ),
      ),
      queryParameter: v.pipe(
        v.string(),
        v.description('The name of the query parameter to match.'),
      ),
      regexMatch: v.pipe(
        v.string(),
        v.description(
          'The value of the query parameter must match the regular expression specified by regex_match. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax Only one of exact_match, regex_match, or present_match must be set.',
        ),
      ),
    }),
  ),
  v.description('Specifications to match a query parameter in the request.'),
)

export type HttpRouteQueryParameterMatch = v.InferOutput<typeof HttpRouteQueryParameterMatchSchema>

export const HttpRouteRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      fullPathMatch: v.pipe(
        v.string(),
        v.description(
          'The HTTP request path value should exactly match this value. Only one of full_path_match, prefix_match, or regex_match should be used.',
        ),
      ),
      headers: v.pipe(
        v.array(HttpRouteHeaderMatchSchema),
        v.description(
          'Specifies a list of HTTP request headers to match against. ALL of the supplied headers must be matched.',
        ),
      ),
      ignoreCase: v.pipe(
        v.boolean(),
        v.description(
          'Specifies if prefix_match and full_path_match matches are case sensitive. The default value is false.',
        ),
      ),
      prefixMatch: v.pipe(
        v.string(),
        v.description(
          'The HTTP request path value must begin with specified prefix_match. prefix_match must begin with a /. Only one of full_path_match, prefix_match, or regex_match should be used.',
        ),
      ),
      queryParameters: v.pipe(
        v.array(HttpRouteQueryParameterMatchSchema),
        v.description(
          'Specifies a list of query parameters to match against. ALL of the query parameters must be matched.',
        ),
      ),
      regexMatch: v.pipe(
        v.string(),
        v.description(
          'The HTTP request path value must satisfy the regular expression specified by regex_match after removing any query parameters and anchor supplied with the original URL. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax Only one of full_path_match, prefix_match, or regex_match should be used.',
        ),
      ),
    }),
  ),
  v.description(
    'RouteMatch defines specifications used to match requests. If multiple match types are set, this RouteMatch will match if ALL type of matches are matched.',
  ),
)

export type HttpRouteRouteMatch = v.InferOutput<typeof HttpRouteRouteMatchSchema>

export const HttpRouteRouteRuleSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        HttpRouteRouteActionSchema,
        v.description('The detailed rule defining how to route matched traffic.'),
      ),
      matches: v.pipe(
        v.array(HttpRouteRouteMatchSchema),
        v.description(
          'A list of matches define conditions used for matching the rule against incoming HTTP requests. Each match is independent, i.e. this rule will be matched if ANY one of the matches is satisfied. If no matches field is specified, this rule will unconditionally match traffic. If a default rule is desired to be configured, add a rule with no matches specified to the end of the rules list.',
        ),
      ),
    }),
  ),
  v.description('Specifies how to match traffic and how to route traffic when traffic is matched.'),
)

export type HttpRouteRouteRule = v.InferOutput<typeof HttpRouteRouteRuleSchema>

export const HttpRouteSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      gateways: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Gateways defines a list of gateways this HttpRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
        ),
      ),
      hostnames: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Hostnames define a set of hosts that should match against the HTTP host header to select a HttpRoute to process the request. Hostname is the fully qualified domain name of a network host, as defined by RFC 1123 with the exception that: - IPs are not allowed. - A hostname may be prefixed with a wildcard label (*.). The wildcard label must appear by itself as the first label. Hostname can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.example.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. *.example.com). Note that as per RFC1035 and RFC1123, a label must consist of lower case alphanumeric characters or \'-\', and must start and end with an alphanumeric character. No other punctuation is allowed. The routes associated with a Mesh or Gateways must have unique hostnames. If you attempt to attach multiple routes with conflicting hostnames, the configuration will be rejected. For example, while it is acceptable for routes for the hostnames "*.foo.bar.com" and "*.bar.com" to be associated with the same Mesh (or Gateways under the same scope), it is not possible to associate two routes both with "*.bar.com" or both with "bar.com".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Set of label tags associated with the HttpRoute resource.'),
      ),
      meshes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Meshes defines a list of meshes this HttpRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the HttpRoute resource. It matches pattern `projects/*/locations/global/httpRoutes/http_route_name>`.',
        ),
      ),
      rules: v.pipe(
        v.array(HttpRouteRouteRuleSchema),
        v.description(
          'Required. Rules that define how traffic is routed and handled. Rules will be matched sequentially based on the RouteMatch specified for the rule.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server-defined URL of this resource'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'HttpRoute is the resource defining how HTTP traffic should be routed by a Mesh or Gateway resource.',
  ),
)

export type HttpRoute = v.InferOutput<typeof HttpRouteSchema>

export const ListEndpointPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      endpointPolicies: v.pipe(
        v.array(EndpointPolicySchema),
        v.description('List of EndpointPolicy resources.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
    }),
  ),
  v.description('Response returned by the ListEndpointPolicies method.'),
)

export type ListEndpointPoliciesResponse = v.InferOutput<typeof ListEndpointPoliciesResponseSchema>

export const ListGatewaysResponseSchema = v.pipe(
  v.partial(
    v.object({
      gateways: v.pipe(v.array(GatewaySchema), v.description('List of Gateway resources.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
    }),
  ),
  v.description('Response returned by the ListGateways method.'),
)

export type ListGatewaysResponse = v.InferOutput<typeof ListGatewaysResponseSchema>

export const ListGrpcRoutesResponseSchema = v.pipe(
  v.partial(
    v.object({
      grpcRoutes: v.pipe(v.array(GrpcRouteSchema), v.description('List of GrpcRoute resources.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
    }),
  ),
  v.description('Response returned by the ListGrpcRoutes method.'),
)

export type ListGrpcRoutesResponse = v.InferOutput<typeof ListGrpcRoutesResponseSchema>

export const ListHttpRoutesResponseSchema = v.pipe(
  v.partial(
    v.object({
      httpRoutes: v.pipe(v.array(HttpRouteSchema), v.description('List of HttpRoute resources.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
    }),
  ),
  v.description('Response returned by the ListHttpRoutes method.'),
)

export type ListHttpRoutesResponse = v.InferOutput<typeof ListHttpRoutesResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const MeshSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      interceptionPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Optional. If set to a valid TCP port (1-65535), instructs the SIDECAR proxy to listen on the specified port of localhost (127.0.0.1) address. The SIDECAR proxy will expect all traffic to be redirected to this port regardless of its actual ip:port destination. If unset, a port '15001' is used as the interception port. This will is applicable only for sidecar proxy deployments.",
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Set of label tags associated with the Mesh resource.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the Mesh resource. It matches pattern `projects/*/locations/global/meshes/`.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server-defined URL of this resource'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Mesh represents a logical configuration grouping for workload to workload communication within a service mesh. Routes that point to mesh dictate how requests are routed within this logical mesh boundary.',
  ),
)

export type Mesh = v.InferOutput<typeof MeshSchema>

export const ListMeshesResponseSchema = v.pipe(
  v.partial(
    v.object({
      meshes: v.pipe(v.array(MeshSchema), v.description('List of Mesh resources.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
    }),
  ),
  v.description('Response returned by the ListMeshes method.'),
)

export type ListMeshesResponse = v.InferOutput<typeof ListMeshesResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const ServiceBindingSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Set of label tags associated with the ServiceBinding resource.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the ServiceBinding resource. It matches pattern `projects/*/locations/global/serviceBindings/service_binding_name`.',
        ),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Required. The full Service Directory Service name of the format projects/*/locations/*/namespaces/*/services/*',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'ServiceBinding is the resource that defines a Service Directory Service to be used in a BackendService resource.',
  ),
)

export type ServiceBinding = v.InferOutput<typeof ServiceBindingSchema>

export const ListServiceBindingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      serviceBindings: v.pipe(
        v.array(ServiceBindingSchema),
        v.description('List of ServiceBinding resources.'),
      ),
    }),
  ),
  v.description('Response returned by the ListServiceBindings method.'),
)

export type ListServiceBindingsResponse = v.InferOutput<typeof ListServiceBindingsResponseSchema>

export const TcpRouteRouteDestinationSchema = v.pipe(
  v.partial(
    v.object({
      serviceName: v.pipe(
        v.string(),
        v.description('Required. The URL of a BackendService to route traffic to.'),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
        ),
      ),
    }),
  ),
  v.description('Describe the destination for traffic to be routed to.'),
)

export type TcpRouteRouteDestination = v.InferOutput<typeof TcpRouteRouteDestinationSchema>

export const TcpRouteRouteActionSchema = v.pipe(
  v.partial(
    v.object({
      destinations: v.pipe(
        v.array(TcpRouteRouteDestinationSchema),
        v.description(
          'Optional. The destination services to which traffic should be forwarded. At least one destination service is required.',
        ),
      ),
      originalDestination: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If true, Router will use the destination IP and port of the original connection as the destination of the request. Default is false.',
        ),
      ),
    }),
  ),
  v.description('The specifications for routing traffic and applying associated policies.'),
)

export type TcpRouteRouteAction = v.InferOutput<typeof TcpRouteRouteActionSchema>

export const TcpRouteRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.string(),
        v.description(
          'Required. Must be specified in the CIDR range format. A CIDR range consists of an IP Address and a prefix length to construct the subnet mask. By default, the prefix length is 32 (i.e. matches a single IP address). Only IPV4 addresses are supported. Examples: "10.0.0.1" - matches against this exact IP address. "10.0.0.0/8" - matches against any IP address within the 10.0.0.0 subnet and 255.255.255.0 mask. "0.0.0.0/0" - matches against any IP address\'.',
        ),
      ),
      port: v.pipe(
        v.string(),
        v.description('Required. Specifies the destination port to match against.'),
      ),
    }),
  ),
  v.description(
    'RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
  ),
)

export type TcpRouteRouteMatch = v.InferOutput<typeof TcpRouteRouteMatchSchema>

export const TcpRouteRouteRuleSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        TcpRouteRouteActionSchema,
        v.description('Required. The detailed rule defining how to route matched traffic.'),
      ),
      matches: v.pipe(
        v.array(TcpRouteRouteMatchSchema),
        v.description(
          'Optional. RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
        ),
      ),
    }),
  ),
  v.description('Specifies how to match traffic and how to route traffic when traffic is matched.'),
)

export type TcpRouteRouteRule = v.InferOutput<typeof TcpRouteRouteRuleSchema>

export const TcpRouteSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      gateways: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Gateways defines a list of gateways this TcpRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Set of label tags associated with the TcpRoute resource.'),
      ),
      meshes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Meshes defines a list of meshes this TcpRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the TcpRoute resource. It matches pattern `projects/*/locations/global/tcpRoutes/tcp_route_name>`.',
        ),
      ),
      rules: v.pipe(
        v.array(TcpRouteRouteRuleSchema),
        v.description(
          'Required. Rules that define how traffic is routed and handled. At least one RouteRule must be supplied. If there are multiple rules then the action taken will be the first rule to match.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server-defined URL of this resource'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'TcpRoute is the resource defining how TCP traffic should be routed by a Mesh/Gateway resource.',
  ),
)

export type TcpRoute = v.InferOutput<typeof TcpRouteSchema>

export const ListTcpRoutesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      tcpRoutes: v.pipe(v.array(TcpRouteSchema), v.description('List of TcpRoute resources.')),
    }),
  ),
  v.description('Response returned by the ListTcpRoutes method.'),
)

export type ListTcpRoutesResponse = v.InferOutput<typeof ListTcpRoutesResponseSchema>

export const TlsRouteRouteDestinationSchema = v.pipe(
  v.partial(
    v.object({
      serviceName: v.pipe(
        v.string(),
        v.description('Required. The URL of a BackendService to route traffic to.'),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Specifies the proportion of requests forwareded to the backend referenced by the service_name field. This is computed as: weight/Sum(weights in destinations) Weights in all destinations does not need to sum up to 100.',
        ),
      ),
    }),
  ),
  v.description('Describe the destination for traffic to be routed to.'),
)

export type TlsRouteRouteDestination = v.InferOutput<typeof TlsRouteRouteDestinationSchema>

export const TlsRouteRouteActionSchema = v.pipe(
  v.partial(
    v.object({
      destinations: v.pipe(
        v.array(TlsRouteRouteDestinationSchema),
        v.description(
          'Required. The destination services to which traffic should be forwarded. At least one destination service is required.',
        ),
      ),
    }),
  ),
  v.description('The specifications for routing traffic and applying associated policies.'),
)

export type TlsRouteRouteAction = v.InferOutput<typeof TlsRouteRouteActionSchema>

export const TlsRouteRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      alpn: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. ALPN (Application-Layer Protocol Negotiation) to match against. Examples: "http/1.1", "h2". At least one of sni_host and alpn is required. Up to 5 alpns across all matches can be set.',
        ),
      ),
      sniHost: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. SNI (server name indicator) to match against. SNI will be matched against all wildcard domains, i.e. www.example.com will be first matched against www.example.com, then *.example.com, then *.com. Partial wildcards are not supported, and values like *w.example.com are invalid. At least one of sni_host and alpn is required. Up to 5 sni hosts across all matches can be set.',
        ),
      ),
    }),
  ),
  v.description(
    'RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "AND"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
  ),
)

export type TlsRouteRouteMatch = v.InferOutput<typeof TlsRouteRouteMatchSchema>

export const TlsRouteRouteRuleSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        TlsRouteRouteActionSchema,
        v.description('Required. The detailed rule defining how to route matched traffic.'),
      ),
      matches: v.pipe(
        v.array(TlsRouteRouteMatchSchema),
        v.description(
          'Required. RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation.',
        ),
      ),
    }),
  ),
  v.description('Specifies how to match traffic and how to route traffic when traffic is matched.'),
)

export type TlsRouteRouteRule = v.InferOutput<typeof TlsRouteRouteRuleSchema>

export const TlsRouteSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. A free-text description of the resource. Max length 1024 characters.',
        ),
      ),
      gateways: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Gateways defines a list of gateways this TlsRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
        ),
      ),
      meshes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Meshes defines a list of meshes this TlsRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the TlsRoute resource. It matches pattern `projects/*/locations/global/tlsRoutes/tls_route_name>`.',
        ),
      ),
      rules: v.pipe(
        v.array(TlsRouteRouteRuleSchema),
        v.description(
          'Required. Rules that define how traffic is routed and handled. At least one RouteRule must be supplied. If there are multiple rules then the action taken will be the first rule to match.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server-defined URL of this resource'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'TlsRoute defines how traffic should be routed based on SNI and other matching L3 attributes.',
  ),
)

export type TlsRoute = v.InferOutput<typeof TlsRouteSchema>

export const ListTlsRoutesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      tlsRoutes: v.pipe(v.array(TlsRouteSchema), v.description('List of TlsRoute resources.')),
    }),
  ),
  v.description('Response returned by the ListTlsRoutes method.'),
)

export type ListTlsRoutesResponse = v.InferOutput<typeof ListTlsRoutesResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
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
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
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

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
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

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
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

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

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
  param: v.object({ name: v.string() }),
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
  response: TlsRouteSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  response: OperationSchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: TlsRouteSchema,
  response: OperationSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
      filter: v.string(),
      pageSize: v.pipe(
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
  response: ListLocationsResponseSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
      filter: v.string(),
      pageSize: v.pipe(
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
  response: ListOperationsResponseSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1beta1ParentEndpointPoliciesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListEndpointPoliciesResponseSchema,
})

export const postV1beta1ParentEndpointPoliciesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      endpointPolicyId: v.string(),
    }),
  ),
  json: EndpointPolicySchema,
  response: OperationSchema,
})

export const getV1beta1ParentGatewaysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListGatewaysResponseSchema,
})

export const postV1beta1ParentGatewaysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      gatewayId: v.string(),
    }),
  ),
  json: GatewaySchema,
  response: OperationSchema,
})

export const getV1beta1ParentGrpcRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListGrpcRoutesResponseSchema,
})

export const postV1beta1ParentGrpcRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      grpcRouteId: v.string(),
    }),
  ),
  json: GrpcRouteSchema,
  response: OperationSchema,
})

export const getV1beta1ParentHttpRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListHttpRoutesResponseSchema,
})

export const postV1beta1ParentHttpRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      httpRouteId: v.string(),
    }),
  ),
  json: HttpRouteSchema,
  response: OperationSchema,
})

export const getV1beta1ParentMeshesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListMeshesResponseSchema,
})

export const postV1beta1ParentMeshesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      meshId: v.string(),
    }),
  ),
  json: MeshSchema,
  response: OperationSchema,
})

export const getV1beta1ParentServiceBindingsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListServiceBindingsResponseSchema,
})

export const postV1beta1ParentServiceBindingsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      serviceBindingId: v.string(),
    }),
  ),
  json: ServiceBindingSchema,
  response: OperationSchema,
})

export const getV1beta1ParentTcpRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListTcpRoutesResponseSchema,
})

export const postV1beta1ParentTcpRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      tcpRouteId: v.string(),
    }),
  ),
  json: TcpRouteSchema,
  response: OperationSchema,
})

export const getV1beta1ParentTlsRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: ListTlsRoutesResponseSchema,
})

export const postV1beta1ParentTlsRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      tlsRouteId: v.string(),
    }),
  ),
  json: TlsRouteSchema,
  response: OperationSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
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
      'options.requestedPolicyVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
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
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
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
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
