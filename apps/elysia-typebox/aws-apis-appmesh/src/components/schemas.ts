import { t } from 'elysia'

export const ResourceNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const ArnSchema = t.String()

export const TimestampSchema = t.Date()

export const AccountIdSchema = t.String({ minLength: 12, maxLength: 12 })

export const StringSchema = t.String()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ResourceMetadataSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    uid: t.Intersect([StringSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'An object that represents metadata for a resource.' },
)

export const DefaultGatewayRouteRewriteSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const GatewayRouteHostnameRewriteSchema = t.Object(
  {
    defaultTargetHostname: t.Optional(t.Intersect([DefaultGatewayRouteRewriteSchema, t.Unknown()])),
  },
  { description: 'An object representing the gateway route host name to rewrite.' },
)

export const GrpcGatewayRouteRewriteSchema = t.Object(
  { hostname: t.Optional(t.Intersect([GatewayRouteHostnameRewriteSchema, t.Unknown()])) },
  { description: 'An object that represents the gateway route to rewrite.' },
)

export const ListenerPortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const GatewayRouteVirtualServiceSchema = t.Object(
  { virtualServiceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { description: 'An object that represents the virtual service that traffic is routed to.' },
)

export const GatewayRouteTargetSchema = t.Object(
  {
    port: t.Optional(t.Intersect([ListenerPortSchema, t.Unknown()])),
    virtualService: t.Intersect([GatewayRouteVirtualServiceSchema, t.Unknown()]),
  },
  { description: 'An object that represents a gateway route target.' },
)

export const GrpcGatewayRouteActionSchema = t.Object(
  {
    rewrite: t.Optional(t.Intersect([GrpcGatewayRouteRewriteSchema, t.Unknown()])),
    target: t.Intersect([GatewayRouteTargetSchema, t.Unknown()]),
  },
  { description: 'An object that represents the action to take if a match is determined.' },
)

export const ExactHostNameSchema = t.String({ minLength: 1, maxLength: 253 })

export const SuffixHostnameSchema = t.String({ minLength: 1, maxLength: 253 })

export const GatewayRouteHostnameMatchSchema = t.Object(
  {
    exact: t.Optional(t.Intersect([ExactHostNameSchema, t.Unknown()])),
    suffix: t.Optional(t.Intersect([SuffixHostnameSchema, t.Unknown()])),
  },
  { description: 'An object representing the gateway route host name to match.' },
)

export const BooleanSchema = t.Boolean()

export const HeaderMatchSchema = t.String({ minLength: 1, maxLength: 255 })

export const MatchRangeSchema = t.Object(
  { end: t.Intersect([LongSchema, t.Unknown()]), start: t.Intersect([LongSchema, t.Unknown()]) },
  {
    description:
      'An object that represents the range of values to match on. The first character of the range is included in the range, though the last character is not. For example, if the range specified were 1-100, only values 1-99 would be matched.',
  },
)

export const GrpcMetadataMatchMethodSchema = t.Object(
  {
    exact: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    range: t.Optional(MatchRangeSchema),
    regex: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    suffix: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
  },
  { description: 'An object representing the method header to be matched.' },
)

export const HeaderNameSchema = t.String({ minLength: 1, maxLength: 50 })

export const GrpcGatewayRouteMetadataSchema = t.Object(
  {
    invert: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    match: t.Optional(t.Intersect([GrpcMetadataMatchMethodSchema, t.Unknown()])),
    name: t.Intersect([HeaderNameSchema, t.Unknown()]),
  },
  { description: 'An object representing the metadata of the gateway route.' },
)

export const GrpcGatewayRouteMetadataListSchema = t.Array(GrpcGatewayRouteMetadataSchema, {
  minItems: 1,
  maxItems: 10,
})

export const ServiceNameSchema = t.String()

export const GrpcGatewayRouteMatchSchema = t.Object(
  {
    hostname: t.Optional(t.Intersect([GatewayRouteHostnameMatchSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([GrpcGatewayRouteMetadataListSchema, t.Unknown()])),
    port: t.Optional(t.Intersect([ListenerPortSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
  },
  { description: 'An object that represents the criteria for determining a request match.' },
)

export const GrpcGatewayRouteSchema = t.Object(
  {
    action: t.Intersect([GrpcGatewayRouteActionSchema, t.Unknown()]),
    match: t.Intersect([GrpcGatewayRouteMatchSchema, t.Unknown()]),
  },
  { description: 'An object that represents a gRPC gateway route.' },
)

export const HttpPathExactSchema = t.String({ minLength: 1, maxLength: 255 })

export const HttpGatewayRoutePathRewriteSchema = t.Object(
  { exact: t.Optional(t.Intersect([HttpPathExactSchema, t.Unknown()])) },
  { description: 'An object that represents the path to rewrite.' },
)

export const HttpGatewayRoutePrefixSchema = t.String({ minLength: 1, maxLength: 255 })

export const HttpGatewayRoutePrefixRewriteSchema = t.Object(
  {
    defaultPrefix: t.Optional(t.Intersect([DefaultGatewayRouteRewriteSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([HttpGatewayRoutePrefixSchema, t.Unknown()])),
  },
  { description: 'An object representing the beginning characters of the route to rewrite.' },
)

export const HttpGatewayRouteRewriteSchema = t.Object(
  {
    hostname: t.Optional(t.Intersect([GatewayRouteHostnameRewriteSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([HttpGatewayRoutePathRewriteSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([HttpGatewayRoutePrefixRewriteSchema, t.Unknown()])),
  },
  { description: 'An object representing the gateway route to rewrite.' },
)

export const HttpGatewayRouteActionSchema = t.Object(
  {
    rewrite: t.Optional(t.Intersect([HttpGatewayRouteRewriteSchema, t.Unknown()])),
    target: t.Intersect([GatewayRouteTargetSchema, t.Unknown()]),
  },
  { description: 'An object that represents the action to take if a match is determined.' },
)

export const HeaderMatchMethodSchema = t.Object(
  {
    exact: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    range: t.Optional(t.Intersect([MatchRangeSchema, t.Unknown()])),
    regex: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    suffix: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
  },
)

export const HttpGatewayRouteHeaderSchema = t.Object(
  {
    invert: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    match: t.Optional(t.Intersect([HeaderMatchMethodSchema, t.Unknown()])),
    name: t.Intersect([HeaderNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents the HTTP header in the gateway route.' },
)

export const HttpGatewayRouteHeadersSchema = t.Array(HttpGatewayRouteHeaderSchema, {
  minItems: 1,
  maxItems: 10,
})

export const HttpMethodSchema = t.UnionEnum(
  ['GET', 'HEAD', 'POST', 'PUT', 'DELETE', 'CONNECT', 'OPTIONS', 'TRACE', 'PATCH'],
  { default: undefined },
)

export const HttpPathRegexSchema = t.String({ minLength: 1, maxLength: 255 })

export const HttpPathMatchSchema = t.Object(
  {
    exact: t.Optional(t.Intersect([HttpPathExactSchema, t.Unknown()])),
    regex: t.Optional(t.Intersect([HttpPathRegexSchema, t.Unknown()])),
  },
  { description: 'An object representing the path to match in the request.' },
)

export const QueryParameterMatchSchema = t.Object(
  { exact: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'An object representing the query parameter to match.' },
)

export const QueryParameterNameSchema = t.String()

export const HttpQueryParameterSchema = t.Object(
  {
    match: t.Optional(t.Intersect([QueryParameterMatchSchema, t.Unknown()])),
    name: t.Intersect([QueryParameterNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents the query parameter in the request.' },
)

export const HttpQueryParametersSchema = t.Array(HttpQueryParameterSchema, {
  minItems: 1,
  maxItems: 10,
})

export const HttpGatewayRouteMatchSchema = t.Object(
  {
    headers: t.Optional(t.Intersect([HttpGatewayRouteHeadersSchema, t.Unknown()])),
    hostname: t.Optional(t.Intersect([GatewayRouteHostnameMatchSchema, t.Unknown()])),
    method: t.Optional(t.Intersect([HttpMethodSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([HttpPathMatchSchema, t.Unknown()])),
    port: t.Optional(t.Intersect([ListenerPortSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    queryParameters: t.Optional(t.Intersect([HttpQueryParametersSchema, t.Unknown()])),
  },
  { description: 'An object that represents the criteria for determining a request match.' },
)

export const HttpGatewayRouteSchema = t.Object(
  {
    action: t.Intersect([HttpGatewayRouteActionSchema, t.Unknown()]),
    match: t.Intersect([HttpGatewayRouteMatchSchema, t.Unknown()]),
  },
  { description: 'An object that represents an HTTP gateway route.' },
)

export const GatewayRoutePrioritySchema = t.Integer({ minimum: 0, maximum: 1000 })

export const GatewayRouteSpecSchema = t.Object(
  {
    grpcRoute: t.Optional(t.Intersect([GrpcGatewayRouteSchema, t.Unknown()])),
    http2Route: t.Optional(t.Intersect([HttpGatewayRouteSchema, t.Unknown()])),
    httpRoute: t.Optional(t.Intersect([HttpGatewayRouteSchema, t.Unknown()])),
    priority: t.Optional(t.Intersect([GatewayRoutePrioritySchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents a gateway route specification. Specify one gateway route type.',
  },
)

export const GatewayRouteStatusCodeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
  default: undefined,
})

export const GatewayRouteStatusSchema = t.Object(
  { status: t.Intersect([GatewayRouteStatusCodeSchema, t.Unknown()]) },
  { description: 'An object that represents the current status of a gateway route.' },
)

export const GatewayRouteDataSchema = t.Object(
  {
    gatewayRouteName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metadata: ResourceMetadataSchema,
    spec: t.Intersect([GatewayRouteSpecSchema, t.Unknown()]),
    status: t.Intersect([GatewayRouteStatusSchema, t.Unknown()]),
    virtualGatewayName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a gateway route returned by a describe operation.' },
)

export const CreateGatewayRouteOutputSchema = t.Object({
  gatewayRoute: t.Intersect([GatewayRouteDataSchema, t.Unknown()]),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagRefSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Optional metadata that you apply to a resource to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export const NotFoundExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const EgressFilterTypeSchema = t.UnionEnum(['ALLOW_ALL', 'DROP_ALL'], { default: undefined })

export const EgressFilterSchema = t.Object(
  { type: t.Intersect([EgressFilterTypeSchema, t.Unknown()]) },
  { description: 'An object that represents the egress filter rules for a service mesh.' },
)

export const IpPreferenceSchema = t.UnionEnum(
  ['IPv6_PREFERRED', 'IPv4_PREFERRED', 'IPv4_ONLY', 'IPv6_ONLY'],
  { default: undefined },
)

export const MeshServiceDiscoverySchema = t.Object(
  { ipPreference: t.Optional(t.Intersect([IpPreferenceSchema, t.Unknown()])) },
  {
    description: 'An object that represents the service discovery information for a service mesh.',
  },
)

export const MeshSpecSchema = t.Object(
  {
    egressFilter: t.Optional(t.Intersect([EgressFilterSchema, t.Unknown()])),
    serviceDiscovery: t.Optional(MeshServiceDiscoverySchema),
  },
  { description: 'An object that represents the specification of a service mesh.' },
)

export const MeshStatusCodeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
  default: undefined,
})

export const MeshStatusSchema = t.Object(
  { status: t.Optional(t.Intersect([MeshStatusCodeSchema, t.Unknown()])) },
  { description: 'An object that represents the status of a service mesh.' },
)

export const MeshDataSchema = t.Object(
  {
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metadata: t.Intersect([ResourceMetadataSchema, t.Unknown()]),
    spec: t.Intersect([MeshSpecSchema, t.Unknown()]),
    status: t.Intersect([MeshStatusSchema, t.Unknown()]),
  },
  { description: 'An object that represents a service mesh returned by a describe operation.' },
)

export const CreateMeshOutputSchema = t.Object(
  { mesh: t.Intersect([MeshDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const PercentIntSchema = t.Integer({ minimum: 0, maximum: 100 })

export const WeightedTargetSchema = t.Object(
  {
    port: t.Optional(t.Intersect([ListenerPortSchema, t.Unknown()])),
    virtualNode: t.Intersect([ResourceNameSchema, t.Unknown()]),
    weight: t.Intersect([PercentIntSchema, t.Unknown()]),
  },
  {
    description:
      'An object that represents a target and its relative weight. Traffic is distributed across targets according to their relative weight. For example, a weighted target with a relative weight of 50 receives five times as much traffic as one with a relative weight of 10. The total weight for all targets combined must be less than or equal to 100.',
  },
)

export const WeightedTargetsSchema = t.Array(WeightedTargetSchema, { minItems: 1, maxItems: 10 })

export const GrpcRouteActionSchema = t.Object(
  { weightedTargets: t.Intersect([WeightedTargetsSchema, t.Unknown()]) },
  { description: 'An object that represents the action to take if a match is determined.' },
)

export const GrpcRouteMetadataMatchMethodSchema = t.Object(
  {
    exact: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    range: t.Optional(t.Intersect([MatchRangeSchema, t.Unknown()])),
    regex: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
    suffix: t.Optional(t.Intersect([HeaderMatchSchema, t.Unknown()])),
  },
  { description: 'An object that represents the match method. Specify one of the match values.' },
)

export const GrpcRouteMetadataSchema = t.Object(
  {
    invert: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    match: t.Optional(t.Intersect([GrpcRouteMetadataMatchMethodSchema, t.Unknown()])),
    name: t.Intersect([HeaderNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents the match metadata for the route.' },
)

export const GrpcRouteMetadataListSchema = t.Array(GrpcRouteMetadataSchema, {
  minItems: 1,
  maxItems: 10,
})

export const MethodNameSchema = t.String({ minLength: 1, maxLength: 50 })

export const GrpcRouteMatchSchema = t.Object(
  {
    metadata: t.Optional(t.Intersect([GrpcRouteMetadataListSchema, t.Unknown()])),
    methodName: t.Optional(t.Intersect([MethodNameSchema, t.Unknown()])),
    port: t.Optional(t.Intersect([ListenerPortSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
  },
  { description: 'An object that represents the criteria for determining a request match.' },
)

export const GrpcRetryPolicyEventSchema = t.UnionEnum(
  ['cancelled', 'deadline-exceeded', 'internal', 'resource-exhausted', 'unavailable'],
  { default: undefined },
)

export const GrpcRetryPolicyEventsSchema = t.Array(GrpcRetryPolicyEventSchema, {
  minItems: 1,
  maxItems: 5,
})

export const HttpRetryPolicyEventSchema = t.String({ minLength: 1, maxLength: 25 })

export const HttpRetryPolicyEventsSchema = t.Array(HttpRetryPolicyEventSchema, {
  minItems: 1,
  maxItems: 25,
})

export const MaxRetriesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DurationUnitSchema = t.UnionEnum(['s', 'ms'], { default: undefined })

export const DurationValueSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DurationSchema = t.Object(
  {
    unit: t.Optional(t.Intersect([DurationUnitSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([DurationValueSchema, t.Unknown()])),
  },
  { description: 'An object that represents a duration of time.' },
)

export const TcpRetryPolicyEventSchema = t.Literal('connection-error')

export const TcpRetryPolicyEventsSchema = t.Array(TcpRetryPolicyEventSchema, {
  minItems: 1,
  maxItems: 1,
})

export const GrpcRetryPolicySchema = t.Object(
  {
    grpcRetryEvents: t.Optional(t.Intersect([GrpcRetryPolicyEventsSchema, t.Unknown()])),
    httpRetryEvents: t.Optional(t.Intersect([HttpRetryPolicyEventsSchema, t.Unknown()])),
    maxRetries: t.Intersect([MaxRetriesSchema, t.Unknown()]),
    perRetryTimeout: t.Intersect([DurationSchema, t.Unknown()]),
    tcpRetryEvents: t.Optional(t.Intersect([TcpRetryPolicyEventsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  },
)

export const GrpcTimeoutSchema = t.Object(
  {
    idle: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    perRequest: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
  },
  { description: 'An object that represents types of timeouts. ' },
)

export const GrpcRouteSchema = t.Object(
  {
    action: t.Intersect([GrpcRouteActionSchema, t.Unknown()]),
    match: t.Intersect([GrpcRouteMatchSchema, t.Unknown()]),
    retryPolicy: t.Optional(t.Intersect([GrpcRetryPolicySchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([GrpcTimeoutSchema, t.Unknown()])),
  },
  { description: 'An object that represents a gRPC route type.' },
)

export const HttpRouteActionSchema = t.Object(
  { weightedTargets: t.Intersect([WeightedTargetsSchema, t.Unknown()]) },
  { description: 'An object that represents the action to take if a match is determined.' },
)

export const HttpRouteHeaderSchema = t.Object(
  {
    invert: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    match: t.Optional(t.Intersect([HeaderMatchMethodSchema, t.Unknown()])),
    name: t.Intersect([HeaderNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents the HTTP header in the request.' },
)

export const HttpRouteHeadersSchema = t.Array(HttpRouteHeaderSchema, { minItems: 1, maxItems: 10 })

export const HttpSchemeSchema = t.UnionEnum(['http', 'https'], { default: undefined })

export const HttpRouteMatchSchema = t.Object(
  {
    headers: t.Optional(t.Intersect([HttpRouteHeadersSchema, t.Unknown()])),
    method: t.Optional(t.Intersect([HttpMethodSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([HttpPathMatchSchema, t.Unknown()])),
    port: t.Optional(t.Intersect([ListenerPortSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    queryParameters: t.Optional(t.Intersect([HttpQueryParametersSchema, t.Unknown()])),
    scheme: t.Optional(t.Intersect([HttpSchemeSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the requirements for a route to match HTTP requests for a virtual router.',
  },
)

export const HttpRetryPolicySchema = t.Object(
  {
    httpRetryEvents: t.Optional(t.Intersect([HttpRetryPolicyEventsSchema, t.Unknown()])),
    maxRetries: t.Intersect([MaxRetriesSchema, t.Unknown()]),
    perRetryTimeout: t.Intersect([DurationSchema, t.Unknown()]),
    tcpRetryEvents: t.Optional(t.Intersect([TcpRetryPolicyEventsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  },
)

export const HttpTimeoutSchema = t.Object(
  {
    idle: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    perRequest: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
  },
  { description: 'An object that represents types of timeouts. ' },
)

export const HttpRouteSchema = t.Object(
  {
    action: t.Intersect([HttpRouteActionSchema, t.Unknown()]),
    match: t.Intersect([HttpRouteMatchSchema, t.Unknown()]),
    retryPolicy: t.Optional(t.Intersect([HttpRetryPolicySchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([HttpTimeoutSchema, t.Unknown()])),
  },
  { description: 'An object that represents an HTTP or HTTP/2 route type.' },
)

export const RoutePrioritySchema = t.Integer({ minimum: 0, maximum: 1000 })

export const TcpRouteActionSchema = t.Object(
  { weightedTargets: t.Intersect([WeightedTargetsSchema, t.Unknown()]) },
  { description: 'An object that represents the action to take if a match is determined.' },
)

export const TcpRouteMatchSchema = t.Object(
  { port: t.Optional(t.Intersect([ListenerPortSchema, t.Unknown()])) },
  { description: 'An object representing the TCP route to match.' },
)

export const TcpTimeoutSchema = t.Object(
  { idle: t.Optional(t.Intersect([DurationSchema, t.Unknown()])) },
  { description: 'An object that represents types of timeouts. ' },
)

export const TcpRouteSchema = t.Object(
  {
    action: t.Intersect([TcpRouteActionSchema, t.Unknown()]),
    match: t.Optional(t.Intersect([TcpRouteMatchSchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([TcpTimeoutSchema, t.Unknown()])),
  },
  { description: 'An object that represents a TCP route type.' },
)

export const RouteSpecSchema = t.Object(
  {
    grpcRoute: t.Optional(t.Intersect([GrpcRouteSchema, t.Unknown()])),
    http2Route: t.Optional(t.Intersect([HttpRouteSchema, t.Unknown()])),
    httpRoute: t.Optional(t.Intersect([HttpRouteSchema, t.Unknown()])),
    priority: t.Optional(t.Intersect([RoutePrioritySchema, t.Unknown()])),
    tcpRoute: t.Optional(t.Intersect([TcpRouteSchema, t.Unknown()])),
  },
  { description: 'An object that represents a route specification. Specify one route type.' },
)

export const RouteStatusCodeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
  default: undefined,
})

export const RouteStatusSchema = t.Object(
  { status: t.Intersect([RouteStatusCodeSchema, t.Unknown()]) },
  { description: 'An object that represents the current status of a route.' },
)

export const RouteDataSchema = t.Object(
  {
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metadata: t.Intersect([ResourceMetadataSchema, t.Unknown()]),
    routeName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Intersect([RouteSpecSchema, t.Unknown()]),
    status: t.Intersect([RouteStatusSchema, t.Unknown()]),
    virtualRouterName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a route returned by a describe operation.' },
)

export const CreateRouteOutputSchema = t.Object(
  { route: t.Intersect([RouteDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const FilePathSchema = t.String({ minLength: 1, maxLength: 255 })

export const VirtualGatewayListenerTlsFileCertificateSchema = t.Object(
  {
    certificateChain: t.Intersect([FilePathSchema, t.Unknown()]),
    privateKey: t.Intersect([FilePathSchema, t.Unknown()]),
  },
  {
    description:
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  },
)

export const VirtualGatewaySdsSecretNameSchema = t.String()

export const VirtualGatewayListenerTlsSdsCertificateSchema = t.Object(
  { secretName: t.Intersect([VirtualGatewaySdsSecretNameSchema, t.Unknown()]) },
  {
    description:
      'An object that represents the virtual gateway\'s listener\'s Secret Discovery Service certificate.The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh<a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info. ',
  },
)

export const VirtualGatewayClientTlsCertificateSchema = t.Object(
  {
    file: t.Optional(t.Intersect([VirtualGatewayListenerTlsFileCertificateSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([VirtualGatewayListenerTlsSdsCertificateSchema, t.Unknown()])),
  },
  {
    description:
      "An object that represents the virtual gateway's client's Transport Layer Security (TLS) certificate.",
  },
)

export const PortNumberSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const PortSetSchema = t.Array(PortNumberSchema)

export const SubjectAlternativeNameSchema = t.String({ minLength: 1, maxLength: 254 })

export const SubjectAlternativeNameListSchema = t.Array(SubjectAlternativeNameSchema)

export const SubjectAlternativeNameMatchersSchema = t.Object(
  { exact: t.Intersect([SubjectAlternativeNameListSchema, t.Unknown()]) },
  {
    description:
      'An object that represents the methods by which a subject alternative name on a peer Transport Layer Security (TLS) certificate can be matched.',
  },
)

export const SubjectAlternativeNamesSchema = t.Object(
  { match: t.Intersect([SubjectAlternativeNameMatchersSchema, t.Unknown()]) },
  {
    description:
      'An object that represents the subject alternative names secured by the certificate.',
  },
)

export const VirtualGatewayCertificateAuthorityArnsSchema = t.Array(ArnSchema, {
  minItems: 1,
  maxItems: 3,
})

export const VirtualGatewayTlsValidationContextAcmTrustSchema = t.Object(
  {
    certificateAuthorityArns: t.Intersect([
      VirtualGatewayCertificateAuthorityArnsSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  },
)

export const VirtualGatewayTlsValidationContextFileTrustSchema = t.Object(
  { certificateChain: t.Intersect([FilePathSchema, t.Unknown()]) },
  {
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  },
)

export const VirtualGatewayTlsValidationContextSdsTrustSchema = t.Object(
  { secretName: t.Intersect([VirtualGatewaySdsSecretNameSchema, t.Unknown()]) },
  {
    description:
      'An object that represents a virtual gateway\'s listener\'s Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  },
)

export const VirtualGatewayTlsValidationContextTrustSchema = t.Object(
  {
    acm: t.Optional(t.Intersect([VirtualGatewayTlsValidationContextAcmTrustSchema, t.Unknown()])),
    file: t.Optional(t.Intersect([VirtualGatewayTlsValidationContextFileTrustSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([VirtualGatewayTlsValidationContextSdsTrustSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust.',
  },
)

export const VirtualGatewayTlsValidationContextSchema = t.Object(
  {
    subjectAlternativeNames: t.Optional(t.Intersect([SubjectAlternativeNamesSchema, t.Unknown()])),
    trust: t.Intersect([VirtualGatewayTlsValidationContextTrustSchema, t.Unknown()]),
  },
  { description: 'An object that represents a Transport Layer Security (TLS) validation context.' },
)

export const VirtualGatewayClientPolicyTlsSchema = t.Object(
  {
    certificate: t.Optional(t.Intersect([VirtualGatewayClientTlsCertificateSchema, t.Unknown()])),
    enforce: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ports: t.Optional(t.Intersect([PortSetSchema, t.Unknown()])),
    validation: t.Intersect([VirtualGatewayTlsValidationContextSchema, t.Unknown()]),
  },
  { description: 'An object that represents a Transport Layer Security (TLS) client policy.' },
)

export const VirtualGatewayClientPolicySchema = t.Object(
  { tls: t.Optional(t.Intersect([VirtualGatewayClientPolicyTlsSchema, t.Unknown()])) },
  { description: 'An object that represents a client policy.' },
)

export const VirtualGatewayBackendDefaultsSchema = t.Object(
  { clientPolicy: t.Optional(t.Intersect([VirtualGatewayClientPolicySchema, t.Unknown()])) },
  { description: 'An object that represents the default properties for a backend.' },
)

export const MaxRequestsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const VirtualGatewayGrpcConnectionPoolSchema = t.Object(
  { maxRequests: t.Intersect([MaxRequestsSchema, t.Unknown()]) },
  { description: 'An object that represents a type of connection pool.' },
)

export const MaxConnectionsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaxPendingRequestsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const VirtualGatewayHttpConnectionPoolSchema = t.Object(
  {
    maxConnections: t.Intersect([MaxConnectionsSchema, t.Unknown()]),
    maxPendingRequests: t.Optional(t.Intersect([MaxPendingRequestsSchema, t.Unknown()])),
  },
  { description: 'An object that represents a type of connection pool.' },
)

export const VirtualGatewayHttp2ConnectionPoolSchema = t.Object(
  { maxRequests: t.Intersect([MaxRequestsSchema, t.Unknown()]) },
  { description: 'An object that represents a type of connection pool.' },
)

export const VirtualGatewayConnectionPoolSchema = t.Object(
  {
    grpc: t.Optional(t.Intersect([VirtualGatewayGrpcConnectionPoolSchema, t.Unknown()])),
    http: t.Optional(t.Intersect([VirtualGatewayHttpConnectionPoolSchema, t.Unknown()])),
    http2: t.Optional(t.Intersect([VirtualGatewayHttp2ConnectionPoolSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that represents the type of virtual gateway connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p>',
  },
)

export const VirtualGatewayHealthCheckThresholdSchema = t.Integer({ minimum: 2, maximum: 10 })

export const VirtualGatewayHealthCheckIntervalMillisSchema = t.Integer({
  minimum: 5000,
  maximum: 300000,
})

export const VirtualGatewayPortProtocolSchema = t.UnionEnum(['http', 'http2', 'grpc'], {
  default: undefined,
})

export const VirtualGatewayHealthCheckTimeoutMillisSchema = t.Integer({
  minimum: 2000,
  maximum: 60000,
})

export const VirtualGatewayHealthCheckPolicySchema = t.Object(
  {
    healthyThreshold: t.Intersect([VirtualGatewayHealthCheckThresholdSchema, t.Unknown()]),
    intervalMillis: t.Intersect([VirtualGatewayHealthCheckIntervalMillisSchema, t.Unknown()]),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    port: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    protocol: t.Intersect([VirtualGatewayPortProtocolSchema, t.Unknown()]),
    timeoutMillis: t.Intersect([VirtualGatewayHealthCheckTimeoutMillisSchema, t.Unknown()]),
    unhealthyThreshold: t.Intersect([VirtualGatewayHealthCheckThresholdSchema, t.Unknown()]),
  },
  {
    description:
      "An object that represents the health check policy for a virtual gateway's listener.",
  },
)

export const VirtualGatewayPortMappingSchema = t.Object(
  {
    port: t.Intersect([PortNumberSchema, t.Unknown()]),
    protocol: t.Intersect([VirtualGatewayPortProtocolSchema, t.Unknown()]),
  },
  { description: 'An object that represents a port mapping.' },
)

export const VirtualGatewayListenerTlsAcmCertificateSchema = t.Object(
  { certificateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { description: 'An object that represents an Certificate Manager certificate.' },
)

export const VirtualGatewayListenerTlsCertificateSchema = t.Object(
  {
    acm: t.Optional(t.Intersect([VirtualGatewayListenerTlsAcmCertificateSchema, t.Unknown()])),
    file: t.Optional(t.Intersect([VirtualGatewayListenerTlsFileCertificateSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([VirtualGatewayListenerTlsSdsCertificateSchema, t.Unknown()])),
  },
  {
    description:
      "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  },
)

export const VirtualGatewayListenerTlsModeSchema = t.UnionEnum(
  ['STRICT', 'PERMISSIVE', 'DISABLED'],
  { default: undefined },
)

export const VirtualGatewayListenerTlsValidationContextTrustSchema = t.Object(
  {
    file: t.Optional(t.Intersect([VirtualGatewayTlsValidationContextFileTrustSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([VirtualGatewayTlsValidationContextSdsTrustSchema, t.Unknown()])),
  },
  {
    description:
      "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context trust.",
  },
)

export const VirtualGatewayListenerTlsValidationContextSchema = t.Object(
  {
    subjectAlternativeNames: t.Optional(t.Intersect([SubjectAlternativeNamesSchema, t.Unknown()])),
    trust: t.Intersect([VirtualGatewayListenerTlsValidationContextTrustSchema, t.Unknown()]),
  },
  {
    description:
      "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
  },
)

export const VirtualGatewayListenerTlsSchema = t.Object(
  {
    certificate: t.Intersect([VirtualGatewayListenerTlsCertificateSchema, t.Unknown()]),
    mode: t.Intersect([VirtualGatewayListenerTlsModeSchema, t.Unknown()]),
    validation: t.Optional(
      t.Intersect([VirtualGatewayListenerTlsValidationContextSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  },
)

export const VirtualGatewayListenerSchema = t.Object(
  {
    connectionPool: t.Optional(t.Intersect([VirtualGatewayConnectionPoolSchema, t.Unknown()])),
    healthCheck: t.Optional(t.Intersect([VirtualGatewayHealthCheckPolicySchema, t.Unknown()])),
    portMapping: t.Intersect([VirtualGatewayPortMappingSchema, t.Unknown()]),
    tls: t.Optional(t.Intersect([VirtualGatewayListenerTlsSchema, t.Unknown()])),
  },
  { description: 'An object that represents a listener for a virtual gateway.' },
)

export const VirtualGatewayListenersSchema = t.Array(VirtualGatewayListenerSchema)

export const JsonKeySchema = t.String({ minLength: 1, maxLength: 100 })

export const JsonValueSchema = t.String({ minLength: 1, maxLength: 100 })

export const JsonFormatRefSchema = t.Object(
  {
    key: t.Intersect([JsonKeySchema, t.Unknown()]),
    value: t.Intersect([JsonValueSchema, t.Unknown()]),
  },
  { description: 'An object that represents the key value pairs for the JSON.' },
)

export const JsonFormatSchema = t.Array(JsonFormatRefSchema)

export const TextFormatSchema = t.String({ minLength: 1, maxLength: 1000 })

export const LoggingFormatSchema = t.Object(
  {
    json: t.Optional(t.Intersect([JsonFormatSchema, t.Unknown()])),
    text: t.Optional(t.Intersect([TextFormatSchema, t.Unknown()])),
  },
  { description: 'An object that represents the format for the logs.' },
)

export const VirtualGatewayFileAccessLogSchema = t.Object(
  {
    format: t.Optional(t.Intersect([LoggingFormatSchema, t.Unknown()])),
    path: t.Intersect([FilePathSchema, t.Unknown()]),
  },
  { description: 'An object that represents an access log file.' },
)

export const VirtualGatewayAccessLogSchema = t.Object(
  { file: t.Optional(t.Intersect([VirtualGatewayFileAccessLogSchema, t.Unknown()])) },
  { description: 'The access log configuration for a virtual gateway.' },
)

export const VirtualGatewayLoggingSchema = t.Object(
  { accessLog: t.Optional(t.Intersect([VirtualGatewayAccessLogSchema, t.Unknown()])) },
  { description: 'An object that represents logging information.' },
)

export const VirtualGatewaySpecSchema = t.Object(
  {
    backendDefaults: t.Optional(t.Intersect([VirtualGatewayBackendDefaultsSchema, t.Unknown()])),
    listeners: t.Intersect([VirtualGatewayListenersSchema, t.Unknown()]),
    logging: t.Optional(VirtualGatewayLoggingSchema),
  },
  { description: 'An object that represents the specification of a service mesh resource.' },
)

export const VirtualGatewayStatusCodeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
  default: undefined,
})

export const VirtualGatewayStatusSchema = t.Object(
  { status: t.Intersect([VirtualGatewayStatusCodeSchema, t.Unknown()]) },
  { description: 'An object that represents the status of the mesh resource.' },
)

export const VirtualGatewayDataSchema = t.Object(
  {
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metadata: ResourceMetadataSchema,
    spec: t.Intersect([VirtualGatewaySpecSchema, t.Unknown()]),
    status: t.Intersect([VirtualGatewayStatusSchema, t.Unknown()]),
    virtualGatewayName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual gateway returned by a describe operation.' },
)

export const CreateVirtualGatewayOutputSchema = t.Object({
  virtualGateway: t.Intersect([VirtualGatewayDataSchema, t.Unknown()]),
})

export const ListenerTlsFileCertificateSchema = t.Object(
  {
    certificateChain: t.Intersect([FilePathSchema, t.Unknown()]),
    privateKey: t.Intersect([FilePathSchema, t.Unknown()]),
  },
  {
    description:
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  },
)

export const SdsSecretNameSchema = t.String()

export const ListenerTlsSdsCertificateSchema = t.Object(
  { secretName: t.Intersect([SdsSecretNameSchema, t.Unknown()]) },
  {
    description:
      'An object that represents the listener\'s Secret Discovery Service certificate. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  },
)

export const ClientTlsCertificateSchema = t.Object(
  {
    file: t.Optional(t.Intersect([ListenerTlsFileCertificateSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([ListenerTlsSdsCertificateSchema, t.Unknown()])),
  },
  { description: "An object that represents the client's certificate." },
)

export const CertificateAuthorityArnsSchema = t.Array(ArnSchema, { minItems: 1, maxItems: 3 })

export const TlsValidationContextAcmTrustSchema = t.Object(
  { certificateAuthorityArns: t.Intersect([CertificateAuthorityArnsSchema, t.Unknown()]) },
  {
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  },
)

export const TlsValidationContextFileTrustSchema = t.Object(
  { certificateChain: t.Intersect([FilePathSchema, t.Unknown()]) },
  {
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  },
)

export const TlsValidationContextSdsTrustSchema = t.Object(
  { secretName: t.Intersect([SdsSecretNameSchema, t.Unknown()]) },
  {
    description:
      'An object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  },
)

export const TlsValidationContextTrustSchema = t.Object(
  {
    acm: t.Optional(t.Intersect([TlsValidationContextAcmTrustSchema, t.Unknown()])),
    file: t.Optional(t.Intersect([TlsValidationContextFileTrustSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([TlsValidationContextSdsTrustSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust.',
  },
)

export const TlsValidationContextSchema = t.Object(
  {
    subjectAlternativeNames: t.Optional(t.Intersect([SubjectAlternativeNamesSchema, t.Unknown()])),
    trust: t.Intersect([TlsValidationContextTrustSchema, t.Unknown()]),
  },
  {
    description:
      'An object that represents how the proxy will validate its peer during Transport Layer Security (TLS) negotiation.',
  },
)

export const ClientPolicyTlsSchema = t.Object(
  {
    certificate: t.Optional(t.Intersect([ClientTlsCertificateSchema, t.Unknown()])),
    enforce: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ports: t.Optional(t.Intersect([PortSetSchema, t.Unknown()])),
    validation: t.Intersect([TlsValidationContextSchema, t.Unknown()]),
  },
  {
    description:
      'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
  },
)

export const ClientPolicySchema = t.Object(
  { tls: t.Optional(t.Intersect([ClientPolicyTlsSchema, t.Unknown()])) },
  { description: 'An object that represents a client policy.' },
)

export const BackendDefaultsSchema = t.Object(
  { clientPolicy: t.Optional(t.Intersect([ClientPolicySchema, t.Unknown()])) },
  { description: 'An object that represents the default properties for a backend.' },
)

export const VirtualServiceBackendSchema = t.Object(
  {
    clientPolicy: t.Optional(t.Intersect([ClientPolicySchema, t.Unknown()])),
    virtualServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual service backend for a virtual node.' },
)

export const BackendSchema = t.Object(
  { virtualService: t.Optional(t.Intersect([VirtualServiceBackendSchema, t.Unknown()])) },
  {
    description:
      'An object that represents the backends that a virtual node is expected to send outbound traffic to.',
  },
)

export const BackendsSchema = t.Array(BackendSchema)

export const VirtualNodeGrpcConnectionPoolSchema = t.Object(
  { maxRequests: t.Intersect([MaxRequestsSchema, t.Unknown()]) },
  { description: 'An object that represents a type of connection pool.' },
)

export const VirtualNodeHttpConnectionPoolSchema = t.Object(
  {
    maxConnections: t.Intersect([MaxConnectionsSchema, t.Unknown()]),
    maxPendingRequests: t.Optional(t.Intersect([MaxPendingRequestsSchema, t.Unknown()])),
  },
  { description: 'An object that represents a type of connection pool.' },
)

export const VirtualNodeHttp2ConnectionPoolSchema = t.Object(
  { maxRequests: t.Intersect([MaxRequestsSchema, t.Unknown()]) },
  { description: 'An object that represents a type of connection pool.' },
)

export const VirtualNodeTcpConnectionPoolSchema = t.Object(
  { maxConnections: t.Intersect([MaxConnectionsSchema, t.Unknown()]) },
  { description: 'An object that represents a type of connection pool.' },
)

export const VirtualNodeConnectionPoolSchema = t.Object(
  {
    grpc: t.Optional(t.Intersect([VirtualNodeGrpcConnectionPoolSchema, t.Unknown()])),
    http: t.Optional(t.Intersect([VirtualNodeHttpConnectionPoolSchema, t.Unknown()])),
    http2: t.Optional(t.Intersect([VirtualNodeHttp2ConnectionPoolSchema, t.Unknown()])),
    tcp: t.Optional(t.Intersect([VirtualNodeTcpConnectionPoolSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that represents the type of virtual node connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p> <p/>',
  },
)

export const HealthCheckThresholdSchema = t.Integer({ minimum: 2, maximum: 10 })

export const HealthCheckIntervalMillisSchema = t.Integer({ minimum: 5000, maximum: 300000 })

export const PortProtocolSchema = t.UnionEnum(['http', 'tcp', 'http2', 'grpc'], {
  default: undefined,
})

export const HealthCheckTimeoutMillisSchema = t.Integer({ minimum: 2000, maximum: 60000 })

export const HealthCheckPolicySchema = t.Object(
  {
    healthyThreshold: t.Intersect([HealthCheckThresholdSchema, t.Unknown()]),
    intervalMillis: t.Intersect([HealthCheckIntervalMillisSchema, t.Unknown()]),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    port: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    protocol: t.Intersect([PortProtocolSchema, t.Unknown()]),
    timeoutMillis: t.Intersect([HealthCheckTimeoutMillisSchema, t.Unknown()]),
    unhealthyThreshold: t.Intersect([HealthCheckThresholdSchema, t.Unknown()]),
  },
  {
    description: "An object that represents the health check policy for a virtual node's listener.",
  },
)

export const OutlierDetectionMaxEjectionPercentSchema = t.Integer({ minimum: 0, maximum: 100 })

export const OutlierDetectionMaxServerErrorsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const OutlierDetectionSchema = t.Object(
  {
    baseEjectionDuration: t.Intersect([DurationSchema, t.Unknown()]),
    interval: t.Intersect([DurationSchema, t.Unknown()]),
    maxEjectionPercent: t.Intersect([OutlierDetectionMaxEjectionPercentSchema, t.Unknown()]),
    maxServerErrors: t.Intersect([OutlierDetectionMaxServerErrorsSchema, t.Unknown()]),
  },
  { description: "An object that represents the outlier detection for a virtual node's listener." },
)

export const PortMappingSchema = t.Object(
  {
    port: t.Intersect([PortNumberSchema, t.Unknown()]),
    protocol: t.Intersect([PortProtocolSchema, t.Unknown()]),
  },
  { description: 'An object that represents a port mapping.' },
)

export const ListenerTimeoutSchema = t.Object(
  {
    grpc: t.Optional(t.Intersect([GrpcTimeoutSchema, t.Unknown()])),
    http: t.Optional(t.Intersect([HttpTimeoutSchema, t.Unknown()])),
    http2: t.Optional(t.Intersect([HttpTimeoutSchema, t.Unknown()])),
    tcp: t.Optional(t.Intersect([TcpTimeoutSchema, t.Unknown()])),
  },
  { description: 'An object that represents timeouts for different protocols.' },
)

export const ListenerTlsAcmCertificateSchema = t.Object(
  { certificateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { description: 'An object that represents an Certificate Manager certificate.' },
)

export const ListenerTlsCertificateSchema = t.Object(
  {
    acm: t.Optional(t.Intersect([ListenerTlsAcmCertificateSchema, t.Unknown()])),
    file: t.Optional(t.Intersect([ListenerTlsFileCertificateSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([ListenerTlsSdsCertificateSchema, t.Unknown()])),
  },
  {
    description:
      "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  },
)

export const ListenerTlsModeSchema = t.UnionEnum(['STRICT', 'PERMISSIVE', 'DISABLED'], {
  default: undefined,
})

export const ListenerTlsValidationContextTrustSchema = t.Object(
  {
    file: t.Optional(t.Intersect([TlsValidationContextFileTrustSchema, t.Unknown()])),
    sds: t.Optional(t.Intersect([TlsValidationContextSdsTrustSchema, t.Unknown()])),
  },
  {
    description:
      "An object that represents a listener's Transport Layer Security (TLS) validation context trust.",
  },
)

export const ListenerTlsValidationContextSchema = t.Object(
  {
    subjectAlternativeNames: t.Optional(t.Intersect([SubjectAlternativeNamesSchema, t.Unknown()])),
    trust: t.Intersect([ListenerTlsValidationContextTrustSchema, t.Unknown()]),
  },
  {
    description:
      "An object that represents a listener's Transport Layer Security (TLS) validation context.",
  },
)

export const ListenerTlsSchema = t.Object(
  {
    certificate: t.Intersect([ListenerTlsCertificateSchema, t.Unknown()]),
    mode: t.Intersect([ListenerTlsModeSchema, t.Unknown()]),
    validation: t.Optional(t.Intersect([ListenerTlsValidationContextSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  },
)

export const ListenerSchema = t.Object(
  {
    connectionPool: t.Optional(t.Intersect([VirtualNodeConnectionPoolSchema, t.Unknown()])),
    healthCheck: t.Optional(t.Intersect([HealthCheckPolicySchema, t.Unknown()])),
    outlierDetection: t.Optional(t.Intersect([OutlierDetectionSchema, t.Unknown()])),
    portMapping: t.Intersect([PortMappingSchema, t.Unknown()]),
    timeout: t.Optional(t.Intersect([ListenerTimeoutSchema, t.Unknown()])),
    tls: t.Optional(t.Intersect([ListenerTlsSchema, t.Unknown()])),
  },
  { description: 'An object that represents a listener for a virtual node.' },
)

export const ListenersSchema = t.Array(ListenerSchema)

export const FileAccessLogSchema = t.Object(
  {
    format: t.Optional(t.Intersect([LoggingFormatSchema, t.Unknown()])),
    path: t.Intersect([FilePathSchema, t.Unknown()]),
  },
  { description: 'An object that represents an access log file.' },
)

export const AccessLogSchema = t.Object(
  { file: t.Optional(t.Intersect([FileAccessLogSchema, t.Unknown()])) },
  { description: 'An object that represents the access logging information for a virtual node.' },
)

export const LoggingSchema = t.Object(
  { accessLog: t.Optional(t.Intersect([AccessLogSchema, t.Unknown()])) },
  { description: 'An object that represents the logging information for a virtual node.' },
)

export const AwsCloudMapInstanceAttributeKeySchema = t.String({
  pattern: '^[a-zA-Z0-9!-~]+$',
  minLength: 1,
  maxLength: 255,
})

export const AwsCloudMapInstanceAttributeValueSchema = t.String({
  pattern: '^([a-zA-Z0-9!-~][  a-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$',
  minLength: 1,
  maxLength: 1024,
})

export const AwsCloudMapInstanceAttributeSchema = t.Object(
  {
    key: t.Intersect([AwsCloudMapInstanceAttributeKeySchema, t.Unknown()]),
    value: t.Intersect([AwsCloudMapInstanceAttributeValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>An object that represents the Cloud Map attribute information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  },
)

export const AwsCloudMapInstanceAttributesSchema = t.Array(AwsCloudMapInstanceAttributeSchema)

export const AwsCloudMapNameSchema = t.String({ minLength: 1, maxLength: 1024 })

export const AwsCloudMapServiceDiscoverySchema = t.Object(
  {
    attributes: t.Optional(t.Intersect([AwsCloudMapInstanceAttributesSchema, t.Unknown()])),
    ipPreference: t.Optional(t.Intersect([IpPreferenceSchema, t.Unknown()])),
    namespaceName: t.Intersect([AwsCloudMapNameSchema, t.Unknown()]),
    serviceName: t.Intersect([AwsCloudMapNameSchema, t.Unknown()]),
  },
  {
    description:
      '<p>An object that represents the Cloud Map service discovery information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  },
)

export const HostnameSchema = t.String()

export const DnsResponseTypeSchema = t.UnionEnum(['LOADBALANCER', 'ENDPOINTS'], {
  default: undefined,
})

export const DnsServiceDiscoverySchema = t.Object(
  {
    hostname: t.Intersect([HostnameSchema, t.Unknown()]),
    ipPreference: t.Optional(t.Intersect([IpPreferenceSchema, t.Unknown()])),
    responseType: t.Optional(t.Intersect([DnsResponseTypeSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the DNS service discovery information for your virtual node.',
  },
)

export const ServiceDiscoverySchema = t.Object(
  {
    awsCloudMap: t.Optional(t.Intersect([AwsCloudMapServiceDiscoverySchema, t.Unknown()])),
    dns: t.Optional(t.Intersect([DnsServiceDiscoverySchema, t.Unknown()])),
  },
  {
    description: 'An object that represents the service discovery information for a virtual node.',
  },
)

export const VirtualNodeSpecSchema = t.Object(
  {
    backendDefaults: t.Optional(t.Intersect([BackendDefaultsSchema, t.Unknown()])),
    backends: t.Optional(t.Intersect([BackendsSchema, t.Unknown()])),
    listeners: t.Optional(t.Intersect([ListenersSchema, t.Unknown()])),
    logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
    serviceDiscovery: t.Optional(t.Intersect([ServiceDiscoverySchema, t.Unknown()])),
  },
  { description: 'An object that represents the specification of a virtual node.' },
)

export const VirtualNodeStatusCodeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
  default: undefined,
})

export const VirtualNodeStatusSchema = t.Object(
  { status: t.Intersect([VirtualNodeStatusCodeSchema, t.Unknown()]) },
  { description: 'An object that represents the current status of the virtual node.' },
)

export const VirtualNodeDataSchema = t.Object(
  {
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metadata: t.Intersect([ResourceMetadataSchema, t.Unknown()]),
    spec: t.Intersect([VirtualNodeSpecSchema, t.Unknown()]),
    status: t.Intersect([VirtualNodeStatusSchema, t.Unknown()]),
    virtualNodeName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual node returned by a describe operation.' },
)

export const CreateVirtualNodeOutputSchema = t.Object(
  { virtualNode: t.Intersect([VirtualNodeDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const VirtualRouterListenerSchema = t.Object(
  { portMapping: PortMappingSchema },
  { description: 'An object that represents a virtual router listener.' },
)

export const VirtualRouterListenersSchema = t.Array(VirtualRouterListenerSchema)

export const VirtualRouterSpecSchema = t.Object(
  { listeners: t.Optional(t.Intersect([VirtualRouterListenersSchema, t.Unknown()])) },
  { description: 'An object that represents the specification of a virtual router.' },
)

export const VirtualRouterStatusCodeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
  default: undefined,
})

export const VirtualRouterStatusSchema = t.Object(
  { status: t.Intersect([VirtualRouterStatusCodeSchema, t.Unknown()]) },
  { description: 'An object that represents the status of a virtual router. ' },
)

export const VirtualRouterDataSchema = t.Object(
  {
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metadata: t.Intersect([ResourceMetadataSchema, t.Unknown()]),
    spec: t.Intersect([VirtualRouterSpecSchema, t.Unknown()]),
    status: t.Intersect([VirtualRouterStatusSchema, t.Unknown()]),
    virtualRouterName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual router returned by a describe operation.' },
)

export const CreateVirtualRouterOutputSchema = t.Object(
  { virtualRouter: t.Intersect([VirtualRouterDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const VirtualNodeServiceProviderSchema = t.Object(
  { virtualNodeName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { description: 'An object that represents a virtual node service provider.' },
)

export const VirtualRouterServiceProviderSchema = t.Object(
  { virtualRouterName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { description: 'An object that represents a virtual node service provider.' },
)

export const VirtualServiceProviderSchema = t.Object(
  {
    virtualNode: t.Optional(t.Intersect([VirtualNodeServiceProviderSchema, t.Unknown()])),
    virtualRouter: t.Optional(t.Intersect([VirtualRouterServiceProviderSchema, t.Unknown()])),
  },
  { description: 'An object that represents the provider for a virtual service.' },
)

export const VirtualServiceSpecSchema = t.Object(
  { provider: t.Optional(t.Intersect([VirtualServiceProviderSchema, t.Unknown()])) },
  { description: 'An object that represents the specification of a virtual service.' },
)

export const VirtualServiceStatusCodeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'DELETED'], {
  default: undefined,
})

export const VirtualServiceStatusSchema = t.Object(
  { status: t.Intersect([VirtualServiceStatusCodeSchema, t.Unknown()]) },
  { description: 'An object that represents the status of a virtual service.' },
)

export const VirtualServiceDataSchema = t.Object(
  {
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metadata: ResourceMetadataSchema,
    spec: t.Intersect([VirtualServiceSpecSchema, t.Unknown()]),
    status: t.Intersect([VirtualServiceStatusSchema, t.Unknown()]),
    virtualServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual service returned by a describe operation.' },
)

export const CreateVirtualServiceOutputSchema = t.Object(
  { virtualService: t.Intersect([VirtualServiceDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteGatewayRouteOutputSchema = t.Object({
  gatewayRoute: t.Intersect([GatewayRouteDataSchema, t.Unknown()]),
})

export const ResourceInUseExceptionSchema = t.Unknown()

export const DeleteMeshOutputSchema = t.Object(
  { mesh: t.Intersect([MeshDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteRouteOutputSchema = t.Object(
  { route: t.Intersect([RouteDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteVirtualGatewayOutputSchema = t.Object({
  virtualGateway: t.Intersect([VirtualGatewayDataSchema, t.Unknown()]),
})

export const DeleteVirtualNodeOutputSchema = t.Object(
  { virtualNode: t.Intersect([VirtualNodeDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteVirtualRouterOutputSchema = t.Object(
  { virtualRouter: t.Intersect([VirtualRouterDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteVirtualServiceOutputSchema = t.Object(
  { virtualService: t.Intersect([VirtualServiceDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeGatewayRouteOutputSchema = t.Object({
  gatewayRoute: t.Intersect([GatewayRouteDataSchema, t.Unknown()]),
})

export const DescribeMeshOutputSchema = t.Object(
  { mesh: t.Intersect([MeshDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeRouteOutputSchema = t.Object(
  { route: t.Intersect([RouteDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeVirtualGatewayOutputSchema = t.Object({
  virtualGateway: t.Intersect([VirtualGatewayDataSchema, t.Unknown()]),
})

export const DescribeVirtualNodeOutputSchema = t.Object(
  { virtualNode: t.Intersect([VirtualNodeDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeVirtualRouterOutputSchema = t.Object(
  { virtualRouter: t.Intersect([VirtualRouterDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeVirtualServiceOutputSchema = t.Object(
  { virtualService: t.Intersect([VirtualServiceDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const GatewayRouteRefSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    gatewayRouteName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
    virtualGatewayName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a gateway route returned by a list operation.' },
)

export const GatewayRouteListSchema = t.Array(GatewayRouteRefSchema)

export const ListGatewayRoutesOutputSchema = t.Object({
  gatewayRoutes: t.Intersect([GatewayRouteListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MeshRefSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'An object that represents a service mesh returned by a list operation.' },
)

export const MeshListSchema = t.Array(MeshRefSchema)

export const ListMeshesOutputSchema = t.Object(
  {
    meshes: t.Intersect([MeshListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const RouteRefSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    routeName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
    virtualRouterName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a route returned by a list operation.' },
)

export const RouteListSchema = t.Array(RouteRefSchema)

export const ListRoutesOutputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    routes: t.Intersect([RouteListSchema, t.Unknown()]),
  },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const TagListSchema = t.Array(TagRefSchema, { minItems: 0, maxItems: 50 })

export const ListTagsForResourceOutputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const VirtualGatewayRefSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
    virtualGatewayName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual gateway returned by a list operation.' },
)

export const VirtualGatewayListSchema = t.Array(VirtualGatewayRefSchema)

export const ListVirtualGatewaysOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  virtualGateways: t.Intersect([VirtualGatewayListSchema, t.Unknown()]),
})

export const VirtualNodeRefSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
    virtualNodeName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual node returned by a list operation.' },
)

export const VirtualNodeListSchema = t.Array(VirtualNodeRefSchema)

export const ListVirtualNodesOutputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    virtualNodes: t.Intersect([VirtualNodeListSchema, t.Unknown()]),
  },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const VirtualRouterRefSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
    virtualRouterName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual router returned by a list operation.' },
)

export const VirtualRouterListSchema = t.Array(VirtualRouterRefSchema)

export const ListVirtualRoutersOutputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    virtualRouters: t.Intersect([VirtualRouterListSchema, t.Unknown()]),
  },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const VirtualServiceRefSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    meshOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    resourceOwner: t.Intersect([AccountIdSchema, t.Unknown()]),
    version: t.Intersect([LongSchema, t.Unknown()]),
    virtualServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { description: 'An object that represents a virtual service returned by a list operation.' },
)

export const VirtualServiceListSchema = t.Array(VirtualServiceRefSchema)

export const ListVirtualServicesOutputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    virtualServices: t.Intersect([VirtualServiceListSchema, t.Unknown()]),
  },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const TagResourceOutputSchema = t.Object(
  {},
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const UntagResourceOutputSchema = t.Object(
  {},
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateGatewayRouteOutputSchema = t.Object({
  gatewayRoute: t.Intersect([GatewayRouteDataSchema, t.Unknown()]),
})

export const UpdateMeshOutputSchema = t.Object(
  { mesh: MeshDataSchema },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateRouteOutputSchema = t.Object(
  { route: t.Intersect([RouteDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateVirtualGatewayOutputSchema = t.Object({
  virtualGateway: t.Intersect([VirtualGatewayDataSchema, t.Unknown()]),
})

export const UpdateVirtualNodeOutputSchema = t.Object(
  { virtualNode: t.Intersect([VirtualNodeDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateVirtualRouterOutputSchema = t.Object(
  { virtualRouter: t.Intersect([VirtualRouterDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateVirtualServiceOutputSchema = t.Object(
  { virtualService: t.Intersect([VirtualServiceDataSchema, t.Unknown()]) },
  { description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const CreateGatewayRouteInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    gatewayRouteName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Intersect([GatewayRouteSpecSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateGatewayRouteInput' },
)

export const CreateMeshInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    meshName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Optional(t.Intersect([MeshSpecSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const CreateRouteInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    routeName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Intersect([RouteSpecSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const CreateVirtualGatewayInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualGatewaySpecSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    virtualGatewayName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateVirtualGatewayInput' },
)

export const CreateVirtualNodeInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualNodeSpecSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    virtualNodeName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateVirtualNodeInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const CreateVirtualRouterInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualRouterSpecSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    virtualRouterName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const CreateVirtualServiceInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualServiceSpecSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    virtualServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { title: 'CreateVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteGatewayRouteInputSchema = t.Object({}, { title: 'DeleteGatewayRouteInput' })

export const DeleteMeshInputSchema = t.Object(
  {},
  { title: 'DeleteMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteRouteInputSchema = t.Object(
  {},
  { title: 'DeleteRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteVirtualGatewayInputSchema = t.Object({}, { title: 'DeleteVirtualGatewayInput' })

export const DeleteVirtualNodeInputSchema = t.Object(
  {},
  { title: 'DeleteVirtualNodeInput', description: 'Deletes a virtual node input.' },
)

export const DeleteVirtualRouterInputSchema = t.Object(
  {},
  { title: 'DeleteVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DeleteVirtualServiceInputSchema = t.Object(
  {},
  { title: 'DeleteVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeGatewayRouteInputSchema = t.Object({}, { title: 'DescribeGatewayRouteInput' })

export const DescribeMeshInputSchema = t.Object(
  {},
  { title: 'DescribeMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeRouteInputSchema = t.Object(
  {},
  { title: 'DescribeRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeVirtualGatewayInputSchema = t.Object(
  {},
  { title: 'DescribeVirtualGatewayInput' },
)

export const DescribeVirtualNodeInputSchema = t.Object(
  {},
  { title: 'DescribeVirtualNodeInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeVirtualRouterInputSchema = t.Object(
  {},
  { title: 'DescribeVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const DescribeVirtualServiceInputSchema = t.Object(
  {},
  { title: 'DescribeVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const ListGatewayRoutesLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListGatewayRoutesInputSchema = t.Object({}, { title: 'ListGatewayRoutesInput' })

export const ListMeshesLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListMeshesInputSchema = t.Object(
  {},
  { title: 'ListMeshesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const ListRoutesLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListRoutesInputSchema = t.Object(
  {},
  { title: 'ListRoutesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const TagsLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListTagsForResourceInputSchema = t.Object(
  {},
  { title: 'ListTagsForResourceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const ListVirtualGatewaysLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListVirtualGatewaysInputSchema = t.Object({}, { title: 'ListVirtualGatewaysInput' })

export const ListVirtualNodesLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListVirtualNodesInputSchema = t.Object(
  {},
  { title: 'ListVirtualNodesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const ListVirtualRoutersLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListVirtualRoutersInputSchema = t.Object(
  {},
  { title: 'ListVirtualRoutersInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const ListVirtualServicesLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListVirtualServicesInputSchema = t.Object(
  {},
  { title: 'ListVirtualServicesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const TagResourceInputSchema = t.Object(
  { tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UntagResourceInputSchema = t.Object(
  { tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]) },
  { title: 'UntagResourceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateGatewayRouteInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([GatewayRouteSpecSchema, t.Unknown()]),
  },
  { title: 'UpdateGatewayRouteInput' },
)

export const UpdateMeshInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Optional(t.Intersect([MeshSpecSchema, t.Unknown()])),
  },
  { title: 'UpdateMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateRouteInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([RouteSpecSchema, t.Unknown()]),
  },
  { title: 'UpdateRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateVirtualGatewayInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualGatewaySpecSchema, t.Unknown()]),
  },
  { title: 'UpdateVirtualGatewayInput' },
)

export const UpdateVirtualNodeInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualNodeSpecSchema, t.Unknown()]),
  },
  { title: 'UpdateVirtualNodeInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateVirtualRouterInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualRouterSpecSchema, t.Unknown()]),
  },
  { title: 'UpdateVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export const UpdateVirtualServiceInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    spec: t.Intersect([VirtualServiceSpecSchema, t.Unknown()]),
  },
  { title: 'UpdateVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)
