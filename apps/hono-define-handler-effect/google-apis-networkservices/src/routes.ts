import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const MetadataLabelsSchema = Schema.Struct({
  labelName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Label name presented as key in xDS Node Metadata.',
    }),
  ),
  labelValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Label value presented as value corresponding to the above key, in xDS Node Metadata.',
    }),
  ),
}).annotate({ description: 'Defines a name-pair value for a single label.' })

export type MetadataLabels = Schema.Schema.Type<typeof MetadataLabelsSchema>

export const MetadataLabelMatcherSchema = Schema.Struct({
  metadataLabelMatchCriteria: Schema.optionalKey(
    Schema.Literals([
      'METADATA_LABEL_MATCH_CRITERIA_UNSPECIFIED',
      'MATCH_ANY',
      'MATCH_ALL',
    ]).annotate({
      description:
        'Specifies how matching should be done. Supported values are: MATCH_ANY: At least one of the Labels specified in the matcher should match the metadata presented by xDS client. MATCH_ALL: The metadata presented by the xDS client should contain all of the labels specified here. The selection is determined based on the best match. For example, suppose there are three EndpointPolicy resources P1, P2 and P3 and if P1 has a the matcher as MATCH_ANY , P2 has MATCH_ALL , and P3 has MATCH_ALL . If a client with label connects, the config from P1 will be selected. If a client with label connects, the config from P2 will be selected. If a client with label connects, the config from P3 will be selected. If there is more than one best match, (for example, if a config P4 with selector exists and if a client with label connects), an error will be thrown.',
    }),
  ),
  metadataLabels: Schema.optionalKey(
    Schema.Array(MetadataLabelsSchema).annotate({
      description:
        'The list of label value pairs that must match labels in the provided metadata based on filterMatchCriteria This list can have at most 64 entries. The list can be empty if the match criteria is MATCH_ANY, to specify a wildcard match (i.e this matches any client).',
    }),
  ),
}).annotate({ description: 'The matcher that is based on node metadata presented by xDS clients.' })

export type MetadataLabelMatcher = Schema.Schema.Type<typeof MetadataLabelMatcherSchema>

export const EndpointMatcherSchema = Schema.Struct({
  metadataLabelMatcher: Schema.optionalKey(
    MetadataLabelMatcherSchema.annotate({
      description: 'The matcher is based on node metadata presented by xDS clients.',
    }),
  ),
}).annotate({
  description:
    'A definition of a matcher that selects endpoints to which the policies should be applied.',
})

export type EndpointMatcher = Schema.Schema.Type<typeof EndpointMatcherSchema>

export const TrafficPortSelectorSchema = Schema.Struct({
  ports: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of ports. Can be port numbers or port range (example, [80-90] specifies all ports from 80 to 90, including 80 and 90) or named ports or * to specify all ports. If the list is empty, all ports are selected.',
    }),
  ),
}).annotate({ description: 'Specification of a port-based selector.' })

export type TrafficPortSelector = Schema.Schema.Type<typeof TrafficPortSelectorSchema>

export const EndpointPolicySchema = Schema.Struct({
  authorizationPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This field specifies the URL of AuthorizationPolicy resource that applies authorization policies to the inbound traffic at the matched endpoints. Refer to Authorization. If this field is not specified, authorization is disabled(no authz checks) for this endpoint.',
    }),
  ),
  clientTlsPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A URL referring to a ClientTlsPolicy resource. ClientTlsPolicy can be set to specify the authentication for traffic from the proxy to the actual endpoints. More specifically, it is applied to the outgoing traffic from the proxy to the endpoint. This is typically used for sidecar model where the proxy identifies itself as endpoint to the control plane, with the connection between sidecar and endpoint requiring authentication. If this field is not set, authentication is disabled(open). Applicable only when EndpointPolicyType is SIDECAR_PROXY.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  endpointMatcher: Schema.optionalKey(
    EndpointMatcherSchema.annotate({
      description:
        'Required. A matcher that selects endpoints to which the policies should be applied.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Set of label tags associated with the EndpointPolicy resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the EndpointPolicy resource. It matches pattern `projects/{project}/locations/global/endpointPolicies/{endpoint_policy}`.',
    }),
  ),
  serverTlsPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A URL referring to ServerTlsPolicy resource. ServerTlsPolicy is used to determine the authentication policy to be applied to terminate the inbound traffic at the identified backends. If this field is not set, authentication is disabled(open) for this endpoint.',
    }),
  ),
  trafficPortSelector: Schema.optionalKey(
    TrafficPortSelectorSchema.annotate({
      description:
        'Optional. Port selector for the (matched) endpoints. If no port selector is provided, the matched config is applied to all ports.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ENDPOINT_POLICY_TYPE_UNSPECIFIED', 'SIDECAR_PROXY', 'GRPC_SERVER']).annotate({
      description:
        'Required. The type of endpoint policy. This is primarily used to validate the configuration.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'EndpointPolicy is a resource that helps apply desired configuration on the endpoints that match specific criteria. For example, this resource can be used to apply "authentication config" an all endpoints that serve on port 8080.',
})

export type EndpointPolicy = Schema.Schema.Type<typeof EndpointPolicySchema>

export const GatewaySchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. Zero or one IPv4-address on which the Gateway will receive the traffic. When no address is provided, an IP from the subnetwork is allocated This field only applies to gateways of type 'SECURE_WEB_GATEWAY'. Gateways of type 'OPEN_MESH' listen on 0.0.0.0.",
    }),
  ),
  certificateUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. A fully-qualified Certificates URL reference. The proxy presents a Certificate (selected based on SNI) when establishing a TLS connection. This feature only applies to gateways of type 'SECURE_WEB_GATEWAY'.",
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  gatewaySecurityPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A fully-qualified GatewaySecurityPolicy URL reference. Defines how a server should apply security policy to inbound (VM to Proxy) initiated connections. For example: `projects/*/locations/*/gatewaySecurityPolicies/swg-policy`. This policy is specific to gateways of type 'SECURE_WEB_GATEWAY'.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Set of label tags associated with the Gateway resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the Gateway resource. It matches pattern `projects/*/locations/*/gateways/`.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The relative resource name identifying the VPC network that is using this configuration. For example: `projects/*/global/networks/network-1`. Currently, this field is specific to gateways of type 'SECURE_WEB_GATEWAY'.",
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        "Required. One or more port numbers (1-65535), on which the Gateway will receive traffic. The proxy binds to the specified ports. Gateways of type 'SECURE_WEB_GATEWAY' are limited to 1 port. Gateways of type 'OPEN_MESH' listen on 0.0.0.0 and support multiple ports.",
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Scope determines how configuration across multiple Gateway instances are merged. The configuration for multiple Gateway instances with the same scope will be merged as presented as a single coniguration to the proxy/load balancer. Max length 64 characters. Scope should start with a letter and can only have letters, numbers, hyphens.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined URL of this resource',
      readOnly: true,
    }),
  ),
  serverTlsPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A fully-qualified ServerTLSPolicy URL reference. Specifies how TLS traffic is terminated. If empty, TLS termination is disabled.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The relative resource name identifying the subnetwork in which this SWG is allocated. For example: `projects/*/regions/us-central1/subnetworks/network-1` Currently, this field is specific to gateways of type \'SECURE_WEB_GATEWAY".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'OPEN_MESH', 'SECURE_WEB_GATEWAY']).annotate({
      description:
        'Immutable. The type of the customer managed gateway. This field is required. If unspecified, an error is returned.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Gateway represents the configuration for a proxy, typically a load balancer. It captures the ip:port over which the services are exposed by the proxy, along with any policy configurations. Routes have reference to to Gateways to dictate how requests should be routed by this Gateway.',
})

export type Gateway = Schema.Schema.Type<typeof GatewaySchema>

export const GrpcRouteDestinationSchema = Schema.Struct({
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The URL of a destination service to which to route traffic. Must refer to either a BackendService or ServiceDirectoryService.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
    }),
  ),
}).annotate({ description: 'The destination to which traffic will be routed.' })

export type GrpcRouteDestination = Schema.Schema.Type<typeof GrpcRouteDestinationSchema>

export const GrpcRouteFaultInjectionPolicyAbortSchema = Schema.Struct({
  httpStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The HTTP status code used to abort the request. The value must be between 200 and 599 inclusive.',
    }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of traffic which will be aborted. The value must be between [0, 100]',
    }),
  ),
}).annotate({
  description:
    'Specification of how client requests are aborted as part of fault injection before being sent to a destination.',
})

export type GrpcRouteFaultInjectionPolicyAbort = Schema.Schema.Type<
  typeof GrpcRouteFaultInjectionPolicyAbortSchema
>

export const GrpcRouteFaultInjectionPolicyDelaySchema = Schema.Struct({
  fixedDelay: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specify a fixed delay before forwarding the request.' }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of traffic on which delay will be injected. The value must be between [0, 100]',
    }),
  ),
}).annotate({
  description:
    'Specification of how client requests are delayed as part of fault injection before being sent to a destination.',
})

export type GrpcRouteFaultInjectionPolicyDelay = Schema.Schema.Type<
  typeof GrpcRouteFaultInjectionPolicyDelaySchema
>

export const GrpcRouteFaultInjectionPolicySchema = Schema.Struct({
  abort: Schema.optionalKey(
    GrpcRouteFaultInjectionPolicyAbortSchema.annotate({
      description: 'The specification for aborting to client requests.',
    }),
  ),
  delay: Schema.optionalKey(
    GrpcRouteFaultInjectionPolicyDelaySchema.annotate({
      description: 'The specification for injecting delay to client requests.',
    }),
  ),
}).annotate({
  description:
    'The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced on a percentage of requests before sending those requests to the destination service. Similarly requests from clients can be aborted by for a percentage of requests.',
})

export type GrpcRouteFaultInjectionPolicy = Schema.Schema.Type<
  typeof GrpcRouteFaultInjectionPolicySchema
>

export const GrpcRouteRetryPolicySchema = Schema.Struct({
  numRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Specifies the allowed number of retries. This number must be > 0. If not specified, default to 1.',
    }),
  ),
  retryConditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '- connect-failure: Router will retry on failures connecting to Backend Services, for example due to connection timeouts. - refused-stream: Router will retry if the backend service resets the stream with a REFUSED_STREAM error code. This reset type indicates that it is safe to retry. - cancelled: Router will retry if the gRPC status code in the response header is set to cancelled - deadline-exceeded: Router will retry if the gRPC status code in the response header is set to deadline-exceeded - resource-exhausted: Router will retry if the gRPC status code in the response header is set to resource-exhausted - unavailable: Router will retry if the gRPC status code in the response header is set to unavailable',
    }),
  ),
}).annotate({ description: 'The specifications for retries.' })

export type GrpcRouteRetryPolicy = Schema.Schema.Type<typeof GrpcRouteRetryPolicySchema>

export const GrpcRouteRouteActionSchema = Schema.Struct({
  destinations: Schema.optionalKey(
    Schema.Array(GrpcRouteDestinationSchema).annotate({
      description:
        'Optional. The destination services to which traffic should be forwarded. If multiple destinations are specified, traffic will be split between Backend Service(s) according to the weight field of these destinations.',
    }),
  ),
  faultInjectionPolicy: Schema.optionalKey(
    GrpcRouteFaultInjectionPolicySchema.annotate({
      description:
        'Optional. The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced on a percentage of requests before sending those requests to the destination service. Similarly requests from clients can be aborted by for a percentage of requests. timeout and retry_policy will be ignored by clients that are configured with a fault_injection_policy',
    }),
  ),
  retryPolicy: Schema.optionalKey(
    GrpcRouteRetryPolicySchema.annotate({
      description: 'Optional. Specifies the retry policy associated with this route.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the timeout for selected route. Timeout is computed from the time the request has been fully processed (i.e. end of stream) up until the response has been completely processed. Timeout includes all retries.',
    }),
  ),
}).annotate({ description: 'Specifies how to route matched traffic.' })

export type GrpcRouteRouteAction = Schema.Schema.Type<typeof GrpcRouteRouteActionSchema>

export const GrpcRouteHeaderMatchSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The key of the header.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'EXACT', 'REGULAR_EXPRESSION']).annotate({
      description:
        'Optional. Specifies how to match against the value of the header. If not specified, a default value of EXACT is used.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The value of the header.' }),
  ),
}).annotate({ description: 'A match against a collection of headers.' })

export type GrpcRouteHeaderMatch = Schema.Schema.Type<typeof GrpcRouteHeaderMatchSchema>

export const GrpcRouteMethodMatchSchema = Schema.Struct({
  caseSensitive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Specifies that matches are case sensitive. The default value is true. case_sensitive must not be used with a type of REGULAR_EXPRESSION.',
    }),
  ),
  grpcMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the method to match against. If unspecified, will match all methods.',
    }),
  ),
  grpcService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the service to match against. If unspecified, will match all services.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'EXACT', 'REGULAR_EXPRESSION']).annotate({
      description:
        'Optional. Specifies how to match against the name. If not specified, a default value of "EXACT" is used.',
    }),
  ),
}).annotate({ description: 'Specifies a match against a method.' })

export type GrpcRouteMethodMatch = Schema.Schema.Type<typeof GrpcRouteMethodMatchSchema>

export const GrpcRouteRouteMatchSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Array(GrpcRouteHeaderMatchSchema).annotate({
      description: 'Optional. Specifies a collection of headers to match.',
    }),
  ),
  method: Schema.optionalKey(
    GrpcRouteMethodMatchSchema.annotate({
      description:
        'Optional. A gRPC method to match against. If this field is empty or omitted, will match all methods.',
    }),
  ),
}).annotate({
  description:
    'Criteria for matching traffic. A RouteMatch will be considered to match when all supplied fields match.',
})

export type GrpcRouteRouteMatch = Schema.Schema.Type<typeof GrpcRouteRouteMatchSchema>

export const GrpcRouteRouteRuleSchema = Schema.Struct({
  action: Schema.optionalKey(
    GrpcRouteRouteActionSchema.annotate({
      description:
        'Required. A detailed rule defining how to route traffic. This field is required.',
    }),
  ),
  matches: Schema.optionalKey(
    Schema.Array(GrpcRouteRouteMatchSchema).annotate({
      description:
        'Optional. Matches define conditions used for matching the rule against incoming gRPC requests. Each match is independent, i.e. this rule will be matched if ANY one of the matches is satisfied. If no matches field is specified, this rule will unconditionally match traffic.',
    }),
  ),
}).annotate({ description: 'Describes how to route traffic.' })

export type GrpcRouteRouteRule = Schema.Schema.Type<typeof GrpcRouteRouteRuleSchema>

export const GrpcRouteSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  gateways: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Gateways defines a list of gateways this GrpcRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
    }),
  ),
  hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Service hostnames with an optional port for which this route describes traffic. Format: [:] Hostname is the fully qualified domain name of a network host. This matches the RFC 1123 definition of a hostname with 2 notable exceptions: - IPs are not allowed. - A hostname may be prefixed with a wildcard label (*.). The wildcard label must appear by itself as the first label. Hostname can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.example.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. *.example.com). Note that as per RFC1035 and RFC1123, a label must consist of lower case alphanumeric characters or \'-\', and must start and end with an alphanumeric character. No other punctuation is allowed. The routes associated with a Mesh or Gateway must have unique hostnames. If you attempt to attach multiple routes with conflicting hostnames, the configuration will be rejected. For example, while it is acceptable for routes for the hostnames "*.foo.bar.com" and "*.bar.com" to be associated with the same route, it is not possible to associate two routes both with "*.bar.com" or both with "bar.com". If a port is specified, then gRPC clients must use the channel URI with the port to match this rule (i.e. "xds:///service:123"), otherwise they must supply the URI without a port (i.e. "xds:///service").',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Set of label tags associated with the GrpcRoute resource.',
    }),
  ),
  meshes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Meshes defines a list of meshes this GrpcRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the GrpcRoute resource. It matches pattern `projects/*/locations/global/grpcRoutes/`',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(GrpcRouteRouteRuleSchema).annotate({
      description:
        'Required. A list of detailed rules defining how to route traffic. Within a single GrpcRoute, the GrpcRoute.RouteAction associated with the first matching GrpcRoute.RouteRule will be executed. At least one rule must be supplied.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined URL of this resource',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'GrpcRoute is the resource defining how gRPC traffic routed by a Mesh or Gateway resource is routed.',
})

export type GrpcRoute = Schema.Schema.Type<typeof GrpcRouteSchema>

export const HttpRouteCorsPolicySchema = Schema.Struct({
  allowCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'In response to a preflight request, setting this to true indicates that the actual request can include user credentials. This translates to the Access-Control-Allow-Credentials header. Default value is false.',
    }),
  ),
  allowHeaders: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Specifies the content for Access-Control-Allow-Headers header.',
    }),
  ),
  allowMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Specifies the content for Access-Control-Allow-Methods header.',
    }),
  ),
  allowOriginRegexes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the regular expression patterns that match allowed origins. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax.',
    }),
  ),
  allowOrigins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the list of origins that will be allowed to do CORS requests. An origin is allowed if it matches either an item in allow_origins or an item in allow_origin_regexes.',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the CORS policy is disabled. The default value is false, which indicates that the CORS policy is in effect.',
    }),
  ),
  exposeHeaders: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Specifies the content for Access-Control-Expose-Headers header.',
    }),
  ),
  maxAge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies how long result of a preflight request can be cached in seconds. This translates to the Access-Control-Max-Age header.',
    }),
  ),
}).annotate({ description: 'The Specification for allowing client side cross-origin requests.' })

export type HttpRouteCorsPolicy = Schema.Schema.Type<typeof HttpRouteCorsPolicySchema>

export const HttpRouteDestinationSchema = Schema.Struct({
  serviceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of a BackendService to route traffic to.' }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
    }),
  ),
}).annotate({
  description: 'Specifications of a destination to which the request should be routed to.',
})

export type HttpRouteDestination = Schema.Schema.Type<typeof HttpRouteDestinationSchema>

export const HttpRouteFaultInjectionPolicyAbortSchema = Schema.Struct({
  httpStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The HTTP status code used to abort the request. The value must be between 200 and 599 inclusive.',
    }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of traffic which will be aborted. The value must be between [0, 100]',
    }),
  ),
}).annotate({
  description:
    'Specification of how client requests are aborted as part of fault injection before being sent to a destination.',
})

export type HttpRouteFaultInjectionPolicyAbort = Schema.Schema.Type<
  typeof HttpRouteFaultInjectionPolicyAbortSchema
>

export const HttpRouteFaultInjectionPolicyDelaySchema = Schema.Struct({
  fixedDelay: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specify a fixed delay before forwarding the request.' }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of traffic on which delay will be injected. The value must be between [0, 100]',
    }),
  ),
}).annotate({
  description:
    'Specification of how client requests are delayed as part of fault injection before being sent to a destination.',
})

export type HttpRouteFaultInjectionPolicyDelay = Schema.Schema.Type<
  typeof HttpRouteFaultInjectionPolicyDelaySchema
>

export const HttpRouteFaultInjectionPolicySchema = Schema.Struct({
  abort: Schema.optionalKey(
    HttpRouteFaultInjectionPolicyAbortSchema.annotate({
      description: 'The specification for aborting to client requests.',
    }),
  ),
  delay: Schema.optionalKey(
    HttpRouteFaultInjectionPolicyDelaySchema.annotate({
      description: 'The specification for injecting delay to client requests.',
    }),
  ),
}).annotate({
  description:
    'The specification for fault injection introduced into traffic to test the resiliency of clients to destination service failure. As part of fault injection, when clients send requests to a destination, delays can be introduced by client proxy on a percentage of requests before sending those requests to the destination service. Similarly requests can be aborted by client proxy for a percentage of requests.',
})

export type HttpRouteFaultInjectionPolicy = Schema.Schema.Type<
  typeof HttpRouteFaultInjectionPolicySchema
>

export const HttpRouteRedirectSchema = Schema.Struct({
  hostRedirect: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The host that will be used in the redirect response instead of the one that was supplied in the request.',
    }),
  ),
  httpsRedirect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the URL scheme in the redirected request is set to https. If set to false, the URL scheme of the redirected request will remain the same as that of the request. The default is set to false.',
    }),
  ),
  pathRedirect: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path that will be used in the redirect response instead of the one that was supplied in the request. path_redirect can not be supplied together with prefix_redirect. Supply one alone or neither. If neither is supplied, the path of the original request will be used for the redirect.',
    }),
  ),
  portRedirect: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The port that will be used in the redirected request instead of the one that was supplied in the request.',
    }),
  ),
  prefixRewrite: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates that during redirection, the matched prefix (or path) should be swapped with this value. This option allows URLs be dynamically created based on the request.',
    }),
  ),
  responseCode: Schema.optionalKey(
    Schema.Literals([
      'RESPONSE_CODE_UNSPECIFIED',
      'MOVED_PERMANENTLY_DEFAULT',
      'FOUND',
      'SEE_OTHER',
      'TEMPORARY_REDIRECT',
      'PERMANENT_REDIRECT',
    ]).annotate({ description: 'The HTTP Status code to use for the redirect.' }),
  ),
  stripQuery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'if set to true, any accompanying query portion of the original URL is removed prior to redirecting the request. If set to false, the query portion of the original URL is retained. The default is set to false.',
    }),
  ),
}).annotate({ description: 'The specification for redirecting traffic.' })

export type HttpRouteRedirect = Schema.Schema.Type<typeof HttpRouteRedirectSchema>

export const HttpRouteHeaderModifierSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Add the headers with given map where key is the name of the header, value is the value of the header.',
    }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Remove headers (matching by header names) specified in the list.',
    }),
  ),
  set: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Completely overwrite/replace the headers with given map where key is the name of the header, value is the value of the header.',
    }),
  ),
}).annotate({
  description: 'The specification for modifying HTTP header in HTTP request and HTTP response.',
})

export type HttpRouteHeaderModifier = Schema.Schema.Type<typeof HttpRouteHeaderModifierSchema>

export const HttpRouteRequestMirrorPolicySchema = Schema.Struct({
  destination: Schema.optionalKey(
    HttpRouteDestinationSchema.annotate({
      description:
        'The destination the requests will be mirrored to. The weight of the destination will be ignored.',
    }),
  ),
}).annotate({
  description:
    'Specifies the policy on how requests are shadowed to a separate mirrored destination service. The proxy does not wait for responses from the shadow service. Prior to sending traffic to the shadow service, the host/authority header is suffixed with -shadow.',
})

export type HttpRouteRequestMirrorPolicy = Schema.Schema.Type<
  typeof HttpRouteRequestMirrorPolicySchema
>

export const HttpRouteRetryPolicySchema = Schema.Struct({
  numRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the allowed number of retries. This number must be > 0. If not specified, default to 1.',
    }),
  ),
  perTryTimeout: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies a non-zero timeout per retry attempt.' }),
  ),
  retryConditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies one or more conditions when this retry policy applies. Valid values are: 5xx: Proxy will attempt a retry if the destination service responds with any 5xx response code, of if the destination service does not respond at all, example: disconnect, reset, read timeout, connection failure and refused streams. gateway-error: Similar to 5xx, but only applies to response codes 502, 503, 504. reset: Proxy will attempt a retry if the destination service does not respond at all (disconnect/reset/read timeout) connect-failure: Proxy will retry on failures connecting to destination for example due to connection timeouts. retriable-4xx: Proxy will retry fro retriable 4xx response codes. Currently the only retriable error supported is 409. refused-stream: Proxy will retry if the destination resets the stream with a REFUSED_STREAM error code. This reset type indicates that it is safe to retry.',
    }),
  ),
}).annotate({ description: 'The specifications for retries.' })

export type HttpRouteRetryPolicy = Schema.Schema.Type<typeof HttpRouteRetryPolicySchema>

export const HttpRouteURLRewriteSchema = Schema.Struct({
  hostRewrite: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prior to forwarding the request to the selected destination, the requests host header is replaced by this value.',
    }),
  ),
  pathPrefixRewrite: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prior to forwarding the request to the selected destination, the matching portion of the requests path is replaced by this value.',
    }),
  ),
}).annotate({
  description:
    'The specification for modifying the URL of the request, prior to forwarding the request to the destination.',
})

export type HttpRouteURLRewrite = Schema.Schema.Type<typeof HttpRouteURLRewriteSchema>

export const HttpRouteRouteActionSchema = Schema.Struct({
  corsPolicy: Schema.optionalKey(
    HttpRouteCorsPolicySchema.annotate({
      description: 'The specification for allowing client side cross-origin requests.',
    }),
  ),
  destinations: Schema.optionalKey(
    Schema.Array(HttpRouteDestinationSchema).annotate({
      description: 'The destination to which traffic should be forwarded.',
    }),
  ),
  faultInjectionPolicy: Schema.optionalKey(
    HttpRouteFaultInjectionPolicySchema.annotate({
      description:
        'The specification for fault injection introduced into traffic to test the resiliency of clients to backend service failure. As part of fault injection, when clients send requests to a backend service, delays can be introduced on a percentage of requests before sending those requests to the backend service. Similarly requests from clients can be aborted for a percentage of requests. timeout and retry_policy will be ignored by clients that are configured with a fault_injection_policy',
    }),
  ),
  redirect: Schema.optionalKey(
    HttpRouteRedirectSchema.annotate({
      description: 'If set, the request is directed as configured by this field.',
    }),
  ),
  requestHeaderModifier: Schema.optionalKey(
    HttpRouteHeaderModifierSchema.annotate({
      description:
        'The specification for modifying the headers of a matching request prior to delivery of the request to the destination.',
    }),
  ),
  requestMirrorPolicy: Schema.optionalKey(
    HttpRouteRequestMirrorPolicySchema.annotate({
      description:
        'Specifies the policy on how requests intended for the routes destination are shadowed to a separate mirrored destination. Proxy will not wait for the shadow destination to respond before returning the response. Prior to sending traffic to the shadow service, the host/authority header is suffixed with -shadow.',
    }),
  ),
  responseHeaderModifier: Schema.optionalKey(
    HttpRouteHeaderModifierSchema.annotate({
      description:
        'The specification for modifying the headers of a response prior to sending the response back to the client.',
    }),
  ),
  retryPolicy: Schema.optionalKey(
    HttpRouteRetryPolicySchema.annotate({
      description: 'Specifies the retry policy associated with this route.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the timeout for selected route. Timeout is computed from the time the request has been fully processed (i.e. end of stream) up until the response has been completely processed. Timeout includes all retries.',
    }),
  ),
  urlRewrite: Schema.optionalKey(
    HttpRouteURLRewriteSchema.annotate({
      description:
        'The specification for rewrite URL before forwarding requests to the destination.',
    }),
  ),
}).annotate({
  description: 'The specifications for routing traffic and applying associated policies.',
})

export type HttpRouteRouteAction = Schema.Schema.Type<typeof HttpRouteRouteActionSchema>

export const HttpRouteHeaderMatchIntegerRangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'End of the range (exclusive)' }),
  ),
  start: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Start of the range (inclusive)',
    }),
  ),
}).annotate({ description: 'Represents an integer value range.' })

export type HttpRouteHeaderMatchIntegerRange = Schema.Schema.Type<
  typeof HttpRouteHeaderMatchIntegerRangeSchema
>

export const HttpRouteHeaderMatchSchema = Schema.Struct({
  exactMatch: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the header should match exactly the content of exact_match.',
    }),
  ),
  header: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the HTTP header to match against.' }),
  ),
  invertMatch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If specified, the match result will be inverted before checking. Default value is set to false.',
    }),
  ),
  prefixMatch: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the header must start with the contents of prefix_match.',
    }),
  ),
  presentMatch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A header with header_name must exist. The match takes place whether or not the header has a value.',
    }),
  ),
  rangeMatch: Schema.optionalKey(
    HttpRouteHeaderMatchIntegerRangeSchema.annotate({
      description:
        'If specified, the rule will match if the request header value is within the range.',
    }),
  ),
  regexMatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the header must match the regular expression specified in regex_match. For regular expression grammar, please see: https://github.com/google/re2/wiki/Syntax',
    }),
  ),
  suffixMatch: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the header must end with the contents of suffix_match.',
    }),
  ),
}).annotate({ description: 'Specifies how to select a route rule based on HTTP request headers.' })

export type HttpRouteHeaderMatch = Schema.Schema.Type<typeof HttpRouteHeaderMatchSchema>

export const HttpRouteQueryParameterMatchSchema = Schema.Struct({
  exactMatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the query parameter must exactly match the contents of exact_match. Only one of exact_match, regex_match, or present_match must be set.',
    }),
  ),
  presentMatch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies that the QueryParameterMatcher matches if request contains query parameter, irrespective of whether the parameter has a value or not. Only one of exact_match, regex_match, or present_match must be set.',
    }),
  ),
  queryParameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the query parameter to match.' }),
  ),
  regexMatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the query parameter must match the regular expression specified by regex_match. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax Only one of exact_match, regex_match, or present_match must be set.',
    }),
  ),
}).annotate({ description: 'Specifications to match a query parameter in the request.' })

export type HttpRouteQueryParameterMatch = Schema.Schema.Type<
  typeof HttpRouteQueryParameterMatchSchema
>

export const HttpRouteRouteMatchSchema = Schema.Struct({
  fullPathMatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTTP request path value should exactly match this value. Only one of full_path_match, prefix_match, or regex_match should be used.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(HttpRouteHeaderMatchSchema).annotate({
      description:
        'Specifies a list of HTTP request headers to match against. ALL of the supplied headers must be matched.',
    }),
  ),
  ignoreCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies if prefix_match and full_path_match matches are case sensitive. The default value is false.',
    }),
  ),
  prefixMatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTTP request path value must begin with specified prefix_match. prefix_match must begin with a /. Only one of full_path_match, prefix_match, or regex_match should be used.',
    }),
  ),
  queryParameters: Schema.optionalKey(
    Schema.Array(HttpRouteQueryParameterMatchSchema).annotate({
      description:
        'Specifies a list of query parameters to match against. ALL of the query parameters must be matched.',
    }),
  ),
  regexMatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTTP request path value must satisfy the regular expression specified by regex_match after removing any query parameters and anchor supplied with the original URL. For regular expression grammar, please see https://github.com/google/re2/wiki/Syntax Only one of full_path_match, prefix_match, or regex_match should be used.',
    }),
  ),
}).annotate({
  description:
    'RouteMatch defines specifications used to match requests. If multiple match types are set, this RouteMatch will match if ALL type of matches are matched.',
})

export type HttpRouteRouteMatch = Schema.Schema.Type<typeof HttpRouteRouteMatchSchema>

export const HttpRouteRouteRuleSchema = Schema.Struct({
  action: Schema.optionalKey(
    HttpRouteRouteActionSchema.annotate({
      description: 'The detailed rule defining how to route matched traffic.',
    }),
  ),
  matches: Schema.optionalKey(
    Schema.Array(HttpRouteRouteMatchSchema).annotate({
      description:
        'A list of matches define conditions used for matching the rule against incoming HTTP requests. Each match is independent, i.e. this rule will be matched if ANY one of the matches is satisfied. If no matches field is specified, this rule will unconditionally match traffic. If a default rule is desired to be configured, add a rule with no matches specified to the end of the rules list.',
    }),
  ),
}).annotate({
  description: 'Specifies how to match traffic and how to route traffic when traffic is matched.',
})

export type HttpRouteRouteRule = Schema.Schema.Type<typeof HttpRouteRouteRuleSchema>

export const HttpRouteSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  gateways: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Gateways defines a list of gateways this HttpRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
    }),
  ),
  hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Hostnames define a set of hosts that should match against the HTTP host header to select a HttpRoute to process the request. Hostname is the fully qualified domain name of a network host, as defined by RFC 1123 with the exception that: - IPs are not allowed. - A hostname may be prefixed with a wildcard label (*.). The wildcard label must appear by itself as the first label. Hostname can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.example.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. *.example.com). Note that as per RFC1035 and RFC1123, a label must consist of lower case alphanumeric characters or \'-\', and must start and end with an alphanumeric character. No other punctuation is allowed. The routes associated with a Mesh or Gateways must have unique hostnames. If you attempt to attach multiple routes with conflicting hostnames, the configuration will be rejected. For example, while it is acceptable for routes for the hostnames "*.foo.bar.com" and "*.bar.com" to be associated with the same Mesh (or Gateways under the same scope), it is not possible to associate two routes both with "*.bar.com" or both with "bar.com".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Set of label tags associated with the HttpRoute resource.',
    }),
  ),
  meshes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Meshes defines a list of meshes this HttpRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the HttpRoute resource. It matches pattern `projects/*/locations/global/httpRoutes/http_route_name>`.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(HttpRouteRouteRuleSchema).annotate({
      description:
        'Required. Rules that define how traffic is routed and handled. Rules will be matched sequentially based on the RouteMatch specified for the rule.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined URL of this resource',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'HttpRoute is the resource defining how HTTP traffic should be routed by a Mesh or Gateway resource.',
})

export type HttpRoute = Schema.Schema.Type<typeof HttpRouteSchema>

export const ListEndpointPoliciesResponseSchema = Schema.Struct({
  endpointPolicies: Schema.optionalKey(
    Schema.Array(EndpointPolicySchema).annotate({
      description: 'List of EndpointPolicy resources.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
}).annotate({ description: 'Response returned by the ListEndpointPolicies method.' })

export type ListEndpointPoliciesResponse = Schema.Schema.Type<
  typeof ListEndpointPoliciesResponseSchema
>

export const ListGatewaysResponseSchema = Schema.Struct({
  gateways: Schema.optionalKey(
    Schema.Array(GatewaySchema).annotate({ description: 'List of Gateway resources.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
}).annotate({ description: 'Response returned by the ListGateways method.' })

export type ListGatewaysResponse = Schema.Schema.Type<typeof ListGatewaysResponseSchema>

export const ListGrpcRoutesResponseSchema = Schema.Struct({
  grpcRoutes: Schema.optionalKey(
    Schema.Array(GrpcRouteSchema).annotate({ description: 'List of GrpcRoute resources.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
}).annotate({ description: 'Response returned by the ListGrpcRoutes method.' })

export type ListGrpcRoutesResponse = Schema.Schema.Type<typeof ListGrpcRoutesResponseSchema>

export const ListHttpRoutesResponseSchema = Schema.Struct({
  httpRoutes: Schema.optionalKey(
    Schema.Array(HttpRouteSchema).annotate({ description: 'List of HttpRoute resources.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
}).annotate({ description: 'Response returned by the ListHttpRoutes method.' })

export type ListHttpRoutesResponse = Schema.Schema.Type<typeof ListHttpRoutesResponseSchema>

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

export const MeshSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  interceptionPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. If set to a valid TCP port (1-65535), instructs the SIDECAR proxy to listen on the specified port of localhost (127.0.0.1) address. The SIDECAR proxy will expect all traffic to be redirected to this port regardless of its actual ip:port destination. If unset, a port '15001' is used as the interception port. This will is applicable only for sidecar proxy deployments.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Set of label tags associated with the Mesh resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the Mesh resource. It matches pattern `projects/*/locations/global/meshes/`.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined URL of this resource',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Mesh represents a logical configuration grouping for workload to workload communication within a service mesh. Routes that point to mesh dictate how requests are routed within this logical mesh boundary.',
})

export type Mesh = Schema.Schema.Type<typeof MeshSchema>

export const ListMeshesResponseSchema = Schema.Struct({
  meshes: Schema.optionalKey(
    Schema.Array(MeshSchema).annotate({ description: 'List of Mesh resources.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
}).annotate({ description: 'Response returned by the ListMeshes method.' })

export type ListMeshesResponse = Schema.Schema.Type<typeof ListMeshesResponseSchema>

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

export const ServiceBindingSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Set of label tags associated with the ServiceBinding resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the ServiceBinding resource. It matches pattern `projects/*/locations/global/serviceBindings/service_binding_name`.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The full Service Directory Service name of the format projects/*/locations/*/namespaces/*/services/*',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'ServiceBinding is the resource that defines a Service Directory Service to be used in a BackendService resource.',
})

export type ServiceBinding = Schema.Schema.Type<typeof ServiceBindingSchema>

export const ListServiceBindingsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  serviceBindings: Schema.optionalKey(
    Schema.Array(ServiceBindingSchema).annotate({
      description: 'List of ServiceBinding resources.',
    }),
  ),
}).annotate({ description: 'Response returned by the ListServiceBindings method.' })

export type ListServiceBindingsResponse = Schema.Schema.Type<
  typeof ListServiceBindingsResponseSchema
>

export const TcpRouteRouteDestinationSchema = Schema.Struct({
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The URL of a BackendService to route traffic to.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Specifies the proportion of requests forwarded to the backend referenced by the serviceName field. This is computed as: weight/Sum(weights in this destination list). For non-zero values, there may be some epsilon from the exact proportion defined here depending on the precision an implementation supports. If only one serviceName is specified and it has a weight greater than 0, 100% of the traffic is forwarded to that backend. If weights are specified for any one service name, they need to be specified for all of them. If weights are unspecified for all services, then, traffic is distributed in equal proportions to all of them.',
    }),
  ),
}).annotate({ description: 'Describe the destination for traffic to be routed to.' })

export type TcpRouteRouteDestination = Schema.Schema.Type<typeof TcpRouteRouteDestinationSchema>

export const TcpRouteRouteActionSchema = Schema.Struct({
  destinations: Schema.optionalKey(
    Schema.Array(TcpRouteRouteDestinationSchema).annotate({
      description:
        'Optional. The destination services to which traffic should be forwarded. At least one destination service is required.',
    }),
  ),
  originalDestination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, Router will use the destination IP and port of the original connection as the destination of the request. Default is false.',
    }),
  ),
}).annotate({
  description: 'The specifications for routing traffic and applying associated policies.',
})

export type TcpRouteRouteAction = Schema.Schema.Type<typeof TcpRouteRouteActionSchema>

export const TcpRouteRouteMatchSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Must be specified in the CIDR range format. A CIDR range consists of an IP Address and a prefix length to construct the subnet mask. By default, the prefix length is 32 (i.e. matches a single IP address). Only IPV4 addresses are supported. Examples: "10.0.0.1" - matches against this exact IP address. "10.0.0.0/8" - matches against any IP address within the 10.0.0.0 subnet and 255.255.255.0 mask. "0.0.0.0/0" - matches against any IP address\'.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Specifies the destination port to match against.',
    }),
  ),
}).annotate({
  description:
    'RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
})

export type TcpRouteRouteMatch = Schema.Schema.Type<typeof TcpRouteRouteMatchSchema>

export const TcpRouteRouteRuleSchema = Schema.Struct({
  action: Schema.optionalKey(
    TcpRouteRouteActionSchema.annotate({
      description: 'Required. The detailed rule defining how to route matched traffic.',
    }),
  ),
  matches: Schema.optionalKey(
    Schema.Array(TcpRouteRouteMatchSchema).annotate({
      description:
        'Optional. RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
    }),
  ),
}).annotate({
  description: 'Specifies how to match traffic and how to route traffic when traffic is matched.',
})

export type TcpRouteRouteRule = Schema.Schema.Type<typeof TcpRouteRouteRuleSchema>

export const TcpRouteSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  gateways: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Gateways defines a list of gateways this TcpRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Set of label tags associated with the TcpRoute resource.',
    }),
  ),
  meshes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Meshes defines a list of meshes this TcpRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the TcpRoute resource. It matches pattern `projects/*/locations/global/tcpRoutes/tcp_route_name>`.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(TcpRouteRouteRuleSchema).annotate({
      description:
        'Required. Rules that define how traffic is routed and handled. At least one RouteRule must be supplied. If there are multiple rules then the action taken will be the first rule to match.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined URL of this resource',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'TcpRoute is the resource defining how TCP traffic should be routed by a Mesh/Gateway resource.',
})

export type TcpRoute = Schema.Schema.Type<typeof TcpRouteSchema>

export const ListTcpRoutesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  tcpRoutes: Schema.optionalKey(
    Schema.Array(TcpRouteSchema).annotate({ description: 'List of TcpRoute resources.' }),
  ),
}).annotate({ description: 'Response returned by the ListTcpRoutes method.' })

export type ListTcpRoutesResponse = Schema.Schema.Type<typeof ListTcpRoutesResponseSchema>

export const TlsRouteRouteDestinationSchema = Schema.Struct({
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The URL of a BackendService to route traffic to.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Specifies the proportion of requests forwareded to the backend referenced by the service_name field. This is computed as: weight/Sum(weights in destinations) Weights in all destinations does not need to sum up to 100.',
    }),
  ),
}).annotate({ description: 'Describe the destination for traffic to be routed to.' })

export type TlsRouteRouteDestination = Schema.Schema.Type<typeof TlsRouteRouteDestinationSchema>

export const TlsRouteRouteActionSchema = Schema.Struct({
  destinations: Schema.optionalKey(
    Schema.Array(TlsRouteRouteDestinationSchema).annotate({
      description:
        'Required. The destination services to which traffic should be forwarded. At least one destination service is required.',
    }),
  ),
}).annotate({
  description: 'The specifications for routing traffic and applying associated policies.',
})

export type TlsRouteRouteAction = Schema.Schema.Type<typeof TlsRouteRouteActionSchema>

export const TlsRouteRouteMatchSchema = Schema.Struct({
  alpn: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. ALPN (Application-Layer Protocol Negotiation) to match against. Examples: "http/1.1", "h2". At least one of sni_host and alpn is required. Up to 5 alpns across all matches can be set.',
    }),
  ),
  sniHost: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. SNI (server name indicator) to match against. SNI will be matched against all wildcard domains, i.e. www.example.com will be first matched against www.example.com, then *.example.com, then *.com. Partial wildcards are not supported, and values like *w.example.com are invalid. At least one of sni_host and alpn is required. Up to 5 sni hosts across all matches can be set.',
    }),
  ),
}).annotate({
  description:
    'RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "AND"ed for evaluation. If no routeMatch field is specified, this rule will unconditionally match traffic.',
})

export type TlsRouteRouteMatch = Schema.Schema.Type<typeof TlsRouteRouteMatchSchema>

export const TlsRouteRouteRuleSchema = Schema.Struct({
  action: Schema.optionalKey(
    TlsRouteRouteActionSchema.annotate({
      description: 'Required. The detailed rule defining how to route matched traffic.',
    }),
  ),
  matches: Schema.optionalKey(
    Schema.Array(TlsRouteRouteMatchSchema).annotate({
      description:
        'Required. RouteMatch defines the predicate used to match requests to a given action. Multiple match types are "OR"ed for evaluation.',
    }),
  ),
}).annotate({
  description: 'Specifies how to match traffic and how to route traffic when traffic is matched.',
})

export type TlsRouteRouteRule = Schema.Schema.Type<typeof TlsRouteRouteRuleSchema>

export const TlsRouteSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A free-text description of the resource. Max length 1024 characters.',
    }),
  ),
  gateways: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Gateways defines a list of gateways this TlsRoute is attached to, as one of the routing rules to route the requests served by the gateway. Each gateway reference should match the pattern: `projects/*/locations/global/gateways/`',
    }),
  ),
  meshes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Meshes defines a list of meshes this TlsRoute is attached to, as one of the routing rules to route the requests served by the mesh. Each mesh reference should match the pattern: `projects/*/locations/global/meshes/` The attached Mesh should be of a type SIDECAR',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the TlsRoute resource. It matches pattern `projects/*/locations/global/tlsRoutes/tls_route_name>`.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(TlsRouteRouteRuleSchema).annotate({
      description:
        'Required. Rules that define how traffic is routed and handled. At least one RouteRule must be supplied. If there are multiple rules then the action taken will be the first rule to match.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined URL of this resource',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'TlsRoute defines how traffic should be routed based on SNI and other matching L3 attributes.',
})

export type TlsRoute = Schema.Schema.Type<typeof TlsRouteSchema>

export const ListTlsRoutesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  tlsRoutes: Schema.optionalKey(
    Schema.Array(TlsRouteSchema).annotate({ description: 'List of TlsRoute resources.' }),
  ),
}).annotate({ description: 'Response returned by the ListTlsRoutes method.' })

export type ListTlsRoutesResponse = Schema.Schema.Type<typeof ListTlsRoutesResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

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
  response: Schema.toStandardSchemaV1(TlsRouteSchema),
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
  response: Schema.toStandardSchemaV1(OperationSchema),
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
  json: Schema.toStandardSchemaV1(TlsRouteSchema),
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

export const getV1beta1ParentEndpointPoliciesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListEndpointPoliciesResponseSchema),
})

export const postV1beta1ParentEndpointPoliciesHandler = defineHandler({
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
      endpointPolicyId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointPolicySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentGatewaysHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListGatewaysResponseSchema),
})

export const postV1beta1ParentGatewaysHandler = defineHandler({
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
      gatewayId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GatewaySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentGrpcRoutesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListGrpcRoutesResponseSchema),
})

export const postV1beta1ParentGrpcRoutesHandler = defineHandler({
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
      grpcRouteId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GrpcRouteSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentHttpRoutesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListHttpRoutesResponseSchema),
})

export const postV1beta1ParentHttpRoutesHandler = defineHandler({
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
      httpRouteId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpRouteSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentMeshesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListMeshesResponseSchema),
})

export const postV1beta1ParentMeshesHandler = defineHandler({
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
      meshId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(MeshSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentServiceBindingsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListServiceBindingsResponseSchema),
})

export const postV1beta1ParentServiceBindingsHandler = defineHandler({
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
      serviceBindingId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ServiceBindingSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentTcpRoutesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListTcpRoutesResponseSchema),
})

export const postV1beta1ParentTcpRoutesHandler = defineHandler({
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
      tcpRouteId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TcpRouteSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentTlsRoutesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListTlsRoutesResponseSchema),
})

export const postV1beta1ParentTlsRoutesHandler = defineHandler({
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
      tlsRouteId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TlsRouteSchema),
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
