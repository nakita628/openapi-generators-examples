import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ArnSchema = v.string()

export type Arn = v.InferOutput<typeof ArnSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AccountIdSchema = v.pipe(v.string(), v.codePoints(12))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ResourceMetadataSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The full Amazon Resource Name (ARN) for the resource.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    uid: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the resource.')),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
  }),
  v.description('An object that represents metadata for a resource.'),
)

export type ResourceMetadata = v.InferOutput<typeof ResourceMetadataSchema>

export const DefaultGatewayRouteRewriteSchema = v.picklist(['ENABLED', 'DISABLED'])

export type DefaultGatewayRouteRewrite = v.InferOutput<typeof DefaultGatewayRouteRewriteSchema>

export const GatewayRouteHostnameRewriteSchema = v.pipe(
  v.partial(
    v.object({
      defaultTargetHostname: v.intersect([
        DefaultGatewayRouteRewriteSchema,
        v.pipe(v.any(), v.description('The default target host name to write to.')),
      ]),
    }),
  ),
  v.description('An object representing the gateway route host name to rewrite.'),
)

export type GatewayRouteHostnameRewrite = v.InferOutput<typeof GatewayRouteHostnameRewriteSchema>

export const GrpcGatewayRouteRewriteSchema = v.pipe(
  v.partial(
    v.object({
      hostname: v.intersect([
        GatewayRouteHostnameRewriteSchema,
        v.pipe(v.any(), v.description('The host name of the gateway route to rewrite.')),
      ]),
    }),
  ),
  v.description('An object that represents the gateway route to rewrite.'),
)

export type GrpcGatewayRouteRewrite = v.InferOutput<typeof GrpcGatewayRouteRewriteSchema>

export const ListenerPortSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type ListenerPort = v.InferOutput<typeof ListenerPortSchema>

export const GatewayRouteVirtualServiceSchema = v.pipe(
  v.object({
    virtualServiceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual service that traffic is routed to.')),
    ]),
  }),
  v.description('An object that represents the virtual service that traffic is routed to.'),
)

export type GatewayRouteVirtualService = v.InferOutput<typeof GatewayRouteVirtualServiceSchema>

export const GatewayRouteTargetSchema = v.pipe(
  v.object({
    port: v.optional(
      v.intersect([
        ListenerPortSchema,
        v.pipe(v.any(), v.description('The port number of the gateway route target.')),
      ]),
    ),
    virtualService: v.intersect([
      GatewayRouteVirtualServiceSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents a virtual service gateway route target.'),
      ),
    ]),
  }),
  v.description('An object that represents a gateway route target.'),
)

export type GatewayRouteTarget = v.InferOutput<typeof GatewayRouteTargetSchema>

export const GrpcGatewayRouteActionSchema = v.pipe(
  v.object({
    rewrite: v.optional(
      v.intersect([
        GrpcGatewayRouteRewriteSchema,
        v.pipe(v.any(), v.description('The gateway route action to rewrite.')),
      ]),
    ),
    target: v.intersect([
      GatewayRouteTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that represents the target that traffic is routed to when a request matches the gateway route.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents the action to take if a match is determined.'),
)

export type GrpcGatewayRouteAction = v.InferOutput<typeof GrpcGatewayRouteActionSchema>

export const ExactHostNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253))

export type ExactHostName = v.InferOutput<typeof ExactHostNameSchema>

export const SuffixHostnameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253))

export type SuffixHostname = v.InferOutput<typeof SuffixHostnameSchema>

export const GatewayRouteHostnameMatchSchema = v.pipe(
  v.partial(
    v.object({
      exact: v.intersect([
        ExactHostNameSchema,
        v.pipe(v.any(), v.description('The exact host name to match on.')),
      ]),
      suffix: v.intersect([
        SuffixHostnameSchema,
        v.pipe(
          v.any(),
          v.description('The specified ending characters of the host name to match on.'),
        ),
      ]),
    }),
  ),
  v.description('An object representing the gateway route host name to match.'),
)

export type GatewayRouteHostnameMatch = v.InferOutput<typeof GatewayRouteHostnameMatchSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const HeaderMatchSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type HeaderMatch = v.InferOutput<typeof HeaderMatchSchema>

export const MatchRangeSchema = v.pipe(
  v.object({
    end: v.intersect([LongSchema, v.pipe(v.any(), v.description('The end of the range.'))]),
    start: v.intersect([LongSchema, v.pipe(v.any(), v.description('The start of the range.'))]),
  }),
  v.description(
    'An object that represents the range of values to match on. The first character of the range is included in the range, though the last character is not. For example, if the range specified were 1-100, only values 1-99 would be matched.',
  ),
)

export type MatchRange = v.InferOutput<typeof MatchRangeSchema>

export const GrpcMetadataMatchMethodSchema = v.pipe(
  v.partial(
    v.object({
      exact: v.intersect([
        HeaderMatchSchema,
        v.pipe(v.any(), v.description('The exact method header to be matched on.')),
      ]),
      prefix: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specified beginning characters of the method header to be matched on.',
          ),
        ),
      ]),
      range: MatchRangeSchema,
      regex: v.intersect([
        HeaderMatchSchema,
        v.pipe(v.any(), v.description('The regex used to match the method header.')),
      ]),
      suffix: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The specified ending characters of the method header to match on.'),
        ),
      ]),
    }),
  ),
  v.description('An object representing the method header to be matched.'),
)

export type GrpcMetadataMatchMethod = v.InferOutput<typeof GrpcMetadataMatchMethodSchema>

export const HeaderNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type HeaderName = v.InferOutput<typeof HeaderNameSchema>

export const GrpcGatewayRouteMetadataSchema = v.pipe(
  v.object({
    invert: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          ),
        ),
      ]),
    ),
    match: v.optional(
      v.intersect([
        GrpcMetadataMatchMethodSchema,
        v.pipe(v.any(), v.description('The criteria for determining a metadata match.')),
      ]),
    ),
    name: v.intersect([
      HeaderNameSchema,
      v.pipe(v.any(), v.description('A name for the gateway route metadata.')),
    ]),
  }),
  v.description('An object representing the metadata of the gateway route.'),
)

export type GrpcGatewayRouteMetadata = v.InferOutput<typeof GrpcGatewayRouteMetadataSchema>

export const GrpcGatewayRouteMetadataListSchema = v.pipe(
  v.array(GrpcGatewayRouteMetadataSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type GrpcGatewayRouteMetadataList = v.InferOutput<typeof GrpcGatewayRouteMetadataListSchema>

export const ServiceNameSchema = v.string()

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const GrpcGatewayRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      hostname: v.intersect([
        GatewayRouteHostnameMatchSchema,
        v.pipe(v.any(), v.description('The gateway route host name to be matched on.')),
      ]),
      metadata: v.intersect([
        GrpcGatewayRouteMetadataListSchema,
        v.pipe(v.any(), v.description('The gateway route metadata to be matched on.')),
      ]),
      port: v.intersect([
        ListenerPortSchema,
        v.pipe(v.any(), v.description('The port number to match from the request.')),
      ]),
      serviceName: v.intersect([
        ServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified domain name for the service to match from the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents the criteria for determining a request match.'),
)

export type GrpcGatewayRouteMatch = v.InferOutput<typeof GrpcGatewayRouteMatchSchema>

export const GrpcGatewayRouteSchema = v.pipe(
  v.object({
    action: v.intersect([
      GrpcGatewayRouteActionSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the action to take if a match is determined.'),
      ),
    ]),
    match: v.intersect([
      GrpcGatewayRouteMatchSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the criteria for determining a request match.'),
      ),
    ]),
  }),
  v.description('An object that represents a gRPC gateway route.'),
)

export type GrpcGatewayRoute = v.InferOutput<typeof GrpcGatewayRouteSchema>

export const HttpPathExactSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type HttpPathExact = v.InferOutput<typeof HttpPathExactSchema>

export const HttpGatewayRoutePathRewriteSchema = v.pipe(
  v.partial(
    v.object({
      exact: v.intersect([
        HttpPathExactSchema,
        v.pipe(v.any(), v.description('The exact path to rewrite.')),
      ]),
    }),
  ),
  v.description('An object that represents the path to rewrite.'),
)

export type HttpGatewayRoutePathRewrite = v.InferOutput<typeof HttpGatewayRoutePathRewriteSchema>

export const HttpGatewayRoutePrefixSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type HttpGatewayRoutePrefix = v.InferOutput<typeof HttpGatewayRoutePrefixSchema>

export const HttpGatewayRoutePrefixRewriteSchema = v.pipe(
  v.partial(
    v.object({
      defaultPrefix: v.intersect([
        DefaultGatewayRouteRewriteSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default prefix used to replace the incoming route prefix when rewritten.',
          ),
        ),
      ]),
      value: v.intersect([
        HttpGatewayRoutePrefixSchema,
        v.pipe(
          v.any(),
          v.description('The value used to replace the incoming route prefix when rewritten.'),
        ),
      ]),
    }),
  ),
  v.description('An object representing the beginning characters of the route to rewrite.'),
)

export type HttpGatewayRoutePrefixRewrite = v.InferOutput<
  typeof HttpGatewayRoutePrefixRewriteSchema
>

export const HttpGatewayRouteRewriteSchema = v.pipe(
  v.partial(
    v.object({
      hostname: v.intersect([
        GatewayRouteHostnameRewriteSchema,
        v.pipe(v.any(), v.description('The host name to rewrite.')),
      ]),
      path: v.intersect([
        HttpGatewayRoutePathRewriteSchema,
        v.pipe(v.any(), v.description('The path to rewrite.')),
      ]),
      prefix: v.intersect([
        HttpGatewayRoutePrefixRewriteSchema,
        v.pipe(v.any(), v.description('The specified beginning characters to rewrite.')),
      ]),
    }),
  ),
  v.description('An object representing the gateway route to rewrite.'),
)

export type HttpGatewayRouteRewrite = v.InferOutput<typeof HttpGatewayRouteRewriteSchema>

export const HttpGatewayRouteActionSchema = v.pipe(
  v.object({
    rewrite: v.optional(
      v.intersect([
        HttpGatewayRouteRewriteSchema,
        v.pipe(v.any(), v.description('The gateway route action to rewrite.')),
      ]),
    ),
    target: v.intersect([
      GatewayRouteTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that represents the target that traffic is routed to when a request matches the gateway route.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents the action to take if a match is determined.'),
)

export type HttpGatewayRouteAction = v.InferOutput<typeof HttpGatewayRouteActionSchema>

export const HeaderMatchMethodSchema = v.pipe(
  v.partial(
    v.object({
      exact: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must match the specified value exactly.'),
        ),
      ]),
      prefix: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must begin with the specified characters.'),
        ),
      ]),
      range: v.intersect([
        MatchRangeSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the range of values to match on.'),
        ),
      ]),
      regex: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must include the specified characters.'),
        ),
      ]),
      suffix: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must end with the specified characters.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
  ),
)

export type HeaderMatchMethod = v.InferOutput<typeof HeaderMatchMethodSchema>

export const HttpGatewayRouteHeaderSchema = v.pipe(
  v.object({
    invert: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          ),
        ),
      ]),
    ),
    match: v.optional(
      v.intersect([
        HeaderMatchMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      HeaderNameSchema,
      v.pipe(
        v.any(),
        v.description('A name for the HTTP header in the gateway route that will be matched on.'),
      ),
    ]),
  }),
  v.description('An object that represents the HTTP header in the gateway route.'),
)

export type HttpGatewayRouteHeader = v.InferOutput<typeof HttpGatewayRouteHeaderSchema>

export const HttpGatewayRouteHeadersSchema = v.pipe(
  v.array(HttpGatewayRouteHeaderSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type HttpGatewayRouteHeaders = v.InferOutput<typeof HttpGatewayRouteHeadersSchema>

export const HttpMethodSchema = v.picklist([
  'GET',
  'HEAD',
  'POST',
  'PUT',
  'DELETE',
  'CONNECT',
  'OPTIONS',
  'TRACE',
  'PATCH',
])

export type HttpMethod = v.InferOutput<typeof HttpMethodSchema>

export const HttpPathRegexSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type HttpPathRegex = v.InferOutput<typeof HttpPathRegexSchema>

export const HttpPathMatchSchema = v.pipe(
  v.partial(
    v.object({
      exact: v.intersect([
        HttpPathExactSchema,
        v.pipe(v.any(), v.description('The exact path to match on.')),
      ]),
      regex: v.intersect([
        HttpPathRegexSchema,
        v.pipe(v.any(), v.description('The regex used to match the path.')),
      ]),
    }),
  ),
  v.description('An object representing the path to match in the request.'),
)

export type HttpPathMatch = v.InferOutput<typeof HttpPathMatchSchema>

export const QueryParameterMatchSchema = v.pipe(
  v.partial(
    v.object({
      exact: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The exact query parameter to match on.')),
      ]),
    }),
  ),
  v.description('An object representing the query parameter to match.'),
)

export type QueryParameterMatch = v.InferOutput<typeof QueryParameterMatchSchema>

export const QueryParameterNameSchema = v.string()

export type QueryParameterName = v.InferOutput<typeof QueryParameterNameSchema>

export const HttpQueryParameterSchema = v.pipe(
  v.object({
    match: v.optional(
      v.intersect([
        QueryParameterMatchSchema,
        v.pipe(v.any(), v.description('The query parameter to match on.')),
      ]),
    ),
    name: v.intersect([
      QueryParameterNameSchema,
      v.pipe(v.any(), v.description('A name for the query parameter that will be matched on.')),
    ]),
  }),
  v.description('An object that represents the query parameter in the request.'),
)

export type HttpQueryParameter = v.InferOutput<typeof HttpQueryParameterSchema>

export const HttpQueryParametersSchema = v.pipe(
  v.array(HttpQueryParameterSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type HttpQueryParameters = v.InferOutput<typeof HttpQueryParametersSchema>

export const HttpGatewayRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.intersect([
        HttpGatewayRouteHeadersSchema,
        v.pipe(v.any(), v.description('The client request headers to match on.')),
      ]),
      hostname: v.intersect([
        GatewayRouteHostnameMatchSchema,
        v.pipe(v.any(), v.description('The host name to match on.')),
      ]),
      method: v.intersect([
        HttpMethodSchema,
        v.pipe(v.any(), v.description('The method to match on.')),
      ]),
      path: v.intersect([
        HttpPathMatchSchema,
        v.pipe(v.any(), v.description('The path to match on.')),
      ]),
      port: v.intersect([
        ListenerPortSchema,
        v.pipe(v.any(), v.description('The port number to match on.')),
      ]),
      prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
          ),
        ),
      ]),
      queryParameters: v.intersect([
        HttpQueryParametersSchema,
        v.pipe(v.any(), v.description('The query parameter to match on.')),
      ]),
    }),
  ),
  v.description('An object that represents the criteria for determining a request match.'),
)

export type HttpGatewayRouteMatch = v.InferOutput<typeof HttpGatewayRouteMatchSchema>

export const HttpGatewayRouteSchema = v.pipe(
  v.object({
    action: v.intersect([
      HttpGatewayRouteActionSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the action to take if a match is determined.'),
      ),
    ]),
    match: v.intersect([
      HttpGatewayRouteMatchSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the criteria for determining a request match.'),
      ),
    ]),
  }),
  v.description('An object that represents an HTTP gateway route.'),
)

export type HttpGatewayRoute = v.InferOutput<typeof HttpGatewayRouteSchema>

export const GatewayRoutePrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1000),
)

export type GatewayRoutePriority = v.InferOutput<typeof GatewayRoutePrioritySchema>

export const GatewayRouteSpecSchema = v.pipe(
  v.partial(
    v.object({
      grpcRoute: v.intersect([
        GrpcGatewayRouteSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the specification of a gRPC gateway route.'),
        ),
      ]),
      http2Route: v.intersect([
        HttpGatewayRouteSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the specification of an HTTP/2 gateway route.'),
        ),
      ]),
      httpRoute: v.intersect([
        HttpGatewayRouteSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the specification of an HTTP gateway route.'),
        ),
      ]),
      priority: v.intersect([
        GatewayRoutePrioritySchema,
        v.pipe(v.any(), v.description('The ordering of the gateway routes spec.')),
      ]),
    }),
  ),
  v.description(
    'An object that represents a gateway route specification. Specify one gateway route type.',
  ),
)

export type GatewayRouteSpec = v.InferOutput<typeof GatewayRouteSpecSchema>

export const GatewayRouteStatusCodeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'DELETED'])

export type GatewayRouteStatusCode = v.InferOutput<typeof GatewayRouteStatusCodeSchema>

export const GatewayRouteStatusSchema = v.pipe(
  v.object({
    status: v.intersect([
      GatewayRouteStatusCodeSchema,
      v.pipe(v.any(), v.description('The current status for the gateway route.')),
    ]),
  }),
  v.description('An object that represents the current status of a gateway route.'),
)

export type GatewayRouteStatus = v.InferOutput<typeof GatewayRouteStatusSchema>

export const GatewayRouteDataSchema = v.pipe(
  v.object({
    gatewayRouteName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the gateway route.')),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service mesh that the resource resides in. ')),
    ]),
    metadata: ResourceMetadataSchema,
    spec: v.intersect([
      GatewayRouteSpecSchema,
      v.pipe(v.any(), v.description('The specifications of the gateway route.')),
    ]),
    status: v.intersect([
      GatewayRouteStatusSchema,
      v.pipe(v.any(), v.description('The status of the gateway route.')),
    ]),
    virtualGatewayName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The virtual gateway that the gateway route is associated with.'),
      ),
    ]),
  }),
  v.description('An object that represents a gateway route returned by a describe operation.'),
)

export type GatewayRouteData = v.InferOutput<typeof GatewayRouteDataSchema>

export const CreateGatewayRouteOutputSchema = v.object({
  gatewayRoute: v.intersect([
    GatewayRouteDataSchema,
    v.pipe(
      v.any(),
      v.description('The full description of your gateway route following the create call.'),
    ),
  ]),
})

export type CreateGatewayRouteOutput = v.InferOutput<typeof CreateGatewayRouteOutputSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagRefSchema = v.pipe(
  v.object({
    key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
        ),
      ),
    ]),
    value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
        ),
      ),
    ]),
  }),
  v.description(
    'Optional metadata that you apply to a resource to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  ),
)

export type TagRef = v.InferOutput<typeof TagRefSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const EgressFilterTypeSchema = v.picklist(['ALLOW_ALL', 'DROP_ALL'])

export type EgressFilterType = v.InferOutput<typeof EgressFilterTypeSchema>

export const EgressFilterSchema = v.pipe(
  v.object({
    type: v.intersect([
      EgressFilterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The egress filter type. By default, the type is <code>DROP_ALL</code>, which allows egress only from virtual nodes to other defined resources in the service mesh (and any traffic to <code>*.amazonaws.com</code> for Amazon Web Services API calls). You can set the egress filter type to <code>ALLOW_ALL</code> to allow egress to any endpoint inside or outside of the service mesh.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents the egress filter rules for a service mesh.'),
)

export type EgressFilter = v.InferOutput<typeof EgressFilterSchema>

export const IpPreferenceSchema = v.picklist([
  'IPv6_PREFERRED',
  'IPv4_PREFERRED',
  'IPv4_ONLY',
  'IPv6_ONLY',
])

export type IpPreference = v.InferOutput<typeof IpPreferenceSchema>

export const MeshServiceDiscoverySchema = v.pipe(
  v.partial(
    v.object({
      ipPreference: v.intersect([
        IpPreferenceSchema,
        v.pipe(v.any(), v.description('The IP version to use to control traffic within the mesh.')),
      ]),
    }),
  ),
  v.description('An object that represents the service discovery information for a service mesh.'),
)

export type MeshServiceDiscovery = v.InferOutput<typeof MeshServiceDiscoverySchema>

export const MeshSpecSchema = v.pipe(
  v.partial(
    v.object({
      egressFilter: v.intersect([
        EgressFilterSchema,
        v.pipe(v.any(), v.description('The egress filter rules for the service mesh.')),
      ]),
      serviceDiscovery: MeshServiceDiscoverySchema,
    }),
  ),
  v.description('An object that represents the specification of a service mesh.'),
)

export type MeshSpec = v.InferOutput<typeof MeshSpecSchema>

export const MeshStatusCodeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'DELETED'])

export type MeshStatusCode = v.InferOutput<typeof MeshStatusCodeSchema>

export const MeshStatusSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        MeshStatusCodeSchema,
        v.pipe(v.any(), v.description('The current mesh status.')),
      ]),
    }),
  ),
  v.description('An object that represents the status of a service mesh.'),
)

export type MeshStatus = v.InferOutput<typeof MeshStatusSchema>

export const MeshDataSchema = v.pipe(
  v.object({
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service mesh.')),
    ]),
    metadata: v.intersect([
      ResourceMetadataSchema,
      v.pipe(v.any(), v.description('The associated metadata for the service mesh.')),
    ]),
    spec: v.intersect([
      MeshSpecSchema,
      v.pipe(v.any(), v.description('The associated specification for the service mesh.')),
    ]),
    status: v.intersect([
      MeshStatusSchema,
      v.pipe(v.any(), v.description('The status of the service mesh.')),
    ]),
  }),
  v.description('An object that represents a service mesh returned by a describe operation.'),
)

export type MeshData = v.InferOutput<typeof MeshDataSchema>

export const CreateMeshOutputSchema = v.pipe(
  v.object({
    mesh: v.intersect([
      MeshDataSchema,
      v.pipe(
        v.any(),
        v.description('The full description of your service mesh following the create call.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateMeshOutput = v.InferOutput<typeof CreateMeshOutputSchema>

export const PercentIntSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type PercentInt = v.InferOutput<typeof PercentIntSchema>

export const WeightedTargetSchema = v.pipe(
  v.object({
    port: v.optional(
      v.intersect([
        ListenerPortSchema,
        v.pipe(v.any(), v.description('The targeted port of the weighted object.')),
      ]),
    ),
    virtualNode: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The virtual node to associate with the weighted target.')),
    ]),
    weight: v.intersect([
      PercentIntSchema,
      v.pipe(v.any(), v.description('The relative weight of the weighted target.')),
    ]),
  }),
  v.description(
    'An object that represents a target and its relative weight. Traffic is distributed across targets according to their relative weight. For example, a weighted target with a relative weight of 50 receives five times as much traffic as one with a relative weight of 10. The total weight for all targets combined must be less than or equal to 100.',
  ),
)

export type WeightedTarget = v.InferOutput<typeof WeightedTargetSchema>

export const WeightedTargetsSchema = v.pipe(
  v.array(WeightedTargetSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type WeightedTargets = v.InferOutput<typeof WeightedTargetsSchema>

export const GrpcRouteActionSchema = v.pipe(
  v.object({
    weightedTargets: v.intersect([
      WeightedTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that represents the targets that traffic is routed to when a request matches the route.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents the action to take if a match is determined.'),
)

export type GrpcRouteAction = v.InferOutput<typeof GrpcRouteActionSchema>

export const GrpcRouteMetadataMatchMethodSchema = v.pipe(
  v.partial(
    v.object({
      exact: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must match the specified value exactly.'),
        ),
      ]),
      prefix: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must begin with the specified characters.'),
        ),
      ]),
      range: v.intersect([
        MatchRangeSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the range of values to match on.'),
        ),
      ]),
      regex: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must include the specified characters.'),
        ),
      ]),
      suffix: v.intersect([
        HeaderMatchSchema,
        v.pipe(
          v.any(),
          v.description('The value sent by the client must end with the specified characters.'),
        ),
      ]),
    }),
  ),
  v.description('An object that represents the match method. Specify one of the match values.'),
)

export type GrpcRouteMetadataMatchMethod = v.InferOutput<typeof GrpcRouteMetadataMatchMethodSchema>

export const GrpcRouteMetadataSchema = v.pipe(
  v.object({
    invert: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          ),
        ),
      ]),
    ),
    match: v.optional(
      v.intersect([
        GrpcRouteMetadataMatchMethodSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the data to match from the request.'),
        ),
      ]),
    ),
    name: v.intersect([HeaderNameSchema, v.pipe(v.any(), v.description('The name of the route.'))]),
  }),
  v.description('An object that represents the match metadata for the route.'),
)

export type GrpcRouteMetadata = v.InferOutput<typeof GrpcRouteMetadataSchema>

export const GrpcRouteMetadataListSchema = v.pipe(
  v.array(GrpcRouteMetadataSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type GrpcRouteMetadataList = v.InferOutput<typeof GrpcRouteMetadataListSchema>

export const MethodNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type MethodName = v.InferOutput<typeof MethodNameSchema>

export const GrpcRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.intersect([
        GrpcRouteMetadataListSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the data to match from the request.'),
        ),
      ]),
      methodName: v.intersect([
        MethodNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The method name to match from the request. If you specify a name, you must also specify a <code>serviceName</code>.',
          ),
        ),
      ]),
      port: v.intersect([
        ListenerPortSchema,
        v.pipe(v.any(), v.description('The port number to match on.')),
      ]),
      serviceName: v.intersect([
        ServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified domain name for the service to match from the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents the criteria for determining a request match.'),
)

export type GrpcRouteMatch = v.InferOutput<typeof GrpcRouteMatchSchema>

export const GrpcRetryPolicyEventSchema = v.picklist([
  'cancelled',
  'deadline-exceeded',
  'internal',
  'resource-exhausted',
  'unavailable',
])

export type GrpcRetryPolicyEvent = v.InferOutput<typeof GrpcRetryPolicyEventSchema>

export const GrpcRetryPolicyEventsSchema = v.pipe(
  v.array(GrpcRetryPolicyEventSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type GrpcRetryPolicyEvents = v.InferOutput<typeof GrpcRetryPolicyEventsSchema>

export const HttpRetryPolicyEventSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(25),
)

export type HttpRetryPolicyEvent = v.InferOutput<typeof HttpRetryPolicyEventSchema>

export const HttpRetryPolicyEventsSchema = v.pipe(
  v.array(HttpRetryPolicyEventSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type HttpRetryPolicyEvents = v.InferOutput<typeof HttpRetryPolicyEventsSchema>

export const MaxRetriesSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MaxRetries = v.InferOutput<typeof MaxRetriesSchema>

export const DurationUnitSchema = v.picklist(['s', 'ms'])

export type DurationUnit = v.InferOutput<typeof DurationUnitSchema>

export const DurationValueSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type DurationValue = v.InferOutput<typeof DurationValueSchema>

export const DurationSchema = v.pipe(
  v.partial(
    v.object({
      unit: v.intersect([DurationUnitSchema, v.pipe(v.any(), v.description('A unit of time.'))]),
      value: v.intersect([
        DurationValueSchema,
        v.pipe(v.any(), v.description('A number of time units.')),
      ]),
    }),
  ),
  v.description('An object that represents a duration of time.'),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const TcpRetryPolicyEventSchema = v.literal('connection-error')

export type TcpRetryPolicyEvent = v.InferOutput<typeof TcpRetryPolicyEventSchema>

export const TcpRetryPolicyEventsSchema = v.pipe(v.array(TcpRetryPolicyEventSchema), v.length(1))

export type TcpRetryPolicyEvents = v.InferOutput<typeof TcpRetryPolicyEventsSchema>

export const GrpcRetryPolicySchema = v.pipe(
  v.object({
    grpcRetryEvents: v.optional(
      v.intersect([
        GrpcRetryPolicyEventsSchema,
        v.pipe(v.any(), v.description('Specify at least one of the valid values.')),
      ]),
    ),
    httpRetryEvents: v.optional(
      v.intersect([
        HttpRetryPolicyEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    maxRetries: v.intersect([
      MaxRetriesSchema,
      v.pipe(v.any(), v.description('The maximum number of retry attempts.')),
    ]),
    perRetryTimeout: v.intersect([
      DurationSchema,
      v.pipe(v.any(), v.description('The timeout for each retry attempt.')),
    ]),
    tcpRetryEvents: v.optional(
      v.intersect([
        TcpRetryPolicyEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  ),
)

export type GrpcRetryPolicy = v.InferOutput<typeof GrpcRetryPolicySchema>

export const GrpcTimeoutSchema = v.pipe(
  v.partial(
    v.object({
      idle: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
          ),
        ),
      ]),
      perRequest: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents types of timeouts. '),
)

export type GrpcTimeout = v.InferOutput<typeof GrpcTimeoutSchema>

export const GrpcRouteSchema = v.pipe(
  v.object({
    action: v.intersect([
      GrpcRouteActionSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the action to take if a match is determined.'),
      ),
    ]),
    match: v.intersect([
      GrpcRouteMatchSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the criteria for determining a request match.'),
      ),
    ]),
    retryPolicy: v.optional(
      v.intersect([
        GrpcRetryPolicySchema,
        v.pipe(v.any(), v.description('An object that represents a retry policy.')),
      ]),
    ),
    timeout: v.optional(
      v.intersect([
        GrpcTimeoutSchema,
        v.pipe(v.any(), v.description('An object that represents types of timeouts. ')),
      ]),
    ),
  }),
  v.description('An object that represents a gRPC route type.'),
)

export type GrpcRoute = v.InferOutput<typeof GrpcRouteSchema>

export const HttpRouteActionSchema = v.pipe(
  v.object({
    weightedTargets: v.intersect([
      WeightedTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that represents the targets that traffic is routed to when a request matches the route.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents the action to take if a match is determined.'),
)

export type HttpRouteAction = v.InferOutput<typeof HttpRouteActionSchema>

export const HttpRouteHeaderSchema = v.pipe(
  v.object({
    invert: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          ),
        ),
      ]),
    ),
    match: v.optional(
      v.intersect([
        HeaderMatchMethodSchema,
        v.pipe(v.any(), v.description('The <code>HeaderMatchMethod</code> object.')),
      ]),
    ),
    name: v.intersect([
      HeaderNameSchema,
      v.pipe(
        v.any(),
        v.description('A name for the HTTP header in the client request that will be matched on.'),
      ),
    ]),
  }),
  v.description('An object that represents the HTTP header in the request.'),
)

export type HttpRouteHeader = v.InferOutput<typeof HttpRouteHeaderSchema>

export const HttpRouteHeadersSchema = v.pipe(
  v.array(HttpRouteHeaderSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type HttpRouteHeaders = v.InferOutput<typeof HttpRouteHeadersSchema>

export const HttpSchemeSchema = v.picklist(['http', 'https'])

export type HttpScheme = v.InferOutput<typeof HttpSchemeSchema>

export const HttpRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.intersect([
        HttpRouteHeadersSchema,
        v.pipe(v.any(), v.description('The client request headers to match on.')),
      ]),
      method: v.intersect([
        HttpMethodSchema,
        v.pipe(v.any(), v.description('The client request method to match on. Specify only one.')),
      ]),
      path: v.intersect([
        HttpPathMatchSchema,
        v.pipe(v.any(), v.description('The client request path to match on.')),
      ]),
      port: v.intersect([
        ListenerPortSchema,
        v.pipe(v.any(), v.description('The port number to match on.')),
      ]),
      prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
          ),
        ),
      ]),
      queryParameters: v.intersect([
        HttpQueryParametersSchema,
        v.pipe(v.any(), v.description('The client request query parameters to match on.')),
      ]),
      scheme: v.intersect([
        HttpSchemeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The client request scheme to match on. Specify only one. Applicable only for HTTP2 routes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that represents the requirements for a route to match HTTP requests for a virtual router.',
  ),
)

export type HttpRouteMatch = v.InferOutput<typeof HttpRouteMatchSchema>

export const HttpRetryPolicySchema = v.pipe(
  v.object({
    httpRetryEvents: v.optional(
      v.intersect([
        HttpRetryPolicyEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    maxRetries: v.intersect([
      MaxRetriesSchema,
      v.pipe(v.any(), v.description('The maximum number of retry attempts.')),
    ]),
    perRetryTimeout: v.intersect([
      DurationSchema,
      v.pipe(v.any(), v.description('The timeout for each retry attempt.')),
    ]),
    tcpRetryEvents: v.optional(
      v.intersect([
        TcpRetryPolicyEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  ),
)

export type HttpRetryPolicy = v.InferOutput<typeof HttpRetryPolicySchema>

export const HttpTimeoutSchema = v.pipe(
  v.partial(
    v.object({
      idle: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
          ),
        ),
      ]),
      perRequest: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents types of timeouts. '),
)

export type HttpTimeout = v.InferOutput<typeof HttpTimeoutSchema>

export const HttpRouteSchema = v.pipe(
  v.object({
    action: v.intersect([
      HttpRouteActionSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the action to take if a match is determined.'),
      ),
    ]),
    match: v.intersect([
      HttpRouteMatchSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the criteria for determining a request match.'),
      ),
    ]),
    retryPolicy: v.optional(
      v.intersect([
        HttpRetryPolicySchema,
        v.pipe(v.any(), v.description('An object that represents a retry policy.')),
      ]),
    ),
    timeout: v.optional(
      v.intersect([
        HttpTimeoutSchema,
        v.pipe(v.any(), v.description('An object that represents types of timeouts. ')),
      ]),
    ),
  }),
  v.description('An object that represents an HTTP or HTTP/2 route type.'),
)

export type HttpRoute = v.InferOutput<typeof HttpRouteSchema>

export const RoutePrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))

export type RoutePriority = v.InferOutput<typeof RoutePrioritySchema>

export const TcpRouteActionSchema = v.pipe(
  v.object({
    weightedTargets: v.intersect([
      WeightedTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that represents the targets that traffic is routed to when a request matches the route.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents the action to take if a match is determined.'),
)

export type TcpRouteAction = v.InferOutput<typeof TcpRouteActionSchema>

export const TcpRouteMatchSchema = v.pipe(
  v.partial(
    v.object({
      port: v.intersect([
        ListenerPortSchema,
        v.pipe(v.any(), v.description('The port number to match on.')),
      ]),
    }),
  ),
  v.description('An object representing the TCP route to match.'),
)

export type TcpRouteMatch = v.InferOutput<typeof TcpRouteMatchSchema>

export const TcpTimeoutSchema = v.pipe(
  v.partial(
    v.object({
      idle: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents types of timeouts. '),
)

export type TcpTimeout = v.InferOutput<typeof TcpTimeoutSchema>

export const TcpRouteSchema = v.pipe(
  v.object({
    action: v.intersect([
      TcpRouteActionSchema,
      v.pipe(v.any(), v.description('The action to take if a match is determined.')),
    ]),
    match: v.optional(
      v.intersect([
        TcpRouteMatchSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the criteria for determining a request match.'),
        ),
      ]),
    ),
    timeout: v.optional(
      v.intersect([
        TcpTimeoutSchema,
        v.pipe(v.any(), v.description('An object that represents types of timeouts. ')),
      ]),
    ),
  }),
  v.description('An object that represents a TCP route type.'),
)

export type TcpRoute = v.InferOutput<typeof TcpRouteSchema>

export const RouteSpecSchema = v.pipe(
  v.partial(
    v.object({
      grpcRoute: v.intersect([
        GrpcRouteSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the specification of a gRPC route.'),
        ),
      ]),
      http2Route: v.intersect([
        HttpRouteSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the specification of an HTTP/2 route.'),
        ),
      ]),
      httpRoute: v.intersect([
        HttpRouteSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the specification of an HTTP route.'),
        ),
      ]),
      priority: v.intersect([
        RoutePrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
          ),
        ),
      ]),
      tcpRoute: v.intersect([
        TcpRouteSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents the specification of a TCP route.'),
        ),
      ]),
    }),
  ),
  v.description('An object that represents a route specification. Specify one route type.'),
)

export type RouteSpec = v.InferOutput<typeof RouteSpecSchema>

export const RouteStatusCodeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'DELETED'])

export type RouteStatusCode = v.InferOutput<typeof RouteStatusCodeSchema>

export const RouteStatusSchema = v.pipe(
  v.object({
    status: v.intersect([
      RouteStatusCodeSchema,
      v.pipe(v.any(), v.description('The current status for the route.')),
    ]),
  }),
  v.description('An object that represents the current status of a route.'),
)

export type RouteStatus = v.InferOutput<typeof RouteStatusSchema>

export const RouteDataSchema = v.pipe(
  v.object({
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service mesh that the route resides in.')),
    ]),
    metadata: v.intersect([
      ResourceMetadataSchema,
      v.pipe(v.any(), v.description('The associated metadata for the route.')),
    ]),
    routeName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the route.')),
    ]),
    spec: v.intersect([
      RouteSpecSchema,
      v.pipe(v.any(), v.description('The specifications of the route.')),
    ]),
    status: v.intersect([
      RouteStatusSchema,
      v.pipe(v.any(), v.description('The status of the route.')),
    ]),
    virtualRouterName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The virtual router that the route is associated with.')),
    ]),
  }),
  v.description('An object that represents a route returned by a describe operation.'),
)

export type RouteData = v.InferOutput<typeof RouteDataSchema>

export const CreateRouteOutputSchema = v.pipe(
  v.object({
    route: v.intersect([
      RouteDataSchema,
      v.pipe(
        v.any(),
        v.description('The full description of your mesh following the create call.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateRouteOutput = v.InferOutput<typeof CreateRouteOutputSchema>

export const FilePathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type FilePath = v.InferOutput<typeof FilePathSchema>

export const VirtualGatewayListenerTlsFileCertificateSchema = v.pipe(
  v.object({
    certificateChain: v.intersect([
      FilePathSchema,
      v.pipe(v.any(), v.description('The certificate chain for the certificate.')),
    ]),
    privateKey: v.intersect([
      FilePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The private key for a certificate stored on the file system of the mesh endpoint that the proxy is running on.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  ),
)

export type VirtualGatewayListenerTlsFileCertificate = v.InferOutput<
  typeof VirtualGatewayListenerTlsFileCertificateSchema
>

export const VirtualGatewaySdsSecretNameSchema = v.string()

export type VirtualGatewaySdsSecretName = v.InferOutput<typeof VirtualGatewaySdsSecretNameSchema>

export const VirtualGatewayListenerTlsSdsCertificateSchema = v.pipe(
  v.object({
    secretName: v.intersect([
      VirtualGatewaySdsSecretNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to an object that represents the name of the secret secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents the virtual gateway\'s listener\'s Secret Discovery Service certificate.The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh<a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info. ',
  ),
)

export type VirtualGatewayListenerTlsSdsCertificate = v.InferOutput<
  typeof VirtualGatewayListenerTlsSdsCertificateSchema
>

export const VirtualGatewayClientTlsCertificateSchema = v.pipe(
  v.partial(
    v.object({
      file: v.intersect([
        VirtualGatewayListenerTlsFileCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html"> Transport Layer Security (TLS) </a>.',
          ),
        ),
      ]),
      sds: v.intersect([
        VirtualGatewayListenerTlsSdsCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a virtual gateway's client's Secret Discovery Service certificate.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An object that represents the virtual gateway's client's Transport Layer Security (TLS) certificate.",
  ),
)

export type VirtualGatewayClientTlsCertificate = v.InferOutput<
  typeof VirtualGatewayClientTlsCertificateSchema
>

export const PortNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type PortNumber = v.InferOutput<typeof PortNumberSchema>

export const PortSetSchema = v.array(PortNumberSchema)

export type PortSet = v.InferOutput<typeof PortSetSchema>

export const SubjectAlternativeNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(254),
)

export type SubjectAlternativeName = v.InferOutput<typeof SubjectAlternativeNameSchema>

export const SubjectAlternativeNameListSchema = v.array(SubjectAlternativeNameSchema)

export type SubjectAlternativeNameList = v.InferOutput<typeof SubjectAlternativeNameListSchema>

export const SubjectAlternativeNameMatchersSchema = v.pipe(
  v.object({
    exact: v.intersect([
      SubjectAlternativeNameListSchema,
      v.pipe(v.any(), v.description('The values sent must match the specified values exactly.')),
    ]),
  }),
  v.description(
    'An object that represents the methods by which a subject alternative name on a peer Transport Layer Security (TLS) certificate can be matched.',
  ),
)

export type SubjectAlternativeNameMatchers = v.InferOutput<
  typeof SubjectAlternativeNameMatchersSchema
>

export const SubjectAlternativeNamesSchema = v.pipe(
  v.object({
    match: v.intersect([
      SubjectAlternativeNameMatchersSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents the criteria for determining a SANs match.'),
      ),
    ]),
  }),
  v.description(
    'An object that represents the subject alternative names secured by the certificate.',
  ),
)

export type SubjectAlternativeNames = v.InferOutput<typeof SubjectAlternativeNamesSchema>

export const VirtualGatewayCertificateAuthorityArnsSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(1),
  v.maxLength(3),
)

export type VirtualGatewayCertificateAuthorityArns = v.InferOutput<
  typeof VirtualGatewayCertificateAuthorityArnsSchema
>

export const VirtualGatewayTlsValidationContextAcmTrustSchema = v.pipe(
  v.object({
    certificateAuthorityArns: v.intersect([
      VirtualGatewayCertificateAuthorityArnsSchema,
      v.pipe(v.any(), v.description('One or more ACM Amazon Resource Name (ARN)s.')),
    ]),
  }),
  v.description(
    'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  ),
)

export type VirtualGatewayTlsValidationContextAcmTrust = v.InferOutput<
  typeof VirtualGatewayTlsValidationContextAcmTrustSchema
>

export const VirtualGatewayTlsValidationContextFileTrustSchema = v.pipe(
  v.object({
    certificateChain: v.intersect([
      FilePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  ),
)

export type VirtualGatewayTlsValidationContextFileTrust = v.InferOutput<
  typeof VirtualGatewayTlsValidationContextFileTrustSchema
>

export const VirtualGatewayTlsValidationContextSdsTrustSchema = v.pipe(
  v.object({
    secretName: v.intersect([
      VirtualGatewaySdsSecretNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "A reference to an object that represents the name of the secret for a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents a virtual gateway\'s listener\'s Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  ),
)

export type VirtualGatewayTlsValidationContextSdsTrust = v.InferOutput<
  typeof VirtualGatewayTlsValidationContextSdsTrustSchema
>

export const VirtualGatewayTlsValidationContextTrustSchema = v.pipe(
  v.partial(
    v.object({
      acm: v.intersect([
        VirtualGatewayTlsValidationContextAcmTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
          ),
        ),
      ]),
      file: v.intersect([
        VirtualGatewayTlsValidationContextFileTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          ),
        ),
      ]),
      sds: v.intersect([
        VirtualGatewayTlsValidationContextSdsTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that represents a Transport Layer Security (TLS) validation context trust.',
  ),
)

export type VirtualGatewayTlsValidationContextTrust = v.InferOutput<
  typeof VirtualGatewayTlsValidationContextTrustSchema
>

export const VirtualGatewayTlsValidationContextSchema = v.pipe(
  v.object({
    subjectAlternativeNames: v.optional(
      v.intersect([
        SubjectAlternativeNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents the SANs for a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
          ),
        ),
      ]),
    ),
    trust: v.intersect([
      VirtualGatewayTlsValidationContextTrustSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents a Transport Layer Security (TLS) validation context.'),
)

export type VirtualGatewayTlsValidationContext = v.InferOutput<
  typeof VirtualGatewayTlsValidationContextSchema
>

export const VirtualGatewayClientPolicyTlsSchema = v.pipe(
  v.object({
    certificate: v.optional(
      v.intersect([
        VirtualGatewayClientTlsCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a virtual gateway's client's Transport Layer Security (TLS) certificate.",
          ),
        ),
      ]),
    ),
    enforce: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
          ),
        ),
      ]),
    ),
    ports: v.optional(
      v.intersect([
        PortSetSchema,
        v.pipe(v.any(), v.description('One or more ports that the policy is enforced for.')),
      ]),
    ),
    validation: v.intersect([
      VirtualGatewayTlsValidationContextSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to an object that represents a Transport Layer Security (TLS) validation context.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents a Transport Layer Security (TLS) client policy.'),
)

export type VirtualGatewayClientPolicyTls = v.InferOutput<
  typeof VirtualGatewayClientPolicyTlsSchema
>

export const VirtualGatewayClientPolicySchema = v.pipe(
  v.partial(
    v.object({
      tls: v.intersect([
        VirtualGatewayClientPolicyTlsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents a client policy.'),
)

export type VirtualGatewayClientPolicy = v.InferOutput<typeof VirtualGatewayClientPolicySchema>

export const VirtualGatewayBackendDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      clientPolicy: v.intersect([
        VirtualGatewayClientPolicySchema,
        v.pipe(v.any(), v.description('A reference to an object that represents a client policy.')),
      ]),
    }),
  ),
  v.description('An object that represents the default properties for a backend.'),
)

export type VirtualGatewayBackendDefaults = v.InferOutput<
  typeof VirtualGatewayBackendDefaultsSchema
>

export const MaxRequestsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxRequests = v.InferOutput<typeof MaxRequestsSchema>

export const VirtualGatewayGrpcConnectionPoolSchema = v.pipe(
  v.object({
    maxRequests: v.intersect([
      MaxRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents a type of connection pool.'),
)

export type VirtualGatewayGrpcConnectionPool = v.InferOutput<
  typeof VirtualGatewayGrpcConnectionPoolSchema
>

export const MaxConnectionsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxConnections = v.InferOutput<typeof MaxConnectionsSchema>

export const MaxPendingRequestsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxPendingRequests = v.InferOutput<typeof MaxPendingRequestsSchema>

export const VirtualGatewayHttpConnectionPoolSchema = v.pipe(
  v.object({
    maxConnections: v.intersect([
      MaxConnectionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
        ),
      ),
    ]),
    maxPendingRequests: v.optional(
      v.intersect([
        MaxPendingRequestsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An object that represents a type of connection pool.'),
)

export type VirtualGatewayHttpConnectionPool = v.InferOutput<
  typeof VirtualGatewayHttpConnectionPoolSchema
>

export const VirtualGatewayHttp2ConnectionPoolSchema = v.pipe(
  v.object({
    maxRequests: v.intersect([
      MaxRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents a type of connection pool.'),
)

export type VirtualGatewayHttp2ConnectionPool = v.InferOutput<
  typeof VirtualGatewayHttp2ConnectionPoolSchema
>

export const VirtualGatewayConnectionPoolSchema = v.pipe(
  v.partial(
    v.object({
      grpc: v.intersect([
        VirtualGatewayGrpcConnectionPoolSchema,
        v.pipe(v.any(), v.description('An object that represents a type of connection pool. ')),
      ]),
      http: v.intersect([
        VirtualGatewayHttpConnectionPoolSchema,
        v.pipe(v.any(), v.description('An object that represents a type of connection pool.')),
      ]),
      http2: v.intersect([
        VirtualGatewayHttp2ConnectionPoolSchema,
        v.pipe(v.any(), v.description('An object that represents a type of connection pool.')),
      ]),
    }),
  ),
  v.description(
    '<p>An object that represents the type of virtual gateway connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p>',
  ),
)

export type VirtualGatewayConnectionPool = v.InferOutput<typeof VirtualGatewayConnectionPoolSchema>

export const VirtualGatewayHealthCheckThresholdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(10),
)

export type VirtualGatewayHealthCheckThreshold = v.InferOutput<
  typeof VirtualGatewayHealthCheckThresholdSchema
>

export const VirtualGatewayHealthCheckIntervalMillisSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5000),
  v.maxValue(300000),
)

export type VirtualGatewayHealthCheckIntervalMillis = v.InferOutput<
  typeof VirtualGatewayHealthCheckIntervalMillisSchema
>

export const VirtualGatewayPortProtocolSchema = v.picklist(['http', 'http2', 'grpc'])

export type VirtualGatewayPortProtocol = v.InferOutput<typeof VirtualGatewayPortProtocolSchema>

export const VirtualGatewayHealthCheckTimeoutMillisSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2000),
  v.maxValue(60000),
)

export type VirtualGatewayHealthCheckTimeoutMillis = v.InferOutput<
  typeof VirtualGatewayHealthCheckTimeoutMillisSchema
>

export const VirtualGatewayHealthCheckPolicySchema = v.pipe(
  v.object({
    healthyThreshold: v.intersect([
      VirtualGatewayHealthCheckThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive successful health checks that must occur before declaring the listener healthy.',
        ),
      ),
    ]),
    intervalMillis: v.intersect([
      VirtualGatewayHealthCheckIntervalMillisSchema,
      v.pipe(
        v.any(),
        v.description('The time period in milliseconds between each health check execution.'),
      ),
    ]),
    path: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
          ),
        ),
      ]),
    ),
    port: v.optional(
      v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
          ),
        ),
      ]),
    ),
    protocol: v.intersect([
      VirtualGatewayPortProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
        ),
      ),
    ]),
    timeoutMillis: v.intersect([
      VirtualGatewayHealthCheckTimeoutMillisSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time to wait when receiving a response from the health check, in milliseconds.',
        ),
      ),
    ]),
    unhealthyThreshold: v.intersect([
      VirtualGatewayHealthCheckThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive failed health checks that must occur before declaring a virtual gateway unhealthy.',
        ),
      ),
    ]),
  }),
  v.description(
    "An object that represents the health check policy for a virtual gateway's listener.",
  ),
)

export type VirtualGatewayHealthCheckPolicy = v.InferOutput<
  typeof VirtualGatewayHealthCheckPolicySchema
>

export const VirtualGatewayPortMappingSchema = v.pipe(
  v.object({
    port: v.intersect([
      PortNumberSchema,
      v.pipe(v.any(), v.description('The port used for the port mapping. Specify one protocol.')),
    ]),
    protocol: v.intersect([
      VirtualGatewayPortProtocolSchema,
      v.pipe(v.any(), v.description('The protocol used for the port mapping.')),
    ]),
  }),
  v.description('An object that represents a port mapping.'),
)

export type VirtualGatewayPortMapping = v.InferOutput<typeof VirtualGatewayPortMappingSchema>

export const VirtualGatewayListenerTlsAcmCertificateSchema = v.pipe(
  v.object({
    certificateArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents an Certificate Manager certificate.'),
)

export type VirtualGatewayListenerTlsAcmCertificate = v.InferOutput<
  typeof VirtualGatewayListenerTlsAcmCertificateSchema
>

export const VirtualGatewayListenerTlsCertificateSchema = v.pipe(
  v.partial(
    v.object({
      acm: v.intersect([
        VirtualGatewayListenerTlsAcmCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents an Certificate Manager certificate.',
          ),
        ),
      ]),
      file: v.intersect([
        VirtualGatewayListenerTlsFileCertificateSchema,
        v.pipe(
          v.any(),
          v.description('A reference to an object that represents a local file certificate.'),
        ),
      ]),
      sds: v.intersect([
        VirtualGatewayListenerTlsSdsCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a virtual gateway's listener's Secret Discovery Service certificate.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  ),
)

export type VirtualGatewayListenerTlsCertificate = v.InferOutput<
  typeof VirtualGatewayListenerTlsCertificateSchema
>

export const VirtualGatewayListenerTlsModeSchema = v.picklist(['STRICT', 'PERMISSIVE', 'DISABLED'])

export type VirtualGatewayListenerTlsMode = v.InferOutput<
  typeof VirtualGatewayListenerTlsModeSchema
>

export const VirtualGatewayListenerTlsValidationContextTrustSchema = v.pipe(
  v.partial(
    v.object({
      file: v.intersect([
        VirtualGatewayTlsValidationContextFileTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          ),
        ),
      ]),
      sds: v.intersect([
        VirtualGatewayTlsValidationContextSdsTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context trust.",
  ),
)

export type VirtualGatewayListenerTlsValidationContextTrust = v.InferOutput<
  typeof VirtualGatewayListenerTlsValidationContextTrustSchema
>

export const VirtualGatewayListenerTlsValidationContextSchema = v.pipe(
  v.object({
    subjectAlternativeNames: v.optional(
      v.intersect([
        SubjectAlternativeNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents the SANs for a virtual gateway listener's Transport Layer Security (TLS) validation context.",
          ),
        ),
      ]),
    ),
    trust: v.intersect([
      VirtualGatewayListenerTlsValidationContextTrustSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        ),
      ),
    ]),
  }),
  v.description(
    "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
  ),
)

export type VirtualGatewayListenerTlsValidationContext = v.InferOutput<
  typeof VirtualGatewayListenerTlsValidationContextSchema
>

export const VirtualGatewayListenerTlsSchema = v.pipe(
  v.object({
    certificate: v.intersect([
      VirtualGatewayListenerTlsCertificateSchema,
      v.pipe(
        v.any(),
        v.description('An object that represents a Transport Layer Security (TLS) certificate.'),
      ),
    ]),
    mode: v.intersect([
      VirtualGatewayListenerTlsModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
        ),
      ),
    ]),
    validation: v.optional(
      v.intersect([
        VirtualGatewayListenerTlsValidationContextSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  ),
)

export type VirtualGatewayListenerTls = v.InferOutput<typeof VirtualGatewayListenerTlsSchema>

export const VirtualGatewayListenerSchema = v.pipe(
  v.object({
    connectionPool: v.optional(
      v.intersect([
        VirtualGatewayConnectionPoolSchema,
        v.pipe(
          v.any(),
          v.description('The connection pool information for the virtual gateway listener.'),
        ),
      ]),
    ),
    healthCheck: v.optional(
      v.intersect([
        VirtualGatewayHealthCheckPolicySchema,
        v.pipe(v.any(), v.description('The health check information for the listener.')),
      ]),
    ),
    portMapping: v.intersect([
      VirtualGatewayPortMappingSchema,
      v.pipe(v.any(), v.description('The port mapping information for the listener.')),
    ]),
    tls: v.optional(
      v.intersect([
        VirtualGatewayListenerTlsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents the Transport Layer Security (TLS) properties for the listener.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An object that represents a listener for a virtual gateway.'),
)

export type VirtualGatewayListener = v.InferOutput<typeof VirtualGatewayListenerSchema>

export const VirtualGatewayListenersSchema = v.array(VirtualGatewayListenerSchema)

export type VirtualGatewayListeners = v.InferOutput<typeof VirtualGatewayListenersSchema>

export const JsonKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type JsonKey = v.InferOutput<typeof JsonKeySchema>

export const JsonValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const JsonFormatRefSchema = v.pipe(
  v.object({
    key: v.intersect([
      JsonKeySchema,
      v.pipe(v.any(), v.description('The specified key for the JSON.')),
    ]),
    value: v.intersect([
      JsonValueSchema,
      v.pipe(v.any(), v.description('The specified value for the JSON.')),
    ]),
  }),
  v.description('An object that represents the key value pairs for the JSON.'),
)

export type JsonFormatRef = v.InferOutput<typeof JsonFormatRefSchema>

export const JsonFormatSchema = v.array(JsonFormatRefSchema)

export type JsonFormat = v.InferOutput<typeof JsonFormatSchema>

export const TextFormatSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type TextFormat = v.InferOutput<typeof TextFormatSchema>

export const LoggingFormatSchema = v.pipe(
  v.partial(
    v.object({
      json: v.intersect([JsonFormatSchema, v.pipe(v.any(), v.description('<p/>'))]),
      text: v.intersect([TextFormatSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('An object that represents the format for the logs.'),
)

export type LoggingFormat = v.InferOutput<typeof LoggingFormatSchema>

export const VirtualGatewayFileAccessLogSchema = v.pipe(
  v.object({
    format: v.optional(
      v.intersect([
        LoggingFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specified format for the virtual gateway access logs. It can be either <code>json_format</code> or <code>text_format</code>.',
          ),
        ),
      ]),
    ),
    path: v.intersect([
      FilePathSchema,
      v.pipe(
        v.any(),
        v.description(
          "The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.",
        ),
      ),
    ]),
  }),
  v.description('An object that represents an access log file.'),
)

export type VirtualGatewayFileAccessLog = v.InferOutput<typeof VirtualGatewayFileAccessLogSchema>

export const VirtualGatewayAccessLogSchema = v.pipe(
  v.partial(
    v.object({
      file: v.intersect([
        VirtualGatewayFileAccessLogSchema,
        v.pipe(v.any(), v.description('The file object to send virtual gateway access logs to.')),
      ]),
    }),
  ),
  v.description('The access log configuration for a virtual gateway.'),
)

export type VirtualGatewayAccessLog = v.InferOutput<typeof VirtualGatewayAccessLogSchema>

export const VirtualGatewayLoggingSchema = v.pipe(
  v.partial(
    v.object({
      accessLog: v.intersect([
        VirtualGatewayAccessLogSchema,
        v.pipe(v.any(), v.description('The access log configuration.')),
      ]),
    }),
  ),
  v.description('An object that represents logging information.'),
)

export type VirtualGatewayLogging = v.InferOutput<typeof VirtualGatewayLoggingSchema>

export const VirtualGatewaySpecSchema = v.pipe(
  v.object({
    backendDefaults: v.optional(
      v.intersect([
        VirtualGatewayBackendDefaultsSchema,
        v.pipe(
          v.any(),
          v.description('A reference to an object that represents the defaults for backends.'),
        ),
      ]),
    ),
    listeners: v.intersect([
      VirtualGatewayListenersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
        ),
      ),
    ]),
    logging: v.optional(VirtualGatewayLoggingSchema),
  }),
  v.description('An object that represents the specification of a service mesh resource.'),
)

export type VirtualGatewaySpec = v.InferOutput<typeof VirtualGatewaySpecSchema>

export const VirtualGatewayStatusCodeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualGatewayStatusCode = v.InferOutput<typeof VirtualGatewayStatusCodeSchema>

export const VirtualGatewayStatusSchema = v.pipe(
  v.object({
    status: v.intersect([
      VirtualGatewayStatusCodeSchema,
      v.pipe(v.any(), v.description('The current status.')),
    ]),
  }),
  v.description('An object that represents the status of the mesh resource.'),
)

export type VirtualGatewayStatus = v.InferOutput<typeof VirtualGatewayStatusSchema>

export const VirtualGatewayDataSchema = v.pipe(
  v.object({
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service mesh that the virtual gateway resides in.'),
      ),
    ]),
    metadata: ResourceMetadataSchema,
    spec: v.intersect([
      VirtualGatewaySpecSchema,
      v.pipe(v.any(), v.description('The specifications of the virtual gateway.')),
    ]),
    status: v.intersect([
      VirtualGatewayStatusSchema,
      v.pipe(v.any(), v.description('The current status of the virtual gateway.')),
    ]),
    virtualGatewayName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual gateway.')),
    ]),
  }),
  v.description('An object that represents a virtual gateway returned by a describe operation.'),
)

export type VirtualGatewayData = v.InferOutput<typeof VirtualGatewayDataSchema>

export const CreateVirtualGatewayOutputSchema = v.object({
  virtualGateway: v.intersect([
    VirtualGatewayDataSchema,
    v.pipe(
      v.any(),
      v.description('The full description of your virtual gateway following the create call.'),
    ),
  ]),
})

export type CreateVirtualGatewayOutput = v.InferOutput<typeof CreateVirtualGatewayOutputSchema>

export const ListenerTlsFileCertificateSchema = v.pipe(
  v.object({
    certificateChain: v.intersect([
      FilePathSchema,
      v.pipe(v.any(), v.description('The certificate chain for the certificate.')),
    ]),
    privateKey: v.intersect([
      FilePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The private key for a certificate stored on the file system of the virtual node that the proxy is running on.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  ),
)

export type ListenerTlsFileCertificate = v.InferOutput<typeof ListenerTlsFileCertificateSchema>

export const SdsSecretNameSchema = v.string()

export type SdsSecretName = v.InferOutput<typeof SdsSecretNameSchema>

export const ListenerTlsSdsCertificateSchema = v.pipe(
  v.object({
    secretName: v.intersect([
      SdsSecretNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to an object that represents the name of the secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents the listener\'s Secret Discovery Service certificate. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  ),
)

export type ListenerTlsSdsCertificate = v.InferOutput<typeof ListenerTlsSdsCertificateSchema>

export const ClientTlsCertificateSchema = v.pipe(
  v.partial(
    v.object({
      file: v.intersect([
        ListenerTlsFileCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">Transport Layer Security (TLS)</a>.',
          ),
        ),
      ]),
      sds: v.intersect([
        ListenerTlsSdsCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a client's TLS Secret Discovery Service certificate.",
          ),
        ),
      ]),
    }),
  ),
  v.description("An object that represents the client's certificate."),
)

export type ClientTlsCertificate = v.InferOutput<typeof ClientTlsCertificateSchema>

export const CertificateAuthorityArnsSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(1),
  v.maxLength(3),
)

export type CertificateAuthorityArns = v.InferOutput<typeof CertificateAuthorityArnsSchema>

export const TlsValidationContextAcmTrustSchema = v.pipe(
  v.object({
    certificateAuthorityArns: v.intersect([
      CertificateAuthorityArnsSchema,
      v.pipe(v.any(), v.description('One or more ACM Amazon Resource Name (ARN)s.')),
    ]),
  }),
  v.description(
    'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  ),
)

export type TlsValidationContextAcmTrust = v.InferOutput<typeof TlsValidationContextAcmTrustSchema>

export const TlsValidationContextFileTrustSchema = v.pipe(
  v.object({
    certificateChain: v.intersect([
      FilePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  ),
)

export type TlsValidationContextFileTrust = v.InferOutput<
  typeof TlsValidationContextFileTrustSchema
>

export const TlsValidationContextSdsTrustSchema = v.pipe(
  v.object({
    secretName: v.intersect([
      SdsSecretNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to an object that represents the name of the secret for a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  ),
)

export type TlsValidationContextSdsTrust = v.InferOutput<typeof TlsValidationContextSdsTrustSchema>

export const TlsValidationContextTrustSchema = v.pipe(
  v.partial(
    v.object({
      acm: v.intersect([
        TlsValidationContextAcmTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
          ),
        ),
      ]),
      file: v.intersect([
        TlsValidationContextFileTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          ),
        ),
      ]),
      sds: v.intersect([
        TlsValidationContextSdsTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that represents a Transport Layer Security (TLS) validation context trust.',
  ),
)

export type TlsValidationContextTrust = v.InferOutput<typeof TlsValidationContextTrustSchema>

export const TlsValidationContextSchema = v.pipe(
  v.object({
    subjectAlternativeNames: v.optional(
      v.intersect([
        SubjectAlternativeNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents the SANs for a Transport Layer Security (TLS) validation context. If you don't specify SANs on the <i>terminating</i> mesh endpoint, the Envoy proxy for that node doesn't verify the SAN on a peer client certificate. If you don't specify SANs on the <i>originating</i> mesh endpoint, the SAN on the certificate provided by the terminating endpoint must match the mesh endpoint service discovery configuration. Since SPIRE vended certificates have a SPIFFE ID as a name, you must set the SAN since the name doesn't match the service discovery name.",
          ),
        ),
      ]),
    ),
    trust: v.intersect([
      TlsValidationContextTrustSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that represents how the proxy will validate its peer during Transport Layer Security (TLS) negotiation.',
  ),
)

export type TlsValidationContext = v.InferOutput<typeof TlsValidationContextSchema>

export const ClientPolicyTlsSchema = v.pipe(
  v.object({
    certificate: v.optional(
      v.intersect([
        ClientTlsCertificateSchema,
        v.pipe(
          v.any(),
          v.description("A reference to an object that represents a client's TLS certificate."),
        ),
      ]),
    ),
    enforce: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
          ),
        ),
      ]),
    ),
    ports: v.optional(
      v.intersect([
        PortSetSchema,
        v.pipe(v.any(), v.description('One or more ports that the policy is enforced for.')),
      ]),
    ),
    validation: v.intersect([
      TlsValidationContextSchema,
      v.pipe(
        v.any(),
        v.description('A reference to an object that represents a TLS validation context.'),
      ),
    ]),
  }),
  v.description(
    'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
  ),
)

export type ClientPolicyTls = v.InferOutput<typeof ClientPolicyTlsSchema>

export const ClientPolicySchema = v.pipe(
  v.partial(
    v.object({
      tls: v.intersect([
        ClientPolicyTlsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents a client policy.'),
)

export type ClientPolicy = v.InferOutput<typeof ClientPolicySchema>

export const BackendDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      clientPolicy: v.intersect([
        ClientPolicySchema,
        v.pipe(v.any(), v.description('A reference to an object that represents a client policy.')),
      ]),
    }),
  ),
  v.description('An object that represents the default properties for a backend.'),
)

export type BackendDefaults = v.InferOutput<typeof BackendDefaultsSchema>

export const VirtualServiceBackendSchema = v.pipe(
  v.object({
    clientPolicy: v.optional(
      v.intersect([
        ClientPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents the client policy for a backend.',
          ),
        ),
      ]),
    ),
    virtualServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the virtual service that is acting as a virtual node backend.'),
      ),
    ]),
  }),
  v.description('An object that represents a virtual service backend for a virtual node.'),
)

export type VirtualServiceBackend = v.InferOutput<typeof VirtualServiceBackendSchema>

export const BackendSchema = v.pipe(
  v.partial(
    v.object({
      virtualService: v.intersect([
        VirtualServiceBackendSchema,
        v.pipe(v.any(), v.description('Specifies a virtual service to use as a backend. ')),
      ]),
    }),
  ),
  v.description(
    'An object that represents the backends that a virtual node is expected to send outbound traffic to.',
  ),
)

export type Backend = v.InferOutput<typeof BackendSchema>

export const BackendsSchema = v.array(BackendSchema)

export type Backends = v.InferOutput<typeof BackendsSchema>

export const VirtualNodeGrpcConnectionPoolSchema = v.pipe(
  v.object({
    maxRequests: v.intersect([
      MaxRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents a type of connection pool.'),
)

export type VirtualNodeGrpcConnectionPool = v.InferOutput<
  typeof VirtualNodeGrpcConnectionPoolSchema
>

export const VirtualNodeHttpConnectionPoolSchema = v.pipe(
  v.object({
    maxConnections: v.intersect([
      MaxConnectionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
        ),
      ),
    ]),
    maxPendingRequests: v.optional(
      v.intersect([
        MaxPendingRequestsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An object that represents a type of connection pool.'),
)

export type VirtualNodeHttpConnectionPool = v.InferOutput<
  typeof VirtualNodeHttpConnectionPoolSchema
>

export const VirtualNodeHttp2ConnectionPoolSchema = v.pipe(
  v.object({
    maxRequests: v.intersect([
      MaxRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents a type of connection pool.'),
)

export type VirtualNodeHttp2ConnectionPool = v.InferOutput<
  typeof VirtualNodeHttp2ConnectionPoolSchema
>

export const VirtualNodeTcpConnectionPoolSchema = v.pipe(
  v.object({
    maxConnections: v.intersect([
      MaxConnectionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents a type of connection pool.'),
)

export type VirtualNodeTcpConnectionPool = v.InferOutput<typeof VirtualNodeTcpConnectionPoolSchema>

export const VirtualNodeConnectionPoolSchema = v.pipe(
  v.partial(
    v.object({
      grpc: v.intersect([
        VirtualNodeGrpcConnectionPoolSchema,
        v.pipe(v.any(), v.description('An object that represents a type of connection pool.')),
      ]),
      http: v.intersect([
        VirtualNodeHttpConnectionPoolSchema,
        v.pipe(v.any(), v.description('An object that represents a type of connection pool.')),
      ]),
      http2: v.intersect([
        VirtualNodeHttp2ConnectionPoolSchema,
        v.pipe(v.any(), v.description('An object that represents a type of connection pool.')),
      ]),
      tcp: v.intersect([
        VirtualNodeTcpConnectionPoolSchema,
        v.pipe(v.any(), v.description('An object that represents a type of connection pool.')),
      ]),
    }),
  ),
  v.description(
    '<p>An object that represents the type of virtual node connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p> <p/>',
  ),
)

export type VirtualNodeConnectionPool = v.InferOutput<typeof VirtualNodeConnectionPoolSchema>

export const HealthCheckThresholdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(10),
)

export type HealthCheckThreshold = v.InferOutput<typeof HealthCheckThresholdSchema>

export const HealthCheckIntervalMillisSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5000),
  v.maxValue(300000),
)

export type HealthCheckIntervalMillis = v.InferOutput<typeof HealthCheckIntervalMillisSchema>

export const PortProtocolSchema = v.picklist(['http', 'tcp', 'http2', 'grpc'])

export type PortProtocol = v.InferOutput<typeof PortProtocolSchema>

export const HealthCheckTimeoutMillisSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2000),
  v.maxValue(60000),
)

export type HealthCheckTimeoutMillis = v.InferOutput<typeof HealthCheckTimeoutMillisSchema>

export const HealthCheckPolicySchema = v.pipe(
  v.object({
    healthyThreshold: v.intersect([
      HealthCheckThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive successful health checks that must occur before declaring listener healthy.',
        ),
      ),
    ]),
    intervalMillis: v.intersect([
      HealthCheckIntervalMillisSchema,
      v.pipe(
        v.any(),
        v.description('The time period in milliseconds between each health check execution.'),
      ),
    ]),
    path: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
          ),
        ),
      ]),
    ),
    port: v.optional(
      v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
          ),
        ),
      ]),
    ),
    protocol: v.intersect([
      PortProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
        ),
      ),
    ]),
    timeoutMillis: v.intersect([
      HealthCheckTimeoutMillisSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time to wait when receiving a response from the health check, in milliseconds.',
        ),
      ),
    ]),
    unhealthyThreshold: v.intersect([
      HealthCheckThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive failed health checks that must occur before declaring a virtual node unhealthy. ',
        ),
      ),
    ]),
  }),
  v.description("An object that represents the health check policy for a virtual node's listener."),
)

export type HealthCheckPolicy = v.InferOutput<typeof HealthCheckPolicySchema>

export const OutlierDetectionMaxEjectionPercentSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100),
)

export type OutlierDetectionMaxEjectionPercent = v.InferOutput<
  typeof OutlierDetectionMaxEjectionPercentSchema
>

export const OutlierDetectionMaxServerErrorsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type OutlierDetectionMaxServerErrors = v.InferOutput<
  typeof OutlierDetectionMaxServerErrorsSchema
>

export const OutlierDetectionSchema = v.pipe(
  v.object({
    baseEjectionDuration: v.intersect([
      DurationSchema,
      v.pipe(v.any(), v.description('The base amount of time for which a host is ejected.')),
    ]),
    interval: v.intersect([
      DurationSchema,
      v.pipe(v.any(), v.description('The time interval between ejection sweep analysis.')),
    ]),
    maxEjectionPercent: v.intersect([
      OutlierDetectionMaxEjectionPercentSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum percentage of hosts in load balancing pool for upstream service that can be ejected. Will eject at least one host regardless of the value.',
        ),
      ),
    ]),
    maxServerErrors: v.intersect([
      OutlierDetectionMaxServerErrorsSchema,
      v.pipe(
        v.any(),
        v.description('Number of consecutive <code>5xx</code> errors required for ejection. '),
      ),
    ]),
  }),
  v.description("An object that represents the outlier detection for a virtual node's listener."),
)

export type OutlierDetection = v.InferOutput<typeof OutlierDetectionSchema>

export const PortMappingSchema = v.pipe(
  v.object({
    port: v.intersect([
      PortNumberSchema,
      v.pipe(v.any(), v.description('The port used for the port mapping.')),
    ]),
    protocol: v.intersect([
      PortProtocolSchema,
      v.pipe(
        v.any(),
        v.description('The protocol used for the port mapping. Specify one protocol.'),
      ),
    ]),
  }),
  v.description('An object that represents a port mapping.'),
)

export type PortMapping = v.InferOutput<typeof PortMappingSchema>

export const ListenerTimeoutSchema = v.pipe(
  v.partial(
    v.object({
      grpc: v.intersect([
        GrpcTimeoutSchema,
        v.pipe(v.any(), v.description('An object that represents types of timeouts. ')),
      ]),
      http: v.intersect([
        HttpTimeoutSchema,
        v.pipe(v.any(), v.description('An object that represents types of timeouts. ')),
      ]),
      http2: v.intersect([
        HttpTimeoutSchema,
        v.pipe(v.any(), v.description('An object that represents types of timeouts. ')),
      ]),
      tcp: v.intersect([
        TcpTimeoutSchema,
        v.pipe(v.any(), v.description('An object that represents types of timeouts. ')),
      ]),
    }),
  ),
  v.description('An object that represents timeouts for different protocols.'),
)

export type ListenerTimeout = v.InferOutput<typeof ListenerTimeoutSchema>

export const ListenerTlsAcmCertificateSchema = v.pipe(
  v.object({
    certificateArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
        ),
      ),
    ]),
  }),
  v.description('An object that represents an Certificate Manager certificate.'),
)

export type ListenerTlsAcmCertificate = v.InferOutput<typeof ListenerTlsAcmCertificateSchema>

export const ListenerTlsCertificateSchema = v.pipe(
  v.partial(
    v.object({
      acm: v.intersect([
        ListenerTlsAcmCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents an Certificate Manager certificate.',
          ),
        ),
      ]),
      file: v.intersect([
        ListenerTlsFileCertificateSchema,
        v.pipe(
          v.any(),
          v.description('A reference to an object that represents a local file certificate.'),
        ),
      ]),
      sds: v.intersect([
        ListenerTlsSdsCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a listener's Secret Discovery Service certificate.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  ),
)

export type ListenerTlsCertificate = v.InferOutput<typeof ListenerTlsCertificateSchema>

export const ListenerTlsModeSchema = v.picklist(['STRICT', 'PERMISSIVE', 'DISABLED'])

export type ListenerTlsMode = v.InferOutput<typeof ListenerTlsModeSchema>

export const ListenerTlsValidationContextTrustSchema = v.pipe(
  v.partial(
    v.object({
      file: v.intersect([
        TlsValidationContextFileTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          ),
        ),
      ]),
      sds: v.intersect([
        TlsValidationContextSdsTrustSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An object that represents a listener's Transport Layer Security (TLS) validation context trust.",
  ),
)

export type ListenerTlsValidationContextTrust = v.InferOutput<
  typeof ListenerTlsValidationContextTrustSchema
>

export const ListenerTlsValidationContextSchema = v.pipe(
  v.object({
    subjectAlternativeNames: v.optional(
      v.intersect([
        SubjectAlternativeNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents the SANs for a listener's Transport Layer Security (TLS) validation context.",
          ),
        ),
      ]),
    ),
    trust: v.intersect([
      ListenerTlsValidationContextTrustSchema,
      v.pipe(
        v.any(),
        v.description(
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        ),
      ),
    ]),
  }),
  v.description(
    "An object that represents a listener's Transport Layer Security (TLS) validation context.",
  ),
)

export type ListenerTlsValidationContext = v.InferOutput<typeof ListenerTlsValidationContextSchema>

export const ListenerTlsSchema = v.pipe(
  v.object({
    certificate: v.intersect([
      ListenerTlsCertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          "A reference to an object that represents a listener's Transport Layer Security (TLS) certificate.",
        ),
      ),
    ]),
    mode: v.intersect([
      ListenerTlsModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
        ),
      ),
    ]),
    validation: v.optional(
      v.intersect([
        ListenerTlsValidationContextSchema,
        v.pipe(
          v.any(),
          v.description(
            "A reference to an object that represents a listener's Transport Layer Security (TLS) validation context.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  ),
)

export type ListenerTls = v.InferOutput<typeof ListenerTlsSchema>

export const ListenerSchema = v.pipe(
  v.object({
    connectionPool: v.optional(
      v.intersect([
        VirtualNodeConnectionPoolSchema,
        v.pipe(v.any(), v.description('The connection pool information for the listener.')),
      ]),
    ),
    healthCheck: v.optional(
      v.intersect([
        HealthCheckPolicySchema,
        v.pipe(v.any(), v.description('The health check information for the listener.')),
      ]),
    ),
    outlierDetection: v.optional(
      v.intersect([
        OutlierDetectionSchema,
        v.pipe(v.any(), v.description('The outlier detection information for the listener.')),
      ]),
    ),
    portMapping: v.intersect([
      PortMappingSchema,
      v.pipe(v.any(), v.description('The port mapping information for the listener.')),
    ]),
    timeout: v.optional(
      v.intersect([
        ListenerTimeoutSchema,
        v.pipe(
          v.any(),
          v.description('An object that represents timeouts for different protocols.'),
        ),
      ]),
    ),
    tls: v.optional(
      v.intersect([
        ListenerTlsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to an object that represents the Transport Layer Security (TLS) properties for a listener.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An object that represents a listener for a virtual node.'),
)

export type Listener = v.InferOutput<typeof ListenerSchema>

export const ListenersSchema = v.array(ListenerSchema)

export type Listeners = v.InferOutput<typeof ListenersSchema>

export const FileAccessLogSchema = v.pipe(
  v.object({
    format: v.optional(
      v.intersect([
        LoggingFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specified format for the logs. The format is either <code>json_format</code> or <code>text_format</code>.',
          ),
        ),
      ]),
    ),
    path: v.intersect([
      FilePathSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.</p> <pre><code> &lt;note&gt; &lt;p&gt;The Envoy process must have write permissions to the path that you specify here. Otherwise, Envoy fails to bootstrap properly.&lt;/p&gt; &lt;/note&gt; </code></pre>",
        ),
      ),
    ]),
  }),
  v.description('An object that represents an access log file.'),
)

export type FileAccessLog = v.InferOutput<typeof FileAccessLogSchema>

export const AccessLogSchema = v.pipe(
  v.partial(
    v.object({
      file: v.intersect([
        FileAccessLogSchema,
        v.pipe(v.any(), v.description('The file object to send virtual node access logs to.')),
      ]),
    }),
  ),
  v.description('An object that represents the access logging information for a virtual node.'),
)

export type AccessLog = v.InferOutput<typeof AccessLogSchema>

export const LoggingSchema = v.pipe(
  v.partial(
    v.object({
      accessLog: v.intersect([
        AccessLogSchema,
        v.pipe(v.any(), v.description('The access log configuration for a virtual node.')),
      ]),
    }),
  ),
  v.description('An object that represents the logging information for a virtual node.'),
)

export type Logging = v.InferOutput<typeof LoggingSchema>

export const AwsCloudMapInstanceAttributeKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9!-~]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AwsCloudMapInstanceAttributeKey = v.InferOutput<
  typeof AwsCloudMapInstanceAttributeKeySchema
>

export const AwsCloudMapInstanceAttributeValueSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9!-~][  a-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type AwsCloudMapInstanceAttributeValue = v.InferOutput<
  typeof AwsCloudMapInstanceAttributeValueSchema
>

export const AwsCloudMapInstanceAttributeSchema = v.pipe(
  v.object({
    key: v.intersect([
      AwsCloudMapInstanceAttributeKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
        ),
      ),
    ]),
    value: v.intersect([
      AwsCloudMapInstanceAttributeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>An object that represents the Cloud Map attribute information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  ),
)

export type AwsCloudMapInstanceAttribute = v.InferOutput<typeof AwsCloudMapInstanceAttributeSchema>

export const AwsCloudMapInstanceAttributesSchema = v.array(AwsCloudMapInstanceAttributeSchema)

export type AwsCloudMapInstanceAttributes = v.InferOutput<
  typeof AwsCloudMapInstanceAttributesSchema
>

export const AwsCloudMapNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type AwsCloudMapName = v.InferOutput<typeof AwsCloudMapNameSchema>

export const AwsCloudMapServiceDiscoverySchema = v.pipe(
  v.object({
    attributes: v.optional(
      v.intersect([
        AwsCloudMapInstanceAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string map that contains attributes with values that you can use to filter instances by any custom attribute that you specified when you registered the instance. Only instances that match all of the specified key/value pairs will be returned.',
          ),
        ),
      ]),
    ),
    ipPreference: v.optional(
      v.intersect([
        IpPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
          ),
        ),
      ]),
    ),
    namespaceName: v.intersect([
      AwsCloudMapNameSchema,
      v.pipe(v.any(), v.description('The name of the Cloud Map namespace to use.')),
    ]),
    serviceName: v.intersect([
      AwsCloudMapNameSchema,
      v.pipe(v.any(), v.description('The name of the Cloud Map service to use.')),
    ]),
  }),
  v.description(
    '<p>An object that represents the Cloud Map service discovery information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  ),
)

export type AwsCloudMapServiceDiscovery = v.InferOutput<typeof AwsCloudMapServiceDiscoverySchema>

export const HostnameSchema = v.string()

export type Hostname = v.InferOutput<typeof HostnameSchema>

export const DnsResponseTypeSchema = v.picklist(['LOADBALANCER', 'ENDPOINTS'])

export type DnsResponseType = v.InferOutput<typeof DnsResponseTypeSchema>

export const DnsServiceDiscoverySchema = v.pipe(
  v.object({
    hostname: v.intersect([
      HostnameSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the DNS service discovery hostname for the virtual node. '),
      ),
    ]),
    ipPreference: v.optional(
      v.intersect([
        IpPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
          ),
        ),
      ]),
    ),
    responseType: v.optional(
      v.intersect([
        DnsResponseTypeSchema,
        v.pipe(v.any(), v.description('Specifies the DNS response type for the virtual node.')),
      ]),
    ),
  }),
  v.description(
    'An object that represents the DNS service discovery information for your virtual node.',
  ),
)

export type DnsServiceDiscovery = v.InferOutput<typeof DnsServiceDiscoverySchema>

export const ServiceDiscoverySchema = v.pipe(
  v.partial(
    v.object({
      awsCloudMap: v.intersect([
        AwsCloudMapServiceDiscoverySchema,
        v.pipe(v.any(), v.description('Specifies any Cloud Map information for the virtual node.')),
      ]),
      dns: v.intersect([
        DnsServiceDiscoverySchema,
        v.pipe(v.any(), v.description('Specifies the DNS information for the virtual node.')),
      ]),
    }),
  ),
  v.description('An object that represents the service discovery information for a virtual node.'),
)

export type ServiceDiscovery = v.InferOutput<typeof ServiceDiscoverySchema>

export const VirtualNodeSpecSchema = v.pipe(
  v.partial(
    v.object({
      backendDefaults: v.intersect([
        BackendDefaultsSchema,
        v.pipe(
          v.any(),
          v.description('A reference to an object that represents the defaults for backends.'),
        ),
      ]),
      backends: v.intersect([
        BackendsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The backends that the virtual node is expected to send outbound traffic to.',
          ),
        ),
      ]),
      listeners: v.intersect([
        ListenersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
          ),
        ),
      ]),
      logging: v.intersect([
        LoggingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The inbound and outbound access logging information for the virtual node.',
          ),
        ),
      ]),
      serviceDiscovery: v.intersect([
        ServiceDiscoverySchema,
        v.pipe(
          v.any(),
          v.description(
            'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents the specification of a virtual node.'),
)

export type VirtualNodeSpec = v.InferOutput<typeof VirtualNodeSpecSchema>

export const VirtualNodeStatusCodeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualNodeStatusCode = v.InferOutput<typeof VirtualNodeStatusCodeSchema>

export const VirtualNodeStatusSchema = v.pipe(
  v.object({
    status: v.intersect([
      VirtualNodeStatusCodeSchema,
      v.pipe(v.any(), v.description('The current status of the virtual node.')),
    ]),
  }),
  v.description('An object that represents the current status of the virtual node.'),
)

export type VirtualNodeStatus = v.InferOutput<typeof VirtualNodeStatusSchema>

export const VirtualNodeDataSchema = v.pipe(
  v.object({
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service mesh that the virtual node resides in.'),
      ),
    ]),
    metadata: v.intersect([
      ResourceMetadataSchema,
      v.pipe(v.any(), v.description('The associated metadata for the virtual node.')),
    ]),
    spec: v.intersect([
      VirtualNodeSpecSchema,
      v.pipe(v.any(), v.description('The specifications of the virtual node.')),
    ]),
    status: v.intersect([
      VirtualNodeStatusSchema,
      v.pipe(v.any(), v.description('The current status for the virtual node.')),
    ]),
    virtualNodeName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual node.')),
    ]),
  }),
  v.description('An object that represents a virtual node returned by a describe operation.'),
)

export type VirtualNodeData = v.InferOutput<typeof VirtualNodeDataSchema>

export const CreateVirtualNodeOutputSchema = v.pipe(
  v.object({
    virtualNode: v.intersect([
      VirtualNodeDataSchema,
      v.pipe(
        v.any(),
        v.description('The full description of your virtual node following the create call.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateVirtualNodeOutput = v.InferOutput<typeof CreateVirtualNodeOutputSchema>

export const VirtualRouterListenerSchema = v.pipe(
  v.object({ portMapping: PortMappingSchema }),
  v.description('An object that represents a virtual router listener.'),
)

export type VirtualRouterListener = v.InferOutput<typeof VirtualRouterListenerSchema>

export const VirtualRouterListenersSchema = v.array(VirtualRouterListenerSchema)

export type VirtualRouterListeners = v.InferOutput<typeof VirtualRouterListenersSchema>

export const VirtualRouterSpecSchema = v.pipe(
  v.partial(
    v.object({
      listeners: v.intersect([
        VirtualRouterListenersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents the specification of a virtual router.'),
)

export type VirtualRouterSpec = v.InferOutput<typeof VirtualRouterSpecSchema>

export const VirtualRouterStatusCodeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualRouterStatusCode = v.InferOutput<typeof VirtualRouterStatusCodeSchema>

export const VirtualRouterStatusSchema = v.pipe(
  v.object({
    status: v.intersect([
      VirtualRouterStatusCodeSchema,
      v.pipe(v.any(), v.description('The current status of the virtual router.')),
    ]),
  }),
  v.description('An object that represents the status of a virtual router. '),
)

export type VirtualRouterStatus = v.InferOutput<typeof VirtualRouterStatusSchema>

export const VirtualRouterDataSchema = v.pipe(
  v.object({
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service mesh that the virtual router resides in.'),
      ),
    ]),
    metadata: v.intersect([
      ResourceMetadataSchema,
      v.pipe(v.any(), v.description('The associated metadata for the virtual router.')),
    ]),
    spec: v.intersect([
      VirtualRouterSpecSchema,
      v.pipe(v.any(), v.description('The specifications of the virtual router.')),
    ]),
    status: v.intersect([
      VirtualRouterStatusSchema,
      v.pipe(v.any(), v.description('The current status of the virtual router.')),
    ]),
    virtualRouterName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual router.')),
    ]),
  }),
  v.description('An object that represents a virtual router returned by a describe operation.'),
)

export type VirtualRouterData = v.InferOutput<typeof VirtualRouterDataSchema>

export const CreateVirtualRouterOutputSchema = v.pipe(
  v.object({
    virtualRouter: v.intersect([
      VirtualRouterDataSchema,
      v.pipe(
        v.any(),
        v.description('The full description of your virtual router following the create call.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateVirtualRouterOutput = v.InferOutput<typeof CreateVirtualRouterOutputSchema>

export const VirtualNodeServiceProviderSchema = v.pipe(
  v.object({
    virtualNodeName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the virtual node that is acting as a service provider.'),
      ),
    ]),
  }),
  v.description('An object that represents a virtual node service provider.'),
)

export type VirtualNodeServiceProvider = v.InferOutput<typeof VirtualNodeServiceProviderSchema>

export const VirtualRouterServiceProviderSchema = v.pipe(
  v.object({
    virtualRouterName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the virtual router that is acting as a service provider.'),
      ),
    ]),
  }),
  v.description('An object that represents a virtual node service provider.'),
)

export type VirtualRouterServiceProvider = v.InferOutput<typeof VirtualRouterServiceProviderSchema>

export const VirtualServiceProviderSchema = v.pipe(
  v.partial(
    v.object({
      virtualNode: v.intersect([
        VirtualNodeServiceProviderSchema,
        v.pipe(v.any(), v.description('The virtual node associated with a virtual service.')),
      ]),
      virtualRouter: v.intersect([
        VirtualRouterServiceProviderSchema,
        v.pipe(v.any(), v.description('The virtual router associated with a virtual service.')),
      ]),
    }),
  ),
  v.description('An object that represents the provider for a virtual service.'),
)

export type VirtualServiceProvider = v.InferOutput<typeof VirtualServiceProviderSchema>

export const VirtualServiceSpecSchema = v.pipe(
  v.partial(
    v.object({
      provider: v.intersect([
        VirtualServiceProviderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents the specification of a virtual service.'),
)

export type VirtualServiceSpec = v.InferOutput<typeof VirtualServiceSpecSchema>

export const VirtualServiceStatusCodeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualServiceStatusCode = v.InferOutput<typeof VirtualServiceStatusCodeSchema>

export const VirtualServiceStatusSchema = v.pipe(
  v.object({
    status: v.intersect([
      VirtualServiceStatusCodeSchema,
      v.pipe(v.any(), v.description('The current status of the virtual service.')),
    ]),
  }),
  v.description('An object that represents the status of a virtual service.'),
)

export type VirtualServiceStatus = v.InferOutput<typeof VirtualServiceStatusSchema>

export const VirtualServiceDataSchema = v.pipe(
  v.object({
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service mesh that the virtual service resides in.'),
      ),
    ]),
    metadata: ResourceMetadataSchema,
    spec: v.intersect([
      VirtualServiceSpecSchema,
      v.pipe(v.any(), v.description('The specifications of the virtual service.')),
    ]),
    status: v.intersect([
      VirtualServiceStatusSchema,
      v.pipe(v.any(), v.description('The current status of the virtual service.')),
    ]),
    virtualServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual service.')),
    ]),
  }),
  v.description('An object that represents a virtual service returned by a describe operation.'),
)

export type VirtualServiceData = v.InferOutput<typeof VirtualServiceDataSchema>

export const CreateVirtualServiceOutputSchema = v.pipe(
  v.object({
    virtualService: v.intersect([
      VirtualServiceDataSchema,
      v.pipe(
        v.any(),
        v.description('The full description of your virtual service following the create call.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateVirtualServiceOutput = v.InferOutput<typeof CreateVirtualServiceOutputSchema>

export const DeleteGatewayRouteOutputSchema = v.object({
  gatewayRoute: v.intersect([
    GatewayRouteDataSchema,
    v.pipe(v.any(), v.description('The gateway route that was deleted.')),
  ]),
})

export type DeleteGatewayRouteOutput = v.InferOutput<typeof DeleteGatewayRouteOutputSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteMeshOutputSchema = v.pipe(
  v.object({
    mesh: v.intersect([
      MeshDataSchema,
      v.pipe(v.any(), v.description('The service mesh that was deleted.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteMeshOutput = v.InferOutput<typeof DeleteMeshOutputSchema>

export const DeleteRouteOutputSchema = v.pipe(
  v.object({
    route: v.intersect([
      RouteDataSchema,
      v.pipe(v.any(), v.description('The route that was deleted.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteRouteOutput = v.InferOutput<typeof DeleteRouteOutputSchema>

export const DeleteVirtualGatewayOutputSchema = v.object({
  virtualGateway: v.intersect([
    VirtualGatewayDataSchema,
    v.pipe(v.any(), v.description('The virtual gateway that was deleted.')),
  ]),
})

export type DeleteVirtualGatewayOutput = v.InferOutput<typeof DeleteVirtualGatewayOutputSchema>

export const DeleteVirtualNodeOutputSchema = v.pipe(
  v.object({
    virtualNode: v.intersect([
      VirtualNodeDataSchema,
      v.pipe(v.any(), v.description('The virtual node that was deleted.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteVirtualNodeOutput = v.InferOutput<typeof DeleteVirtualNodeOutputSchema>

export const DeleteVirtualRouterOutputSchema = v.pipe(
  v.object({
    virtualRouter: v.intersect([
      VirtualRouterDataSchema,
      v.pipe(v.any(), v.description('The virtual router that was deleted.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteVirtualRouterOutput = v.InferOutput<typeof DeleteVirtualRouterOutputSchema>

export const DeleteVirtualServiceOutputSchema = v.pipe(
  v.object({
    virtualService: v.intersect([
      VirtualServiceDataSchema,
      v.pipe(v.any(), v.description('The virtual service that was deleted.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteVirtualServiceOutput = v.InferOutput<typeof DeleteVirtualServiceOutputSchema>

export const DescribeGatewayRouteOutputSchema = v.object({
  gatewayRoute: v.intersect([
    GatewayRouteDataSchema,
    v.pipe(v.any(), v.description('The full description of your gateway route.')),
  ]),
})

export type DescribeGatewayRouteOutput = v.InferOutput<typeof DescribeGatewayRouteOutputSchema>

export const DescribeMeshOutputSchema = v.pipe(
  v.object({
    mesh: v.intersect([
      MeshDataSchema,
      v.pipe(v.any(), v.description('The full description of your service mesh.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeMeshOutput = v.InferOutput<typeof DescribeMeshOutputSchema>

export const DescribeRouteOutputSchema = v.pipe(
  v.object({
    route: v.intersect([
      RouteDataSchema,
      v.pipe(v.any(), v.description('The full description of your route.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeRouteOutput = v.InferOutput<typeof DescribeRouteOutputSchema>

export const DescribeVirtualGatewayOutputSchema = v.object({
  virtualGateway: v.intersect([
    VirtualGatewayDataSchema,
    v.pipe(v.any(), v.description('The full description of your virtual gateway.')),
  ]),
})

export type DescribeVirtualGatewayOutput = v.InferOutput<typeof DescribeVirtualGatewayOutputSchema>

export const DescribeVirtualNodeOutputSchema = v.pipe(
  v.object({
    virtualNode: v.intersect([
      VirtualNodeDataSchema,
      v.pipe(v.any(), v.description('The full description of your virtual node.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeVirtualNodeOutput = v.InferOutput<typeof DescribeVirtualNodeOutputSchema>

export const DescribeVirtualRouterOutputSchema = v.pipe(
  v.object({
    virtualRouter: v.intersect([
      VirtualRouterDataSchema,
      v.pipe(v.any(), v.description('The full description of your virtual router.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeVirtualRouterOutput = v.InferOutput<typeof DescribeVirtualRouterOutputSchema>

export const DescribeVirtualServiceOutputSchema = v.pipe(
  v.object({
    virtualService: v.intersect([
      VirtualServiceDataSchema,
      v.pipe(v.any(), v.description('The full description of your virtual service.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeVirtualServiceOutput = v.InferOutput<typeof DescribeVirtualServiceOutputSchema>

export const GatewayRouteRefSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The full Amazon Resource Name (ARN) for the gateway route.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    gatewayRouteName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the gateway route.')),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service mesh that the resource resides in. ')),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
    virtualGatewayName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The virtual gateway that the gateway route is associated with.'),
      ),
    ]),
  }),
  v.description('An object that represents a gateway route returned by a list operation.'),
)

export type GatewayRouteRef = v.InferOutput<typeof GatewayRouteRefSchema>

export const GatewayRouteListSchema = v.array(GatewayRouteRefSchema)

export type GatewayRouteList = v.InferOutput<typeof GatewayRouteListSchema>

export const ListGatewayRoutesOutputSchema = v.object({
  gatewayRoutes: v.intersect([
    GatewayRouteListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of existing gateway routes for the specified service mesh and virtual gateway.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>ListGatewayRoutes</code> request. When the results of a <code>ListGatewayRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  ),
})

export type ListGatewayRoutesOutput = v.InferOutput<typeof ListGatewayRoutesOutputSchema>

export const MeshRefSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The full Amazon Resource Name (ARN) of the service mesh.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service mesh.')),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
  }),
  v.description('An object that represents a service mesh returned by a list operation.'),
)

export type MeshRef = v.InferOutput<typeof MeshRefSchema>

export const MeshListSchema = v.array(MeshRefSchema)

export type MeshList = v.InferOutput<typeof MeshListSchema>

export const ListMeshesOutputSchema = v.pipe(
  v.object({
    meshes: v.intersect([
      MeshListSchema,
      v.pipe(v.any(), v.description('The list of existing service meshes.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListMeshes</code> request. When the results of a <code>ListMeshes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListMeshesOutput = v.InferOutput<typeof ListMeshesOutputSchema>

export const RouteRefSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The full Amazon Resource Name (ARN) for the route.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service mesh that the route resides in.')),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    routeName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the route.')),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
    virtualRouterName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The virtual router that the route is associated with.')),
    ]),
  }),
  v.description('An object that represents a route returned by a list operation.'),
)

export type RouteRef = v.InferOutput<typeof RouteRefSchema>

export const RouteListSchema = v.array(RouteRefSchema)

export type RouteList = v.InferOutput<typeof RouteListSchema>

export const ListRoutesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListRoutes</code> request. When the results of a <code>ListRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    ),
    routes: v.intersect([
      RouteListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of existing routes for the specified service mesh and virtual router.',
        ),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListRoutesOutput = v.InferOutput<typeof ListRoutesOutputSchema>

export const TagListSchema = v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListTagsForResource</code> request. When the results of a <code>ListTagsForResource</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    ),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags for the resource.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const VirtualGatewayRefSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The full Amazon Resource Name (ARN) for the resource.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service mesh that the resource resides in.')),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
    virtualGatewayName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the resource.')),
    ]),
  }),
  v.description('An object that represents a virtual gateway returned by a list operation.'),
)

export type VirtualGatewayRef = v.InferOutput<typeof VirtualGatewayRefSchema>

export const VirtualGatewayListSchema = v.array(VirtualGatewayRefSchema)

export type VirtualGatewayList = v.InferOutput<typeof VirtualGatewayListSchema>

export const ListVirtualGatewaysOutputSchema = v.object({
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>ListVirtualGateways</code> request. When the results of a <code>ListVirtualGateways</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  ),
  virtualGateways: v.intersect([
    VirtualGatewayListSchema,
    v.pipe(
      v.any(),
      v.description('The list of existing virtual gateways for the specified service mesh.'),
    ),
  ]),
})

export type ListVirtualGatewaysOutput = v.InferOutput<typeof ListVirtualGatewaysOutputSchema>

export const VirtualNodeRefSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The full Amazon Resource Name (ARN) for the virtual node.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service mesh that the virtual node resides in.'),
      ),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
    virtualNodeName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual node.')),
    ]),
  }),
  v.description('An object that represents a virtual node returned by a list operation.'),
)

export type VirtualNodeRef = v.InferOutput<typeof VirtualNodeRefSchema>

export const VirtualNodeListSchema = v.array(VirtualNodeRefSchema)

export type VirtualNodeList = v.InferOutput<typeof VirtualNodeListSchema>

export const ListVirtualNodesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListVirtualNodes</code> request. When the results of a <code>ListVirtualNodes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    ),
    virtualNodes: v.intersect([
      VirtualNodeListSchema,
      v.pipe(
        v.any(),
        v.description('The list of existing virtual nodes for the specified service mesh.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListVirtualNodesOutput = v.InferOutput<typeof ListVirtualNodesOutputSchema>

export const VirtualRouterRefSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The full Amazon Resource Name (ARN) for the virtual router.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service mesh that the virtual router resides in.'),
      ),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
    virtualRouterName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual router.')),
    ]),
  }),
  v.description('An object that represents a virtual router returned by a list operation.'),
)

export type VirtualRouterRef = v.InferOutput<typeof VirtualRouterRefSchema>

export const VirtualRouterListSchema = v.array(VirtualRouterRefSchema)

export type VirtualRouterList = v.InferOutput<typeof VirtualRouterListSchema>

export const ListVirtualRoutersOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListVirtualRouters</code> request. When the results of a <code>ListVirtualRouters</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    ),
    virtualRouters: v.intersect([
      VirtualRouterListSchema,
      v.pipe(
        v.any(),
        v.description('The list of existing virtual routers for the specified service mesh.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListVirtualRoutersOutput = v.InferOutput<typeof ListVirtualRoutersOutputSchema>

export const VirtualServiceRefSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The full Amazon Resource Name (ARN) for the virtual service.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The Unix epoch timestamp in seconds for when the resource was created.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Unix epoch timestamp in seconds for when the resource was last updated.',
        ),
      ),
    ]),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service mesh that the virtual service resides in.'),
      ),
    ]),
    meshOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    resourceOwner: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        ),
      ),
    ]),
    virtualServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual service.')),
    ]),
  }),
  v.description('An object that represents a virtual service returned by a list operation.'),
)

export type VirtualServiceRef = v.InferOutput<typeof VirtualServiceRefSchema>

export const VirtualServiceListSchema = v.array(VirtualServiceRefSchema)

export type VirtualServiceList = v.InferOutput<typeof VirtualServiceListSchema>

export const ListVirtualServicesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListVirtualServices</code> request. When the results of a <code>ListVirtualServices</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    ),
    virtualServices: v.intersect([
      VirtualServiceListSchema,
      v.pipe(
        v.any(),
        v.description('The list of existing virtual services for the specified service mesh.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListVirtualServicesOutput = v.InferOutput<typeof ListVirtualServicesOutputSchema>

export const TagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const UntagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const UpdateGatewayRouteOutputSchema = v.object({
  gatewayRoute: v.intersect([
    GatewayRouteDataSchema,
    v.pipe(v.any(), v.description('A full description of the gateway route that was updated.')),
  ]),
})

export type UpdateGatewayRouteOutput = v.InferOutput<typeof UpdateGatewayRouteOutputSchema>

export const UpdateMeshOutputSchema = v.pipe(
  v.object({ mesh: MeshDataSchema }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateMeshOutput = v.InferOutput<typeof UpdateMeshOutputSchema>

export const UpdateRouteOutputSchema = v.pipe(
  v.object({
    route: v.intersect([
      RouteDataSchema,
      v.pipe(v.any(), v.description('A full description of the route that was updated.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateRouteOutput = v.InferOutput<typeof UpdateRouteOutputSchema>

export const UpdateVirtualGatewayOutputSchema = v.object({
  virtualGateway: v.intersect([
    VirtualGatewayDataSchema,
    v.pipe(v.any(), v.description('A full description of the virtual gateway that was updated.')),
  ]),
})

export type UpdateVirtualGatewayOutput = v.InferOutput<typeof UpdateVirtualGatewayOutputSchema>

export const UpdateVirtualNodeOutputSchema = v.pipe(
  v.object({
    virtualNode: v.intersect([
      VirtualNodeDataSchema,
      v.pipe(v.any(), v.description('A full description of the virtual node that was updated.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateVirtualNodeOutput = v.InferOutput<typeof UpdateVirtualNodeOutputSchema>

export const UpdateVirtualRouterOutputSchema = v.pipe(
  v.object({
    virtualRouter: v.intersect([
      VirtualRouterDataSchema,
      v.pipe(v.any(), v.description('A full description of the virtual router that was updated.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateVirtualRouterOutput = v.InferOutput<typeof UpdateVirtualRouterOutputSchema>

export const UpdateVirtualServiceOutputSchema = v.pipe(
  v.object({
    virtualService: v.intersect([
      VirtualServiceDataSchema,
      v.pipe(v.any(), v.description('A full description of the virtual service that was updated.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateVirtualServiceOutput = v.InferOutput<typeof UpdateVirtualServiceOutputSchema>

export const CreateGatewayRouteInputSchema = v.object({
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ]),
  ),
  gatewayRouteName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name to use for the gateway route.')),
  ]),
  spec: v.intersect([
    GatewayRouteSpecSchema,
    v.pipe(v.any(), v.description('The gateway route specification to apply.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ]),
  ),
})

export type CreateGatewayRouteInput = v.InferOutput<typeof CreateGatewayRouteInputSchema>

export const CreateMeshInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    meshName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name to use for the service mesh.')),
    ]),
    spec: v.optional(
      v.intersect([
        MeshSpecSchema,
        v.pipe(v.any(), v.description('The service mesh specification to apply.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateMeshInput = v.InferOutput<typeof CreateMeshInputSchema>

export const CreateRouteInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    routeName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name to use for the route.')),
    ]),
    spec: v.intersect([
      RouteSpecSchema,
      v.pipe(v.any(), v.description('The route specification to apply.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateRouteInput = v.InferOutput<typeof CreateRouteInputSchema>

export const CreateVirtualGatewayInputSchema = v.object({
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ]),
  ),
  spec: v.intersect([
    VirtualGatewaySpecSchema,
    v.pipe(v.any(), v.description('The virtual gateway specification to apply.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ]),
  ),
  virtualGatewayName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name to use for the virtual gateway.')),
  ]),
})

export type CreateVirtualGatewayInput = v.InferOutput<typeof CreateVirtualGatewayInputSchema>

export const CreateVirtualNodeInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      VirtualNodeSpecSchema,
      v.pipe(v.any(), v.description('The virtual node specification to apply.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    ),
    virtualNodeName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name to use for the virtual node.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateVirtualNodeInput = v.InferOutput<typeof CreateVirtualNodeInputSchema>

export const CreateVirtualRouterInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      VirtualRouterSpecSchema,
      v.pipe(v.any(), v.description('The virtual router specification to apply.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    ),
    virtualRouterName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name to use for the virtual router.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateVirtualRouterInput = v.InferOutput<typeof CreateVirtualRouterInputSchema>

export const CreateVirtualServiceInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      VirtualServiceSpecSchema,
      v.pipe(v.any(), v.description('The virtual service specification to apply.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    ),
    virtualServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The name to use for the virtual service.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type CreateVirtualServiceInput = v.InferOutput<typeof CreateVirtualServiceInputSchema>

export const DeleteGatewayRouteInputSchema = v.partial(v.object({}))

export type DeleteGatewayRouteInput = v.InferOutput<typeof DeleteGatewayRouteInputSchema>

export const DeleteMeshInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteMeshInput = v.InferOutput<typeof DeleteMeshInputSchema>

export const DeleteRouteInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteRouteInput = v.InferOutput<typeof DeleteRouteInputSchema>

export const DeleteVirtualGatewayInputSchema = v.partial(v.object({}))

export type DeleteVirtualGatewayInput = v.InferOutput<typeof DeleteVirtualGatewayInputSchema>

export const DeleteVirtualNodeInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes a virtual node input.'),
)

export type DeleteVirtualNodeInput = v.InferOutput<typeof DeleteVirtualNodeInputSchema>

export const DeleteVirtualRouterInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteVirtualRouterInput = v.InferOutput<typeof DeleteVirtualRouterInputSchema>

export const DeleteVirtualServiceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DeleteVirtualServiceInput = v.InferOutput<typeof DeleteVirtualServiceInputSchema>

export const DescribeGatewayRouteInputSchema = v.partial(v.object({}))

export type DescribeGatewayRouteInput = v.InferOutput<typeof DescribeGatewayRouteInputSchema>

export const DescribeMeshInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeMeshInput = v.InferOutput<typeof DescribeMeshInputSchema>

export const DescribeRouteInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeRouteInput = v.InferOutput<typeof DescribeRouteInputSchema>

export const DescribeVirtualGatewayInputSchema = v.partial(v.object({}))

export type DescribeVirtualGatewayInput = v.InferOutput<typeof DescribeVirtualGatewayInputSchema>

export const DescribeVirtualNodeInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeVirtualNodeInput = v.InferOutput<typeof DescribeVirtualNodeInputSchema>

export const DescribeVirtualRouterInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeVirtualRouterInput = v.InferOutput<typeof DescribeVirtualRouterInputSchema>

export const DescribeVirtualServiceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type DescribeVirtualServiceInput = v.InferOutput<typeof DescribeVirtualServiceInputSchema>

export const ListGatewayRoutesLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListGatewayRoutesLimit = v.InferOutput<typeof ListGatewayRoutesLimitSchema>

export const ListGatewayRoutesInputSchema = v.partial(v.object({}))

export type ListGatewayRoutesInput = v.InferOutput<typeof ListGatewayRoutesInputSchema>

export const ListMeshesLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type ListMeshesLimit = v.InferOutput<typeof ListMeshesLimitSchema>

export const ListMeshesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListMeshesInput = v.InferOutput<typeof ListMeshesInputSchema>

export const ListRoutesLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type ListRoutesLimit = v.InferOutput<typeof ListRoutesLimitSchema>

export const ListRoutesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListRoutesInput = v.InferOutput<typeof ListRoutesInputSchema>

export const TagsLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type TagsLimit = v.InferOutput<typeof TagsLimitSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ListVirtualGatewaysLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListVirtualGatewaysLimit = v.InferOutput<typeof ListVirtualGatewaysLimitSchema>

export const ListVirtualGatewaysInputSchema = v.partial(v.object({}))

export type ListVirtualGatewaysInput = v.InferOutput<typeof ListVirtualGatewaysInputSchema>

export const ListVirtualNodesLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListVirtualNodesLimit = v.InferOutput<typeof ListVirtualNodesLimitSchema>

export const ListVirtualNodesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListVirtualNodesInput = v.InferOutput<typeof ListVirtualNodesInputSchema>

export const ListVirtualRoutersLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListVirtualRoutersLimit = v.InferOutput<typeof ListVirtualRoutersLimitSchema>

export const ListVirtualRoutersInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListVirtualRoutersInput = v.InferOutput<typeof ListVirtualRoutersInputSchema>

export const ListVirtualServicesLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListVirtualServicesLimit = v.InferOutput<typeof ListVirtualServicesLimitSchema>

export const ListVirtualServicesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type ListVirtualServicesInput = v.InferOutput<typeof ListVirtualServicesInputSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    tagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateGatewayRouteInputSchema = v.object({
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ]),
  ),
  spec: v.intersect([
    GatewayRouteSpecSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new gateway route specification to apply. This overwrites the existing data.',
      ),
    ),
  ]),
})

export type UpdateGatewayRouteInput = v.InferOutput<typeof UpdateGatewayRouteInputSchema>

export const UpdateMeshInputSchema = v.pipe(
  v.partial(
    v.object({
      clientToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
      spec: v.intersect([
        MeshSpecSchema,
        v.pipe(v.any(), v.description('The service mesh specification to apply.')),
      ]),
    }),
  ),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateMeshInput = v.InferOutput<typeof UpdateMeshInputSchema>

export const UpdateRouteInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      RouteSpecSchema,
      v.pipe(
        v.any(),
        v.description('The new route specification to apply. This overwrites the existing data.'),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateRouteInput = v.InferOutput<typeof UpdateRouteInputSchema>

export const UpdateVirtualGatewayInputSchema = v.object({
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ]),
  ),
  spec: v.intersect([
    VirtualGatewaySpecSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new virtual gateway specification to apply. This overwrites the existing data.',
      ),
    ),
  ]),
})

export type UpdateVirtualGatewayInput = v.InferOutput<typeof UpdateVirtualGatewayInputSchema>

export const UpdateVirtualNodeInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      VirtualNodeSpecSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new virtual node specification to apply. This overwrites the existing data.',
        ),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateVirtualNodeInput = v.InferOutput<typeof UpdateVirtualNodeInputSchema>

export const UpdateVirtualRouterInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      VirtualRouterSpecSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new virtual router specification to apply. This overwrites the existing data.',
        ),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateVirtualRouterInput = v.InferOutput<typeof UpdateVirtualRouterInputSchema>

export const UpdateVirtualServiceInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      VirtualServiceSpecSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new virtual service specification to apply. This overwrites the existing data.',
        ),
      ),
    ]),
  }),
  v.description('<zonbook></zonbook><xhtml></xhtml>'),
)

export type UpdateVirtualServiceInput = v.InferOutput<typeof UpdateVirtualServiceInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler =
  defineHandler({
    param: v.object({
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        meshOwner: v.pipe(v.string(), v.codePoints(12)),
        nextToken: v.string(),
      }),
    ),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ListGatewayRoutesOutputSchema,
  })

export const putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler =
  defineHandler({
    param: v.object({
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.object({
      clientToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ),
      gatewayRouteName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name to use for the gateway route.'),
      ),
      spec: v.pipe(
        v.partial(
          v.object({
            grpcRoute: v.intersect([
              GrpcGatewayRouteSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that represents the specification of a gRPC gateway route.',
                ),
              ),
            ]),
            http2Route: v.intersect([
              HttpGatewayRouteSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that represents the specification of an HTTP/2 gateway route.',
                ),
              ),
            ]),
            httpRoute: v.intersect([
              HttpGatewayRouteSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that represents the specification of an HTTP gateway route.',
                ),
              ),
            ]),
            priority: v.intersect([
              GatewayRoutePrioritySchema,
              v.pipe(v.any(), v.description('The ordering of the gateway routes spec.')),
            ]),
          }),
        ),
        v.description(
          'An object that represents a gateway route specification. Specify one gateway route type.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
          v.description(
            'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ),
    }),
    response: CreateGatewayRouteOutputSchema,
  })

export const getV20190125MeshesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListMeshesOutputSchema,
})

export const putV20190125MeshesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    meshName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name to use for the service mesh.'),
    ),
    spec: v.optional(
      v.pipe(
        v.partial(
          v.object({
            egressFilter: v.intersect([
              EgressFilterSchema,
              v.pipe(v.any(), v.description('The egress filter rules for the service mesh.')),
            ]),
            serviceDiscovery: MeshServiceDiscoverySchema,
          }),
        ),
        v.description('An object that represents the specification of a service mesh.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
        v.description(
          'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ),
  }),
  response: CreateMeshOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      meshOwner: v.pipe(v.string(), v.codePoints(12)),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRoutesOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    routeName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name to use for the route.'),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          grpcRoute: v.intersect([
            GrpcRouteSchema,
            v.pipe(
              v.any(),
              v.description('An object that represents the specification of a gRPC route.'),
            ),
          ]),
          http2Route: v.intersect([
            HttpRouteSchema,
            v.pipe(
              v.any(),
              v.description('An object that represents the specification of an HTTP/2 route.'),
            ),
          ]),
          httpRoute: v.intersect([
            HttpRouteSchema,
            v.pipe(
              v.any(),
              v.description('An object that represents the specification of an HTTP route.'),
            ),
          ]),
          priority: v.intersect([
            RoutePrioritySchema,
            v.pipe(
              v.any(),
              v.description(
                'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
              ),
            ),
          ]),
          tcpRoute: v.intersect([
            TcpRouteSchema,
            v.pipe(
              v.any(),
              v.description('An object that represents the specification of a TCP route.'),
            ),
          ]),
        }),
      ),
      v.description('An object that represents a route specification. Specify one route type.'),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
        v.description(
          'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ),
  }),
  response: CreateRouteOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualGatewaysHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      meshOwner: v.pipe(v.string(), v.codePoints(12)),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListVirtualGatewaysOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualGatewaysHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          backendDefaults: v.intersect([
            VirtualGatewayBackendDefaultsSchema,
            v.pipe(
              v.any(),
              v.description('A reference to an object that represents the defaults for backends.'),
            ),
          ]),
          listeners: v.intersect([
            VirtualGatewayListenersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
              ),
            ),
          ]),
          logging: VirtualGatewayLoggingSchema,
        }),
      ),
      v.description('An object that represents the specification of a service mesh resource.'),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
        v.description(
          'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ),
    virtualGatewayName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name to use for the virtual gateway.'),
    ),
  }),
  response: CreateVirtualGatewayOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualNodesHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      meshOwner: v.pipe(v.string(), v.codePoints(12)),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListVirtualNodesOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualNodesHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          backendDefaults: v.intersect([
            BackendDefaultsSchema,
            v.pipe(
              v.any(),
              v.description('A reference to an object that represents the defaults for backends.'),
            ),
          ]),
          backends: v.intersect([
            BackendsSchema,
            v.pipe(
              v.any(),
              v.description(
                'The backends that the virtual node is expected to send outbound traffic to.',
              ),
            ),
          ]),
          listeners: v.intersect([
            ListenersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
              ),
            ),
          ]),
          logging: v.intersect([
            LoggingSchema,
            v.pipe(
              v.any(),
              v.description(
                'The inbound and outbound access logging information for the virtual node.',
              ),
            ),
          ]),
          serviceDiscovery: v.intersect([
            ServiceDiscoverySchema,
            v.pipe(
              v.any(),
              v.description(
                'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object that represents the specification of a virtual node.'),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
        v.description(
          'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ),
    virtualNodeName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name to use for the virtual node.'),
    ),
  }),
  response: CreateVirtualNodeOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRoutersHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      meshOwner: v.pipe(v.string(), v.codePoints(12)),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListVirtualRoutersOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualRoutersHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          listeners: v.intersect([
            VirtualRouterListenersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object that represents the specification of a virtual router.'),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
        v.description(
          'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ),
    virtualRouterName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name to use for the virtual router.'),
    ),
  }),
  response: CreateVirtualRouterOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualServicesHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      meshOwner: v.pipe(v.string(), v.codePoints(12)),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListVirtualServicesOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualServicesHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          provider: v.intersect([
            VirtualServiceProviderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object that represents the specification of a virtual service.'),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
        v.description(
          'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ),
    virtualServiceName: v.pipe(
      v.string(),
      v.description('The name to use for the virtual service.'),
    ),
  }),
  response: CreateVirtualServiceOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler =
  defineHandler({
    param: v.object({
      gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DescribeGatewayRouteOutputSchema,
  })

export const putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler =
  defineHandler({
    param: v.object({
      gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.object({
      clientToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ),
      spec: v.pipe(
        v.partial(
          v.object({
            grpcRoute: v.intersect([
              GrpcGatewayRouteSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that represents the specification of a gRPC gateway route.',
                ),
              ),
            ]),
            http2Route: v.intersect([
              HttpGatewayRouteSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that represents the specification of an HTTP/2 gateway route.',
                ),
              ),
            ]),
            httpRoute: v.intersect([
              HttpGatewayRouteSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that represents the specification of an HTTP gateway route.',
                ),
              ),
            ]),
            priority: v.intersect([
              GatewayRoutePrioritySchema,
              v.pipe(v.any(), v.description('The ordering of the gateway routes spec.')),
            ]),
          }),
        ),
        v.description(
          'An object that represents a gateway route specification. Specify one gateway route type.',
        ),
      ),
    }),
    response: UpdateGatewayRouteOutputSchema,
  })

export const deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler =
  defineHandler({
    param: v.object({
      gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeleteGatewayRouteOutputSchema,
  })

export const getV20190125MeshesMeshNameHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeMeshOutputSchema,
})

export const putV20190125MeshesMeshNameHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
      spec: v.pipe(
        v.partial(
          v.object({
            egressFilter: v.intersect([
              EgressFilterSchema,
              v.pipe(v.any(), v.description('The egress filter rules for the service mesh.')),
            ]),
            serviceDiscovery: MeshServiceDiscoverySchema,
          }),
        ),
        v.description('An object that represents the specification of a service mesh.'),
      ),
    }),
  ),
  response: UpdateMeshOutputSchema,
})

export const deleteV20190125MeshesMeshNameHandler = defineHandler({
  param: v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteMeshOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler =
  defineHandler({
    param: v.object({
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DescribeRouteOutputSchema,
  })

export const putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler =
  defineHandler({
    param: v.object({
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.object({
      clientToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
        ),
      ),
      spec: v.pipe(
        v.partial(
          v.object({
            grpcRoute: v.intersect([
              GrpcRouteSchema,
              v.pipe(
                v.any(),
                v.description('An object that represents the specification of a gRPC route.'),
              ),
            ]),
            http2Route: v.intersect([
              HttpRouteSchema,
              v.pipe(
                v.any(),
                v.description('An object that represents the specification of an HTTP/2 route.'),
              ),
            ]),
            httpRoute: v.intersect([
              HttpRouteSchema,
              v.pipe(
                v.any(),
                v.description('An object that represents the specification of an HTTP route.'),
              ),
            ]),
            priority: v.intersect([
              RoutePrioritySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                ),
              ),
            ]),
            tcpRoute: v.intersect([
              TcpRouteSchema,
              v.pipe(
                v.any(),
                v.description('An object that represents the specification of a TCP route.'),
              ),
            ]),
          }),
        ),
        v.description('An object that represents a route specification. Specify one route type.'),
      ),
    }),
    response: UpdateRouteOutputSchema,
  })

export const deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler =
  defineHandler({
    param: v.object({
      meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeleteRouteOutputSchema,
  })

export const getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeVirtualGatewayOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          backendDefaults: v.intersect([
            VirtualGatewayBackendDefaultsSchema,
            v.pipe(
              v.any(),
              v.description('A reference to an object that represents the defaults for backends.'),
            ),
          ]),
          listeners: v.intersect([
            VirtualGatewayListenersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
              ),
            ),
          ]),
          logging: VirtualGatewayLoggingSchema,
        }),
      ),
      v.description('An object that represents the specification of a service mesh resource.'),
    ),
  }),
  response: UpdateVirtualGatewayOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteVirtualGatewayOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeVirtualNodeOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          backendDefaults: v.intersect([
            BackendDefaultsSchema,
            v.pipe(
              v.any(),
              v.description('A reference to an object that represents the defaults for backends.'),
            ),
          ]),
          backends: v.intersect([
            BackendsSchema,
            v.pipe(
              v.any(),
              v.description(
                'The backends that the virtual node is expected to send outbound traffic to.',
              ),
            ),
          ]),
          listeners: v.intersect([
            ListenersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
              ),
            ),
          ]),
          logging: v.intersect([
            LoggingSchema,
            v.pipe(
              v.any(),
              v.description(
                'The inbound and outbound access logging information for the virtual node.',
              ),
            ),
          ]),
          serviceDiscovery: v.intersect([
            ServiceDiscoverySchema,
            v.pipe(
              v.any(),
              v.description(
                'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object that represents the specification of a virtual node.'),
    ),
  }),
  response: UpdateVirtualNodeOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteVirtualNodeOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeVirtualRouterOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          listeners: v.intersect([
            VirtualRouterListenersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object that represents the specification of a virtual router.'),
    ),
  }),
  response: UpdateVirtualRouterOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteVirtualRouterOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualServiceName: v.string(),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeVirtualServiceOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualServiceName: v.string(),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
      ),
    ),
    spec: v.pipe(
      v.partial(
        v.object({
          provider: v.intersect([
            VirtualServiceProviderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object that represents the specification of a virtual service.'),
    ),
  }),
  response: UpdateVirtualServiceOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler = defineHandler({
  param: v.object({
    meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    virtualServiceName: v.string(),
  }),
  query: v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteVirtualServiceOutputSchema,
})

export const getV20190125TagsResourceArnHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    ),
    nextToken: v.optional(v.string()),
    resourceArn: v.string(),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceOutputSchema,
})

export const putV20190125TagResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
      v.description(
        'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      ),
    ),
  }),
  response: TagResourceOutputSchema,
})

export const putV20190125UntagResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tagKeys: v.pipe(
      v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
      v.description('The keys of the tags to be removed.'),
    ),
  }),
  response: UntagResourceOutputSchema,
})
