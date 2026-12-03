import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ResourceNameSchema = Type.String({ ref: 'ResourceName', minLength: 1, maxLength: 255 })

export type ResourceName = Static<typeof ResourceNameSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', minLength: 12, maxLength: 12 })

export type AccountId = Static<typeof AccountIdSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ResourceMetadataSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) for the resource.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    uid: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the resource.' }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
  },
  { ref: 'ResourceMetadata', description: 'An object that represents metadata for a resource.' },
)

export type ResourceMetadata = Static<typeof ResourceMetadataSchema>

export const DefaultGatewayRouteRewriteSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'DefaultGatewayRouteRewrite' },
)

export type DefaultGatewayRouteRewrite = Static<typeof DefaultGatewayRouteRewriteSchema>

export const GatewayRouteHostnameRewriteSchema = Type.Object(
  {
    defaultTargetHostname: Type.Optional(
      Type.Intersect([
        DefaultGatewayRouteRewriteSchema,
        Type.Any({ description: 'The default target host name to write to.' }),
      ]),
    ),
  },
  {
    ref: 'GatewayRouteHostnameRewrite',
    description: 'An object representing the gateway route host name to rewrite.',
  },
)

export type GatewayRouteHostnameRewrite = Static<typeof GatewayRouteHostnameRewriteSchema>

export const GrpcGatewayRouteRewriteSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.Intersect([
        GatewayRouteHostnameRewriteSchema,
        Type.Any({ description: 'The host name of the gateway route to rewrite.' }),
      ]),
    ),
  },
  {
    ref: 'GrpcGatewayRouteRewrite',
    description: 'An object that represents the gateway route to rewrite.',
  },
)

export type GrpcGatewayRouteRewrite = Static<typeof GrpcGatewayRouteRewriteSchema>

export const ListenerPortSchema = Type.Integer({ ref: 'ListenerPort', minimum: 1, maximum: 65535 })

export type ListenerPort = Static<typeof ListenerPortSchema>

export const GatewayRouteVirtualServiceSchema = Type.Object(
  {
    virtualServiceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the virtual service that traffic is routed to.' }),
    ]),
  },
  {
    ref: 'GatewayRouteVirtualService',
    description: 'An object that represents the virtual service that traffic is routed to.',
  },
)

export type GatewayRouteVirtualService = Static<typeof GatewayRouteVirtualServiceSchema>

export const GatewayRouteTargetSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Intersect([
        ListenerPortSchema,
        Type.Any({ description: 'The port number of the gateway route target.' }),
      ]),
    ),
    virtualService: Type.Intersect([
      GatewayRouteVirtualServiceSchema,
      Type.Any({
        description: 'An object that represents a virtual service gateway route target.',
      }),
    ]),
  },
  { ref: 'GatewayRouteTarget', description: 'An object that represents a gateway route target.' },
)

export type GatewayRouteTarget = Static<typeof GatewayRouteTargetSchema>

export const GrpcGatewayRouteActionSchema = Type.Object(
  {
    rewrite: Type.Optional(
      Type.Intersect([
        GrpcGatewayRouteRewriteSchema,
        Type.Any({ description: 'The gateway route action to rewrite.' }),
      ]),
    ),
    target: Type.Intersect([
      GatewayRouteTargetSchema,
      Type.Any({
        description:
          'An object that represents the target that traffic is routed to when a request matches the gateway route.',
      }),
    ]),
  },
  {
    ref: 'GrpcGatewayRouteAction',
    description: 'An object that represents the action to take if a match is determined.',
  },
)

export type GrpcGatewayRouteAction = Static<typeof GrpcGatewayRouteActionSchema>

export const ExactHostNameSchema = Type.String({
  ref: 'ExactHostName',
  minLength: 1,
  maxLength: 253,
})

export type ExactHostName = Static<typeof ExactHostNameSchema>

export const SuffixHostnameSchema = Type.String({
  ref: 'SuffixHostname',
  minLength: 1,
  maxLength: 253,
})

export type SuffixHostname = Static<typeof SuffixHostnameSchema>

export const GatewayRouteHostnameMatchSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Intersect([
        ExactHostNameSchema,
        Type.Any({ description: 'The exact host name to match on.' }),
      ]),
    ),
    suffix: Type.Optional(
      Type.Intersect([
        SuffixHostnameSchema,
        Type.Any({ description: 'The specified ending characters of the host name to match on.' }),
      ]),
    ),
  },
  {
    ref: 'GatewayRouteHostnameMatch',
    description: 'An object representing the gateway route host name to match.',
  },
)

export type GatewayRouteHostnameMatch = Static<typeof GatewayRouteHostnameMatchSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const HeaderMatchSchema = Type.String({ ref: 'HeaderMatch', minLength: 1, maxLength: 255 })

export type HeaderMatch = Static<typeof HeaderMatchSchema>

export const MatchRangeSchema = Type.Object(
  {
    end: Type.Intersect([LongSchema, Type.Any({ description: 'The end of the range.' })]),
    start: Type.Intersect([LongSchema, Type.Any({ description: 'The start of the range.' })]),
  },
  {
    ref: 'MatchRange',
    description:
      'An object that represents the range of values to match on. The first character of the range is included in the range, though the last character is not. For example, if the range specified were 1-100, only values 1-99 would be matched.',
  },
)

export type MatchRange = Static<typeof MatchRangeSchema>

export const GrpcMetadataMatchMethodSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({ description: 'The exact method header to be matched on.' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The specified beginning characters of the method header to be matched on.',
        }),
      ]),
    ),
    range: Type.Optional(MatchRangeSchema),
    regex: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({ description: 'The regex used to match the method header.' }),
      ]),
    ),
    suffix: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The specified ending characters of the method header to match on.',
        }),
      ]),
    ),
  },
  {
    ref: 'GrpcMetadataMatchMethod',
    description: 'An object representing the method header to be matched.',
  },
)

export type GrpcMetadataMatchMethod = Static<typeof GrpcMetadataMatchMethodSchema>

export const HeaderNameSchema = Type.String({ ref: 'HeaderName', minLength: 1, maxLength: 50 })

export type HeaderName = Static<typeof HeaderNameSchema>

export const GrpcGatewayRouteMetadataSchema = Type.Object(
  {
    invert: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
        }),
      ]),
    ),
    match: Type.Optional(
      Type.Intersect([
        GrpcMetadataMatchMethodSchema,
        Type.Any({ description: 'The criteria for determining a metadata match.' }),
      ]),
    ),
    name: Type.Intersect([
      HeaderNameSchema,
      Type.Any({ description: 'A name for the gateway route metadata.' }),
    ]),
  },
  {
    ref: 'GrpcGatewayRouteMetadata',
    description: 'An object representing the metadata of the gateway route.',
  },
)

export type GrpcGatewayRouteMetadata = Static<typeof GrpcGatewayRouteMetadataSchema>

export const GrpcGatewayRouteMetadataListSchema = Type.Array(GrpcGatewayRouteMetadataSchema, {
  ref: 'GrpcGatewayRouteMetadataList',
  minItems: 1,
  maxItems: 10,
})

export type GrpcGatewayRouteMetadataList = Static<typeof GrpcGatewayRouteMetadataListSchema>

export const ServiceNameSchema = Type.String({ ref: 'ServiceName' })

export type ServiceName = Static<typeof ServiceNameSchema>

export const GrpcGatewayRouteMatchSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.Intersect([
        GatewayRouteHostnameMatchSchema,
        Type.Any({ description: 'The gateway route host name to be matched on.' }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        GrpcGatewayRouteMetadataListSchema,
        Type.Any({ description: 'The gateway route metadata to be matched on.' }),
      ]),
    ),
    port: Type.Optional(
      Type.Intersect([
        ListenerPortSchema,
        Type.Any({ description: 'The port number to match from the request.' }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({
          description: 'The fully qualified domain name for the service to match from the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GrpcGatewayRouteMatch',
    description: 'An object that represents the criteria for determining a request match.',
  },
)

export type GrpcGatewayRouteMatch = Static<typeof GrpcGatewayRouteMatchSchema>

export const GrpcGatewayRouteSchema = Type.Object(
  {
    action: Type.Intersect([
      GrpcGatewayRouteActionSchema,
      Type.Any({
        description: 'An object that represents the action to take if a match is determined.',
      }),
    ]),
    match: Type.Intersect([
      GrpcGatewayRouteMatchSchema,
      Type.Any({
        description: 'An object that represents the criteria for determining a request match.',
      }),
    ]),
  },
  { ref: 'GrpcGatewayRoute', description: 'An object that represents a gRPC gateway route.' },
)

export type GrpcGatewayRoute = Static<typeof GrpcGatewayRouteSchema>

export const HttpPathExactSchema = Type.String({
  ref: 'HttpPathExact',
  minLength: 1,
  maxLength: 255,
})

export type HttpPathExact = Static<typeof HttpPathExactSchema>

export const HttpGatewayRoutePathRewriteSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Intersect([
        HttpPathExactSchema,
        Type.Any({ description: 'The exact path to rewrite.' }),
      ]),
    ),
  },
  {
    ref: 'HttpGatewayRoutePathRewrite',
    description: 'An object that represents the path to rewrite.',
  },
)

export type HttpGatewayRoutePathRewrite = Static<typeof HttpGatewayRoutePathRewriteSchema>

export const HttpGatewayRoutePrefixSchema = Type.String({
  ref: 'HttpGatewayRoutePrefix',
  minLength: 1,
  maxLength: 255,
})

export type HttpGatewayRoutePrefix = Static<typeof HttpGatewayRoutePrefixSchema>

export const HttpGatewayRoutePrefixRewriteSchema = Type.Object(
  {
    defaultPrefix: Type.Optional(
      Type.Intersect([
        DefaultGatewayRouteRewriteSchema,
        Type.Any({
          description:
            'The default prefix used to replace the incoming route prefix when rewritten.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        HttpGatewayRoutePrefixSchema,
        Type.Any({
          description: 'The value used to replace the incoming route prefix when rewritten.',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpGatewayRoutePrefixRewrite',
    description: 'An object representing the beginning characters of the route to rewrite.',
  },
)

export type HttpGatewayRoutePrefixRewrite = Static<typeof HttpGatewayRoutePrefixRewriteSchema>

export const HttpGatewayRouteRewriteSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.Intersect([
        GatewayRouteHostnameRewriteSchema,
        Type.Any({ description: 'The host name to rewrite.' }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([
        HttpGatewayRoutePathRewriteSchema,
        Type.Any({ description: 'The path to rewrite.' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        HttpGatewayRoutePrefixRewriteSchema,
        Type.Any({ description: 'The specified beginning characters to rewrite.' }),
      ]),
    ),
  },
  {
    ref: 'HttpGatewayRouteRewrite',
    description: 'An object representing the gateway route to rewrite.',
  },
)

export type HttpGatewayRouteRewrite = Static<typeof HttpGatewayRouteRewriteSchema>

export const HttpGatewayRouteActionSchema = Type.Object(
  {
    rewrite: Type.Optional(
      Type.Intersect([
        HttpGatewayRouteRewriteSchema,
        Type.Any({ description: 'The gateway route action to rewrite.' }),
      ]),
    ),
    target: Type.Intersect([
      GatewayRouteTargetSchema,
      Type.Any({
        description:
          'An object that represents the target that traffic is routed to when a request matches the gateway route.',
      }),
    ]),
  },
  {
    ref: 'HttpGatewayRouteAction',
    description: 'An object that represents the action to take if a match is determined.',
  },
)

export type HttpGatewayRouteAction = Static<typeof HttpGatewayRouteActionSchema>

export const HeaderMatchMethodSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must match the specified value exactly.',
        }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must begin with the specified characters.',
        }),
      ]),
    ),
    range: Type.Optional(
      Type.Intersect([
        MatchRangeSchema,
        Type.Any({ description: 'An object that represents the range of values to match on.' }),
      ]),
    ),
    regex: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must include the specified characters.',
        }),
      ]),
    ),
    suffix: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must end with the specified characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'HeaderMatchMethod',
    description:
      'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
  },
)

export type HeaderMatchMethod = Static<typeof HeaderMatchMethodSchema>

export const HttpGatewayRouteHeaderSchema = Type.Object(
  {
    invert: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
        }),
      ]),
    ),
    match: Type.Optional(
      Type.Intersect([
        HeaderMatchMethodSchema,
        Type.Any({
          description:
            'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
        }),
      ]),
    ),
    name: Type.Intersect([
      HeaderNameSchema,
      Type.Any({
        description: 'A name for the HTTP header in the gateway route that will be matched on.',
      }),
    ]),
  },
  {
    ref: 'HttpGatewayRouteHeader',
    description: 'An object that represents the HTTP header in the gateway route.',
  },
)

export type HttpGatewayRouteHeader = Static<typeof HttpGatewayRouteHeaderSchema>

export const HttpGatewayRouteHeadersSchema = Type.Array(HttpGatewayRouteHeaderSchema, {
  ref: 'HttpGatewayRouteHeaders',
  minItems: 1,
  maxItems: 10,
})

export type HttpGatewayRouteHeaders = Static<typeof HttpGatewayRouteHeadersSchema>

export const HttpMethodSchema = Type.Union(
  [
    Type.Literal('GET'),
    Type.Literal('HEAD'),
    Type.Literal('POST'),
    Type.Literal('PUT'),
    Type.Literal('DELETE'),
    Type.Literal('CONNECT'),
    Type.Literal('OPTIONS'),
    Type.Literal('TRACE'),
    Type.Literal('PATCH'),
  ],
  { ref: 'HttpMethod' },
)

export type HttpMethod = Static<typeof HttpMethodSchema>

export const HttpPathRegexSchema = Type.String({
  ref: 'HttpPathRegex',
  minLength: 1,
  maxLength: 255,
})

export type HttpPathRegex = Static<typeof HttpPathRegexSchema>

export const HttpPathMatchSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Intersect([
        HttpPathExactSchema,
        Type.Any({ description: 'The exact path to match on.' }),
      ]),
    ),
    regex: Type.Optional(
      Type.Intersect([
        HttpPathRegexSchema,
        Type.Any({ description: 'The regex used to match the path.' }),
      ]),
    ),
  },
  { ref: 'HttpPathMatch', description: 'An object representing the path to match in the request.' },
)

export type HttpPathMatch = Static<typeof HttpPathMatchSchema>

export const QueryParameterMatchSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The exact query parameter to match on.' }),
      ]),
    ),
  },
  {
    ref: 'QueryParameterMatch',
    description: 'An object representing the query parameter to match.',
  },
)

export type QueryParameterMatch = Static<typeof QueryParameterMatchSchema>

export const QueryParameterNameSchema = Type.String({ ref: 'QueryParameterName' })

export type QueryParameterName = Static<typeof QueryParameterNameSchema>

export const HttpQueryParameterSchema = Type.Object(
  {
    match: Type.Optional(
      Type.Intersect([
        QueryParameterMatchSchema,
        Type.Any({ description: 'The query parameter to match on.' }),
      ]),
    ),
    name: Type.Intersect([
      QueryParameterNameSchema,
      Type.Any({ description: 'A name for the query parameter that will be matched on.' }),
    ]),
  },
  {
    ref: 'HttpQueryParameter',
    description: 'An object that represents the query parameter in the request.',
  },
)

export type HttpQueryParameter = Static<typeof HttpQueryParameterSchema>

export const HttpQueryParametersSchema = Type.Array(HttpQueryParameterSchema, {
  ref: 'HttpQueryParameters',
  minItems: 1,
  maxItems: 10,
})

export type HttpQueryParameters = Static<typeof HttpQueryParametersSchema>

export const HttpGatewayRouteMatchSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Intersect([
        HttpGatewayRouteHeadersSchema,
        Type.Any({ description: 'The client request headers to match on.' }),
      ]),
    ),
    hostname: Type.Optional(
      Type.Intersect([
        GatewayRouteHostnameMatchSchema,
        Type.Any({ description: 'The host name to match on.' }),
      ]),
    ),
    method: Type.Optional(
      Type.Intersect([HttpMethodSchema, Type.Any({ description: 'The method to match on.' })]),
    ),
    path: Type.Optional(
      Type.Intersect([HttpPathMatchSchema, Type.Any({ description: 'The path to match on.' })]),
    ),
    port: Type.Optional(
      Type.Intersect([
        ListenerPortSchema,
        Type.Any({ description: 'The port number to match on.' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
        }),
      ]),
    ),
    queryParameters: Type.Optional(
      Type.Intersect([
        HttpQueryParametersSchema,
        Type.Any({ description: 'The query parameter to match on.' }),
      ]),
    ),
  },
  {
    ref: 'HttpGatewayRouteMatch',
    description: 'An object that represents the criteria for determining a request match.',
  },
)

export type HttpGatewayRouteMatch = Static<typeof HttpGatewayRouteMatchSchema>

export const HttpGatewayRouteSchema = Type.Object(
  {
    action: Type.Intersect([
      HttpGatewayRouteActionSchema,
      Type.Any({
        description: 'An object that represents the action to take if a match is determined.',
      }),
    ]),
    match: Type.Intersect([
      HttpGatewayRouteMatchSchema,
      Type.Any({
        description: 'An object that represents the criteria for determining a request match.',
      }),
    ]),
  },
  { ref: 'HttpGatewayRoute', description: 'An object that represents an HTTP gateway route.' },
)

export type HttpGatewayRoute = Static<typeof HttpGatewayRouteSchema>

export const GatewayRoutePrioritySchema = Type.Integer({
  ref: 'GatewayRoutePriority',
  minimum: 0,
  maximum: 1000,
})

export type GatewayRoutePriority = Static<typeof GatewayRoutePrioritySchema>

export const GatewayRouteSpecSchema = Type.Object(
  {
    grpcRoute: Type.Optional(
      Type.Intersect([
        GrpcGatewayRouteSchema,
        Type.Any({
          description: 'An object that represents the specification of a gRPC gateway route.',
        }),
      ]),
    ),
    http2Route: Type.Optional(
      Type.Intersect([
        HttpGatewayRouteSchema,
        Type.Any({
          description: 'An object that represents the specification of an HTTP/2 gateway route.',
        }),
      ]),
    ),
    httpRoute: Type.Optional(
      Type.Intersect([
        HttpGatewayRouteSchema,
        Type.Any({
          description: 'An object that represents the specification of an HTTP gateway route.',
        }),
      ]),
    ),
    priority: Type.Optional(
      Type.Intersect([
        GatewayRoutePrioritySchema,
        Type.Any({ description: 'The ordering of the gateway routes spec.' }),
      ]),
    ),
  },
  {
    ref: 'GatewayRouteSpec',
    description:
      'An object that represents a gateway route specification. Specify one gateway route type.',
  },
)

export type GatewayRouteSpec = Static<typeof GatewayRouteSpecSchema>

export const GatewayRouteStatusCodeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
  { ref: 'GatewayRouteStatusCode' },
)

export type GatewayRouteStatusCode = Static<typeof GatewayRouteStatusCodeSchema>

export const GatewayRouteStatusSchema = Type.Object(
  {
    status: Type.Intersect([
      GatewayRouteStatusCodeSchema,
      Type.Any({ description: 'The current status for the gateway route.' }),
    ]),
  },
  {
    ref: 'GatewayRouteStatus',
    description: 'An object that represents the current status of a gateway route.',
  },
)

export type GatewayRouteStatus = Static<typeof GatewayRouteStatusSchema>

export const GatewayRouteDataSchema = Type.Object(
  {
    gatewayRouteName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the gateway route.' }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the resource resides in. ' }),
    ]),
    metadata: ResourceMetadataSchema,
    spec: Type.Intersect([
      GatewayRouteSpecSchema,
      Type.Any({ description: 'The specifications of the gateway route.' }),
    ]),
    status: Type.Intersect([
      GatewayRouteStatusSchema,
      Type.Any({ description: 'The status of the gateway route.' }),
    ]),
    virtualGatewayName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The virtual gateway that the gateway route is associated with.' }),
    ]),
  },
  {
    ref: 'GatewayRouteData',
    description: 'An object that represents a gateway route returned by a describe operation.',
  },
)

export type GatewayRouteData = Static<typeof GatewayRouteDataSchema>

export const CreateGatewayRouteOutputSchema = Type.Object(
  {
    gatewayRoute: Type.Intersect([
      GatewayRouteDataSchema,
      Type.Any({
        description: 'The full description of your gateway route following the create call.',
      }),
    ]),
  },
  { ref: 'CreateGatewayRouteOutput' },
)

export type CreateGatewayRouteOutput = Static<typeof CreateGatewayRouteOutputSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagRefSchema = Type.Object(
  {
    key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
      }),
    ]),
    value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
      }),
    ]),
  },
  {
    ref: 'TagRef',
    description:
      'Optional metadata that you apply to a resource to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export type TagRef = Static<typeof TagRefSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const EgressFilterTypeSchema = Type.Union(
  [Type.Literal('ALLOW_ALL'), Type.Literal('DROP_ALL')],
  { ref: 'EgressFilterType' },
)

export type EgressFilterType = Static<typeof EgressFilterTypeSchema>

export const EgressFilterSchema = Type.Object(
  {
    type: Type.Intersect([
      EgressFilterTypeSchema,
      Type.Any({
        description:
          'The egress filter type. By default, the type is <code>DROP_ALL</code>, which allows egress only from virtual nodes to other defined resources in the service mesh (and any traffic to <code>*.amazonaws.com</code> for Amazon Web Services API calls). You can set the egress filter type to <code>ALLOW_ALL</code> to allow egress to any endpoint inside or outside of the service mesh.',
      }),
    ]),
  },
  {
    ref: 'EgressFilter',
    description: 'An object that represents the egress filter rules for a service mesh.',
  },
)

export type EgressFilter = Static<typeof EgressFilterSchema>

export const IpPreferenceSchema = Type.Union(
  [
    Type.Literal('IPv6_PREFERRED'),
    Type.Literal('IPv4_PREFERRED'),
    Type.Literal('IPv4_ONLY'),
    Type.Literal('IPv6_ONLY'),
  ],
  { ref: 'IpPreference' },
)

export type IpPreference = Static<typeof IpPreferenceSchema>

export const MeshServiceDiscoverySchema = Type.Object(
  {
    ipPreference: Type.Optional(
      Type.Intersect([
        IpPreferenceSchema,
        Type.Any({ description: 'The IP version to use to control traffic within the mesh.' }),
      ]),
    ),
  },
  {
    ref: 'MeshServiceDiscovery',
    description: 'An object that represents the service discovery information for a service mesh.',
  },
)

export type MeshServiceDiscovery = Static<typeof MeshServiceDiscoverySchema>

export const MeshSpecSchema = Type.Object(
  {
    egressFilter: Type.Optional(
      Type.Intersect([
        EgressFilterSchema,
        Type.Any({ description: 'The egress filter rules for the service mesh.' }),
      ]),
    ),
    serviceDiscovery: Type.Optional(MeshServiceDiscoverySchema),
  },
  {
    ref: 'MeshSpec',
    description: 'An object that represents the specification of a service mesh.',
  },
)

export type MeshSpec = Static<typeof MeshSpecSchema>

export const MeshStatusCodeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
  { ref: 'MeshStatusCode' },
)

export type MeshStatusCode = Static<typeof MeshStatusCodeSchema>

export const MeshStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([MeshStatusCodeSchema, Type.Any({ description: 'The current mesh status.' })]),
    ),
  },
  { ref: 'MeshStatus', description: 'An object that represents the status of a service mesh.' },
)

export type MeshStatus = Static<typeof MeshStatusSchema>

export const MeshDataSchema = Type.Object(
  {
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh.' }),
    ]),
    metadata: Type.Intersect([
      ResourceMetadataSchema,
      Type.Any({ description: 'The associated metadata for the service mesh.' }),
    ]),
    spec: Type.Intersect([
      MeshSpecSchema,
      Type.Any({ description: 'The associated specification for the service mesh.' }),
    ]),
    status: Type.Intersect([
      MeshStatusSchema,
      Type.Any({ description: 'The status of the service mesh.' }),
    ]),
  },
  {
    ref: 'MeshData',
    description: 'An object that represents a service mesh returned by a describe operation.',
  },
)

export type MeshData = Static<typeof MeshDataSchema>

export const CreateMeshOutputSchema = Type.Object(
  {
    mesh: Type.Intersect([
      MeshDataSchema,
      Type.Any({
        description: 'The full description of your service mesh following the create call.',
      }),
    ]),
  },
  { ref: 'CreateMeshOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateMeshOutput = Static<typeof CreateMeshOutputSchema>

export const PercentIntSchema = Type.Integer({ ref: 'PercentInt', minimum: 0, maximum: 100 })

export type PercentInt = Static<typeof PercentIntSchema>

export const WeightedTargetSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Intersect([
        ListenerPortSchema,
        Type.Any({ description: 'The targeted port of the weighted object.' }),
      ]),
    ),
    virtualNode: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The virtual node to associate with the weighted target.' }),
    ]),
    weight: Type.Intersect([
      PercentIntSchema,
      Type.Any({ description: 'The relative weight of the weighted target.' }),
    ]),
  },
  {
    ref: 'WeightedTarget',
    description:
      'An object that represents a target and its relative weight. Traffic is distributed across targets according to their relative weight. For example, a weighted target with a relative weight of 50 receives five times as much traffic as one with a relative weight of 10. The total weight for all targets combined must be less than or equal to 100.',
  },
)

export type WeightedTarget = Static<typeof WeightedTargetSchema>

export const WeightedTargetsSchema = Type.Array(WeightedTargetSchema, {
  ref: 'WeightedTargets',
  minItems: 1,
  maxItems: 10,
})

export type WeightedTargets = Static<typeof WeightedTargetsSchema>

export const GrpcRouteActionSchema = Type.Object(
  {
    weightedTargets: Type.Intersect([
      WeightedTargetsSchema,
      Type.Any({
        description:
          'An object that represents the targets that traffic is routed to when a request matches the route.',
      }),
    ]),
  },
  {
    ref: 'GrpcRouteAction',
    description: 'An object that represents the action to take if a match is determined.',
  },
)

export type GrpcRouteAction = Static<typeof GrpcRouteActionSchema>

export const GrpcRouteMetadataMatchMethodSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must match the specified value exactly.',
        }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must begin with the specified characters.',
        }),
      ]),
    ),
    range: Type.Optional(
      Type.Intersect([
        MatchRangeSchema,
        Type.Any({ description: 'An object that represents the range of values to match on.' }),
      ]),
    ),
    regex: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must include the specified characters.',
        }),
      ]),
    ),
    suffix: Type.Optional(
      Type.Intersect([
        HeaderMatchSchema,
        Type.Any({
          description: 'The value sent by the client must end with the specified characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'GrpcRouteMetadataMatchMethod',
    description: 'An object that represents the match method. Specify one of the match values.',
  },
)

export type GrpcRouteMetadataMatchMethod = Static<typeof GrpcRouteMetadataMatchMethodSchema>

export const GrpcRouteMetadataSchema = Type.Object(
  {
    invert: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
        }),
      ]),
    ),
    match: Type.Optional(
      Type.Intersect([
        GrpcRouteMetadataMatchMethodSchema,
        Type.Any({ description: 'An object that represents the data to match from the request.' }),
      ]),
    ),
    name: Type.Intersect([HeaderNameSchema, Type.Any({ description: 'The name of the route.' })]),
  },
  {
    ref: 'GrpcRouteMetadata',
    description: 'An object that represents the match metadata for the route.',
  },
)

export type GrpcRouteMetadata = Static<typeof GrpcRouteMetadataSchema>

export const GrpcRouteMetadataListSchema = Type.Array(GrpcRouteMetadataSchema, {
  ref: 'GrpcRouteMetadataList',
  minItems: 1,
  maxItems: 10,
})

export type GrpcRouteMetadataList = Static<typeof GrpcRouteMetadataListSchema>

export const MethodNameSchema = Type.String({ ref: 'MethodName', minLength: 1, maxLength: 50 })

export type MethodName = Static<typeof MethodNameSchema>

export const GrpcRouteMatchSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Intersect([
        GrpcRouteMetadataListSchema,
        Type.Any({ description: 'An object that represents the data to match from the request.' }),
      ]),
    ),
    methodName: Type.Optional(
      Type.Intersect([
        MethodNameSchema,
        Type.Any({
          description:
            'The method name to match from the request. If you specify a name, you must also specify a <code>serviceName</code>.',
        }),
      ]),
    ),
    port: Type.Optional(
      Type.Intersect([
        ListenerPortSchema,
        Type.Any({ description: 'The port number to match on.' }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({
          description: 'The fully qualified domain name for the service to match from the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GrpcRouteMatch',
    description: 'An object that represents the criteria for determining a request match.',
  },
)

export type GrpcRouteMatch = Static<typeof GrpcRouteMatchSchema>

export const GrpcRetryPolicyEventSchema = Type.Union(
  [
    Type.Literal('cancelled'),
    Type.Literal('deadline-exceeded'),
    Type.Literal('internal'),
    Type.Literal('resource-exhausted'),
    Type.Literal('unavailable'),
  ],
  { ref: 'GrpcRetryPolicyEvent' },
)

export type GrpcRetryPolicyEvent = Static<typeof GrpcRetryPolicyEventSchema>

export const GrpcRetryPolicyEventsSchema = Type.Array(GrpcRetryPolicyEventSchema, {
  ref: 'GrpcRetryPolicyEvents',
  minItems: 1,
  maxItems: 5,
})

export type GrpcRetryPolicyEvents = Static<typeof GrpcRetryPolicyEventsSchema>

export const HttpRetryPolicyEventSchema = Type.String({
  ref: 'HttpRetryPolicyEvent',
  minLength: 1,
  maxLength: 25,
})

export type HttpRetryPolicyEvent = Static<typeof HttpRetryPolicyEventSchema>

export const HttpRetryPolicyEventsSchema = Type.Array(HttpRetryPolicyEventSchema, {
  ref: 'HttpRetryPolicyEvents',
  minItems: 1,
  maxItems: 25,
})

export type HttpRetryPolicyEvents = Static<typeof HttpRetryPolicyEventsSchema>

export const MaxRetriesSchema = Type.Integer({ ref: 'MaxRetries', minimum: 0 })

export type MaxRetries = Static<typeof MaxRetriesSchema>

export const DurationUnitSchema = Type.Union([Type.Literal('s'), Type.Literal('ms')], {
  ref: 'DurationUnit',
})

export type DurationUnit = Static<typeof DurationUnitSchema>

export const DurationValueSchema = Type.Integer({ ref: 'DurationValue', minimum: 0 })

export type DurationValue = Static<typeof DurationValueSchema>

export const DurationSchema = Type.Object(
  {
    unit: Type.Optional(
      Type.Intersect([DurationUnitSchema, Type.Any({ description: 'A unit of time.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([DurationValueSchema, Type.Any({ description: 'A number of time units.' })]),
    ),
  },
  { ref: 'Duration', description: 'An object that represents a duration of time.' },
)

export type Duration = Static<typeof DurationSchema>

export const TcpRetryPolicyEventSchema = Type.Literal('connection-error', {
  ref: 'TcpRetryPolicyEvent',
})

export type TcpRetryPolicyEvent = Static<typeof TcpRetryPolicyEventSchema>

export const TcpRetryPolicyEventsSchema = Type.Array(TcpRetryPolicyEventSchema, {
  ref: 'TcpRetryPolicyEvents',
  minItems: 1,
  maxItems: 1,
})

export type TcpRetryPolicyEvents = Static<typeof TcpRetryPolicyEventsSchema>

export const GrpcRetryPolicySchema = Type.Object(
  {
    grpcRetryEvents: Type.Optional(
      Type.Intersect([
        GrpcRetryPolicyEventsSchema,
        Type.Any({ description: 'Specify at least one of the valid values.' }),
      ]),
    ),
    httpRetryEvents: Type.Optional(
      Type.Intersect([
        HttpRetryPolicyEventsSchema,
        Type.Any({
          description:
            '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
        }),
      ]),
    ),
    maxRetries: Type.Intersect([
      MaxRetriesSchema,
      Type.Any({ description: 'The maximum number of retry attempts.' }),
    ]),
    perRetryTimeout: Type.Intersect([
      DurationSchema,
      Type.Any({ description: 'The timeout for each retry attempt.' }),
    ]),
    tcpRetryEvents: Type.Optional(
      Type.Intersect([
        TcpRetryPolicyEventsSchema,
        Type.Any({
          description:
            'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
        }),
      ]),
    ),
  },
  {
    ref: 'GrpcRetryPolicy',
    description:
      'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  },
)

export type GrpcRetryPolicy = Static<typeof GrpcRetryPolicySchema>

export const GrpcTimeoutSchema = Type.Object(
  {
    idle: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
        }),
      ]),
    ),
    perRequest: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
        }),
      ]),
    ),
  },
  { ref: 'GrpcTimeout', description: 'An object that represents types of timeouts. ' },
)

export type GrpcTimeout = Static<typeof GrpcTimeoutSchema>

export const GrpcRouteSchema = Type.Object(
  {
    action: Type.Intersect([
      GrpcRouteActionSchema,
      Type.Any({
        description: 'An object that represents the action to take if a match is determined.',
      }),
    ]),
    match: Type.Intersect([
      GrpcRouteMatchSchema,
      Type.Any({
        description: 'An object that represents the criteria for determining a request match.',
      }),
    ]),
    retryPolicy: Type.Optional(
      Type.Intersect([
        GrpcRetryPolicySchema,
        Type.Any({ description: 'An object that represents a retry policy.' }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        GrpcTimeoutSchema,
        Type.Any({ description: 'An object that represents types of timeouts. ' }),
      ]),
    ),
  },
  { ref: 'GrpcRoute', description: 'An object that represents a gRPC route type.' },
)

export type GrpcRoute = Static<typeof GrpcRouteSchema>

export const HttpRouteActionSchema = Type.Object(
  {
    weightedTargets: Type.Intersect([
      WeightedTargetsSchema,
      Type.Any({
        description:
          'An object that represents the targets that traffic is routed to when a request matches the route.',
      }),
    ]),
  },
  {
    ref: 'HttpRouteAction',
    description: 'An object that represents the action to take if a match is determined.',
  },
)

export type HttpRouteAction = Static<typeof HttpRouteActionSchema>

export const HttpRouteHeaderSchema = Type.Object(
  {
    invert: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
        }),
      ]),
    ),
    match: Type.Optional(
      Type.Intersect([
        HeaderMatchMethodSchema,
        Type.Any({ description: 'The <code>HeaderMatchMethod</code> object.' }),
      ]),
    ),
    name: Type.Intersect([
      HeaderNameSchema,
      Type.Any({
        description: 'A name for the HTTP header in the client request that will be matched on.',
      }),
    ]),
  },
  {
    ref: 'HttpRouteHeader',
    description: 'An object that represents the HTTP header in the request.',
  },
)

export type HttpRouteHeader = Static<typeof HttpRouteHeaderSchema>

export const HttpRouteHeadersSchema = Type.Array(HttpRouteHeaderSchema, {
  ref: 'HttpRouteHeaders',
  minItems: 1,
  maxItems: 10,
})

export type HttpRouteHeaders = Static<typeof HttpRouteHeadersSchema>

export const HttpSchemeSchema = Type.Union([Type.Literal('http'), Type.Literal('https')], {
  ref: 'HttpScheme',
})

export type HttpScheme = Static<typeof HttpSchemeSchema>

export const HttpRouteMatchSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Intersect([
        HttpRouteHeadersSchema,
        Type.Any({ description: 'The client request headers to match on.' }),
      ]),
    ),
    method: Type.Optional(
      Type.Intersect([
        HttpMethodSchema,
        Type.Any({ description: 'The client request method to match on. Specify only one.' }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([
        HttpPathMatchSchema,
        Type.Any({ description: 'The client request path to match on.' }),
      ]),
    ),
    port: Type.Optional(
      Type.Intersect([
        ListenerPortSchema,
        Type.Any({ description: 'The port number to match on.' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
        }),
      ]),
    ),
    queryParameters: Type.Optional(
      Type.Intersect([
        HttpQueryParametersSchema,
        Type.Any({ description: 'The client request query parameters to match on.' }),
      ]),
    ),
    scheme: Type.Optional(
      Type.Intersect([
        HttpSchemeSchema,
        Type.Any({
          description:
            'The client request scheme to match on. Specify only one. Applicable only for HTTP2 routes.',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpRouteMatch',
    description:
      'An object that represents the requirements for a route to match HTTP requests for a virtual router.',
  },
)

export type HttpRouteMatch = Static<typeof HttpRouteMatchSchema>

export const HttpRetryPolicySchema = Type.Object(
  {
    httpRetryEvents: Type.Optional(
      Type.Intersect([
        HttpRetryPolicyEventsSchema,
        Type.Any({
          description:
            '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
        }),
      ]),
    ),
    maxRetries: Type.Intersect([
      MaxRetriesSchema,
      Type.Any({ description: 'The maximum number of retry attempts.' }),
    ]),
    perRetryTimeout: Type.Intersect([
      DurationSchema,
      Type.Any({ description: 'The timeout for each retry attempt.' }),
    ]),
    tcpRetryEvents: Type.Optional(
      Type.Intersect([
        TcpRetryPolicyEventsSchema,
        Type.Any({
          description:
            'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpRetryPolicy',
    description:
      'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  },
)

export type HttpRetryPolicy = Static<typeof HttpRetryPolicySchema>

export const HttpTimeoutSchema = Type.Object(
  {
    idle: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
        }),
      ]),
    ),
    perRequest: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
        }),
      ]),
    ),
  },
  { ref: 'HttpTimeout', description: 'An object that represents types of timeouts. ' },
)

export type HttpTimeout = Static<typeof HttpTimeoutSchema>

export const HttpRouteSchema = Type.Object(
  {
    action: Type.Intersect([
      HttpRouteActionSchema,
      Type.Any({
        description: 'An object that represents the action to take if a match is determined.',
      }),
    ]),
    match: Type.Intersect([
      HttpRouteMatchSchema,
      Type.Any({
        description: 'An object that represents the criteria for determining a request match.',
      }),
    ]),
    retryPolicy: Type.Optional(
      Type.Intersect([
        HttpRetryPolicySchema,
        Type.Any({ description: 'An object that represents a retry policy.' }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        HttpTimeoutSchema,
        Type.Any({ description: 'An object that represents types of timeouts. ' }),
      ]),
    ),
  },
  { ref: 'HttpRoute', description: 'An object that represents an HTTP or HTTP/2 route type.' },
)

export type HttpRoute = Static<typeof HttpRouteSchema>

export const RoutePrioritySchema = Type.Integer({ ref: 'RoutePriority', minimum: 0, maximum: 1000 })

export type RoutePriority = Static<typeof RoutePrioritySchema>

export const TcpRouteActionSchema = Type.Object(
  {
    weightedTargets: Type.Intersect([
      WeightedTargetsSchema,
      Type.Any({
        description:
          'An object that represents the targets that traffic is routed to when a request matches the route.',
      }),
    ]),
  },
  {
    ref: 'TcpRouteAction',
    description: 'An object that represents the action to take if a match is determined.',
  },
)

export type TcpRouteAction = Static<typeof TcpRouteActionSchema>

export const TcpRouteMatchSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Intersect([
        ListenerPortSchema,
        Type.Any({ description: 'The port number to match on.' }),
      ]),
    ),
  },
  { ref: 'TcpRouteMatch', description: 'An object representing the TCP route to match.' },
)

export type TcpRouteMatch = Static<typeof TcpRouteMatchSchema>

export const TcpTimeoutSchema = Type.Object(
  {
    idle: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
        }),
      ]),
    ),
  },
  { ref: 'TcpTimeout', description: 'An object that represents types of timeouts. ' },
)

export type TcpTimeout = Static<typeof TcpTimeoutSchema>

export const TcpRouteSchema = Type.Object(
  {
    action: Type.Intersect([
      TcpRouteActionSchema,
      Type.Any({ description: 'The action to take if a match is determined.' }),
    ]),
    match: Type.Optional(
      Type.Intersect([
        TcpRouteMatchSchema,
        Type.Any({
          description: 'An object that represents the criteria for determining a request match.',
        }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        TcpTimeoutSchema,
        Type.Any({ description: 'An object that represents types of timeouts. ' }),
      ]),
    ),
  },
  { ref: 'TcpRoute', description: 'An object that represents a TCP route type.' },
)

export type TcpRoute = Static<typeof TcpRouteSchema>

export const RouteSpecSchema = Type.Object(
  {
    grpcRoute: Type.Optional(
      Type.Intersect([
        GrpcRouteSchema,
        Type.Any({ description: 'An object that represents the specification of a gRPC route.' }),
      ]),
    ),
    http2Route: Type.Optional(
      Type.Intersect([
        HttpRouteSchema,
        Type.Any({
          description: 'An object that represents the specification of an HTTP/2 route.',
        }),
      ]),
    ),
    httpRoute: Type.Optional(
      Type.Intersect([
        HttpRouteSchema,
        Type.Any({ description: 'An object that represents the specification of an HTTP route.' }),
      ]),
    ),
    priority: Type.Optional(
      Type.Intersect([
        RoutePrioritySchema,
        Type.Any({
          description:
            'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
        }),
      ]),
    ),
    tcpRoute: Type.Optional(
      Type.Intersect([
        TcpRouteSchema,
        Type.Any({ description: 'An object that represents the specification of a TCP route.' }),
      ]),
    ),
  },
  {
    ref: 'RouteSpec',
    description: 'An object that represents a route specification. Specify one route type.',
  },
)

export type RouteSpec = Static<typeof RouteSpecSchema>

export const RouteStatusCodeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
  { ref: 'RouteStatusCode' },
)

export type RouteStatusCode = Static<typeof RouteStatusCodeSchema>

export const RouteStatusSchema = Type.Object(
  {
    status: Type.Intersect([
      RouteStatusCodeSchema,
      Type.Any({ description: 'The current status for the route.' }),
    ]),
  },
  { ref: 'RouteStatus', description: 'An object that represents the current status of a route.' },
)

export type RouteStatus = Static<typeof RouteStatusSchema>

export const RouteDataSchema = Type.Object(
  {
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the route resides in.' }),
    ]),
    metadata: Type.Intersect([
      ResourceMetadataSchema,
      Type.Any({ description: 'The associated metadata for the route.' }),
    ]),
    routeName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the route.' }),
    ]),
    spec: Type.Intersect([
      RouteSpecSchema,
      Type.Any({ description: 'The specifications of the route.' }),
    ]),
    status: Type.Intersect([
      RouteStatusSchema,
      Type.Any({ description: 'The status of the route.' }),
    ]),
    virtualRouterName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The virtual router that the route is associated with.' }),
    ]),
  },
  {
    ref: 'RouteData',
    description: 'An object that represents a route returned by a describe operation.',
  },
)

export type RouteData = Static<typeof RouteDataSchema>

export const CreateRouteOutputSchema = Type.Object(
  {
    route: Type.Intersect([
      RouteDataSchema,
      Type.Any({ description: 'The full description of your mesh following the create call.' }),
    ]),
  },
  { ref: 'CreateRouteOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateRouteOutput = Static<typeof CreateRouteOutputSchema>

export const FilePathSchema = Type.String({ ref: 'FilePath', minLength: 1, maxLength: 255 })

export type FilePath = Static<typeof FilePathSchema>

export const VirtualGatewayListenerTlsFileCertificateSchema = Type.Object(
  {
    certificateChain: Type.Intersect([
      FilePathSchema,
      Type.Any({ description: 'The certificate chain for the certificate.' }),
    ]),
    privateKey: Type.Intersect([
      FilePathSchema,
      Type.Any({
        description:
          'The private key for a certificate stored on the file system of the mesh endpoint that the proxy is running on.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayListenerTlsFileCertificate',
    description:
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  },
)

export type VirtualGatewayListenerTlsFileCertificate = Static<
  typeof VirtualGatewayListenerTlsFileCertificateSchema
>

export const VirtualGatewaySdsSecretNameSchema = Type.String({ ref: 'VirtualGatewaySdsSecretName' })

export type VirtualGatewaySdsSecretName = Static<typeof VirtualGatewaySdsSecretNameSchema>

export const VirtualGatewayListenerTlsSdsCertificateSchema = Type.Object(
  {
    secretName: Type.Intersect([
      VirtualGatewaySdsSecretNameSchema,
      Type.Any({
        description:
          'A reference to an object that represents the name of the secret secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayListenerTlsSdsCertificate',
    description:
      'An object that represents the virtual gateway\'s listener\'s Secret Discovery Service certificate.The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh<a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info. ',
  },
)

export type VirtualGatewayListenerTlsSdsCertificate = Static<
  typeof VirtualGatewayListenerTlsSdsCertificateSchema
>

export const VirtualGatewayClientTlsCertificateSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Intersect([
        VirtualGatewayListenerTlsFileCertificateSchema,
        Type.Any({
          description:
            'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html"> Transport Layer Security (TLS) </a>.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        VirtualGatewayListenerTlsSdsCertificateSchema,
        Type.Any({
          description:
            "A reference to an object that represents a virtual gateway's client's Secret Discovery Service certificate.",
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayClientTlsCertificate',
    description:
      "An object that represents the virtual gateway's client's Transport Layer Security (TLS) certificate.",
  },
)

export type VirtualGatewayClientTlsCertificate = Static<
  typeof VirtualGatewayClientTlsCertificateSchema
>

export const PortNumberSchema = Type.Integer({ ref: 'PortNumber', minimum: 1, maximum: 65535 })

export type PortNumber = Static<typeof PortNumberSchema>

export const PortSetSchema = Type.Array(PortNumberSchema, { ref: 'PortSet' })

export type PortSet = Static<typeof PortSetSchema>

export const SubjectAlternativeNameSchema = Type.String({
  ref: 'SubjectAlternativeName',
  minLength: 1,
  maxLength: 254,
})

export type SubjectAlternativeName = Static<typeof SubjectAlternativeNameSchema>

export const SubjectAlternativeNameListSchema = Type.Array(SubjectAlternativeNameSchema, {
  ref: 'SubjectAlternativeNameList',
})

export type SubjectAlternativeNameList = Static<typeof SubjectAlternativeNameListSchema>

export const SubjectAlternativeNameMatchersSchema = Type.Object(
  {
    exact: Type.Intersect([
      SubjectAlternativeNameListSchema,
      Type.Any({ description: 'The values sent must match the specified values exactly.' }),
    ]),
  },
  {
    ref: 'SubjectAlternativeNameMatchers',
    description:
      'An object that represents the methods by which a subject alternative name on a peer Transport Layer Security (TLS) certificate can be matched.',
  },
)

export type SubjectAlternativeNameMatchers = Static<typeof SubjectAlternativeNameMatchersSchema>

export const SubjectAlternativeNamesSchema = Type.Object(
  {
    match: Type.Intersect([
      SubjectAlternativeNameMatchersSchema,
      Type.Any({
        description: 'An object that represents the criteria for determining a SANs match.',
      }),
    ]),
  },
  {
    ref: 'SubjectAlternativeNames',
    description:
      'An object that represents the subject alternative names secured by the certificate.',
  },
)

export type SubjectAlternativeNames = Static<typeof SubjectAlternativeNamesSchema>

export const VirtualGatewayCertificateAuthorityArnsSchema = Type.Array(ArnSchema, {
  ref: 'VirtualGatewayCertificateAuthorityArns',
  minItems: 1,
  maxItems: 3,
})

export type VirtualGatewayCertificateAuthorityArns = Static<
  typeof VirtualGatewayCertificateAuthorityArnsSchema
>

export const VirtualGatewayTlsValidationContextAcmTrustSchema = Type.Object(
  {
    certificateAuthorityArns: Type.Intersect([
      VirtualGatewayCertificateAuthorityArnsSchema,
      Type.Any({ description: 'One or more ACM Amazon Resource Name (ARN)s.' }),
    ]),
  },
  {
    ref: 'VirtualGatewayTlsValidationContextAcmTrust',
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  },
)

export type VirtualGatewayTlsValidationContextAcmTrust = Static<
  typeof VirtualGatewayTlsValidationContextAcmTrustSchema
>

export const VirtualGatewayTlsValidationContextFileTrustSchema = Type.Object(
  {
    certificateChain: Type.Intersect([
      FilePathSchema,
      Type.Any({
        description:
          'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayTlsValidationContextFileTrust',
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  },
)

export type VirtualGatewayTlsValidationContextFileTrust = Static<
  typeof VirtualGatewayTlsValidationContextFileTrustSchema
>

export const VirtualGatewayTlsValidationContextSdsTrustSchema = Type.Object(
  {
    secretName: Type.Intersect([
      VirtualGatewaySdsSecretNameSchema,
      Type.Any({
        description:
          "A reference to an object that represents the name of the secret for a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayTlsValidationContextSdsTrust',
    description:
      'An object that represents a virtual gateway\'s listener\'s Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  },
)

export type VirtualGatewayTlsValidationContextSdsTrust = Static<
  typeof VirtualGatewayTlsValidationContextSdsTrustSchema
>

export const VirtualGatewayTlsValidationContextTrustSchema = Type.Object(
  {
    acm: Type.Optional(
      Type.Intersect([
        VirtualGatewayTlsValidationContextAcmTrustSchema,
        Type.Any({
          description:
            'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
        }),
      ]),
    ),
    file: Type.Optional(
      Type.Intersect([
        VirtualGatewayTlsValidationContextFileTrustSchema,
        Type.Any({
          description:
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        VirtualGatewayTlsValidationContextSdsTrustSchema,
        Type.Any({
          description:
            "A reference to an object that represents a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayTlsValidationContextTrust',
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust.',
  },
)

export type VirtualGatewayTlsValidationContextTrust = Static<
  typeof VirtualGatewayTlsValidationContextTrustSchema
>

export const VirtualGatewayTlsValidationContextSchema = Type.Object(
  {
    subjectAlternativeNames: Type.Optional(
      Type.Intersect([
        SubjectAlternativeNamesSchema,
        Type.Any({
          description:
            "A reference to an object that represents the SANs for a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
        }),
      ]),
    ),
    trust: Type.Intersect([
      VirtualGatewayTlsValidationContextTrustSchema,
      Type.Any({
        description:
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayTlsValidationContext',
    description: 'An object that represents a Transport Layer Security (TLS) validation context.',
  },
)

export type VirtualGatewayTlsValidationContext = Static<
  typeof VirtualGatewayTlsValidationContextSchema
>

export const VirtualGatewayClientPolicyTlsSchema = Type.Object(
  {
    certificate: Type.Optional(
      Type.Intersect([
        VirtualGatewayClientTlsCertificateSchema,
        Type.Any({
          description:
            "A reference to an object that represents a virtual gateway's client's Transport Layer Security (TLS) certificate.",
        }),
      ]),
    ),
    enforce: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
        }),
      ]),
    ),
    ports: Type.Optional(
      Type.Intersect([
        PortSetSchema,
        Type.Any({ description: 'One or more ports that the policy is enforced for.' }),
      ]),
    ),
    validation: Type.Intersect([
      VirtualGatewayTlsValidationContextSchema,
      Type.Any({
        description:
          'A reference to an object that represents a Transport Layer Security (TLS) validation context.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayClientPolicyTls',
    description: 'An object that represents a Transport Layer Security (TLS) client policy.',
  },
)

export type VirtualGatewayClientPolicyTls = Static<typeof VirtualGatewayClientPolicyTlsSchema>

export const VirtualGatewayClientPolicySchema = Type.Object(
  {
    tls: Type.Optional(
      Type.Intersect([
        VirtualGatewayClientPolicyTlsSchema,
        Type.Any({
          description:
            'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
        }),
      ]),
    ),
  },
  { ref: 'VirtualGatewayClientPolicy', description: 'An object that represents a client policy.' },
)

export type VirtualGatewayClientPolicy = Static<typeof VirtualGatewayClientPolicySchema>

export const VirtualGatewayBackendDefaultsSchema = Type.Object(
  {
    clientPolicy: Type.Optional(
      Type.Intersect([
        VirtualGatewayClientPolicySchema,
        Type.Any({ description: 'A reference to an object that represents a client policy.' }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayBackendDefaults',
    description: 'An object that represents the default properties for a backend.',
  },
)

export type VirtualGatewayBackendDefaults = Static<typeof VirtualGatewayBackendDefaultsSchema>

export const MaxRequestsSchema = Type.Integer({ ref: 'MaxRequests', minimum: 1 })

export type MaxRequests = Static<typeof MaxRequestsSchema>

export const VirtualGatewayGrpcConnectionPoolSchema = Type.Object(
  {
    maxRequests: Type.Intersect([
      MaxRequestsSchema,
      Type.Any({
        description:
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayGrpcConnectionPool',
    description: 'An object that represents a type of connection pool.',
  },
)

export type VirtualGatewayGrpcConnectionPool = Static<typeof VirtualGatewayGrpcConnectionPoolSchema>

export const MaxConnectionsSchema = Type.Integer({ ref: 'MaxConnections', minimum: 1 })

export type MaxConnections = Static<typeof MaxConnectionsSchema>

export const MaxPendingRequestsSchema = Type.Integer({ ref: 'MaxPendingRequests', minimum: 1 })

export type MaxPendingRequests = Static<typeof MaxPendingRequestsSchema>

export const VirtualGatewayHttpConnectionPoolSchema = Type.Object(
  {
    maxConnections: Type.Intersect([
      MaxConnectionsSchema,
      Type.Any({
        description:
          'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
      }),
    ]),
    maxPendingRequests: Type.Optional(
      Type.Intersect([
        MaxPendingRequestsSchema,
        Type.Any({
          description:
            'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayHttpConnectionPool',
    description: 'An object that represents a type of connection pool.',
  },
)

export type VirtualGatewayHttpConnectionPool = Static<typeof VirtualGatewayHttpConnectionPoolSchema>

export const VirtualGatewayHttp2ConnectionPoolSchema = Type.Object(
  {
    maxRequests: Type.Intersect([
      MaxRequestsSchema,
      Type.Any({
        description:
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayHttp2ConnectionPool',
    description: 'An object that represents a type of connection pool.',
  },
)

export type VirtualGatewayHttp2ConnectionPool = Static<
  typeof VirtualGatewayHttp2ConnectionPoolSchema
>

export const VirtualGatewayConnectionPoolSchema = Type.Object(
  {
    grpc: Type.Optional(
      Type.Intersect([
        VirtualGatewayGrpcConnectionPoolSchema,
        Type.Any({ description: 'An object that represents a type of connection pool. ' }),
      ]),
    ),
    http: Type.Optional(
      Type.Intersect([
        VirtualGatewayHttpConnectionPoolSchema,
        Type.Any({ description: 'An object that represents a type of connection pool.' }),
      ]),
    ),
    http2: Type.Optional(
      Type.Intersect([
        VirtualGatewayHttp2ConnectionPoolSchema,
        Type.Any({ description: 'An object that represents a type of connection pool.' }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayConnectionPool',
    description:
      '<p>An object that represents the type of virtual gateway connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p>',
  },
)

export type VirtualGatewayConnectionPool = Static<typeof VirtualGatewayConnectionPoolSchema>

export const VirtualGatewayHealthCheckThresholdSchema = Type.Integer({
  ref: 'VirtualGatewayHealthCheckThreshold',
  minimum: 2,
  maximum: 10,
})

export type VirtualGatewayHealthCheckThreshold = Static<
  typeof VirtualGatewayHealthCheckThresholdSchema
>

export const VirtualGatewayHealthCheckIntervalMillisSchema = Type.Integer({
  ref: 'VirtualGatewayHealthCheckIntervalMillis',
  minimum: 5000,
  maximum: 300000,
})

export type VirtualGatewayHealthCheckIntervalMillis = Static<
  typeof VirtualGatewayHealthCheckIntervalMillisSchema
>

export const VirtualGatewayPortProtocolSchema = Type.Union(
  [Type.Literal('http'), Type.Literal('http2'), Type.Literal('grpc')],
  { ref: 'VirtualGatewayPortProtocol' },
)

export type VirtualGatewayPortProtocol = Static<typeof VirtualGatewayPortProtocolSchema>

export const VirtualGatewayHealthCheckTimeoutMillisSchema = Type.Integer({
  ref: 'VirtualGatewayHealthCheckTimeoutMillis',
  minimum: 2000,
  maximum: 60000,
})

export type VirtualGatewayHealthCheckTimeoutMillis = Static<
  typeof VirtualGatewayHealthCheckTimeoutMillisSchema
>

export const VirtualGatewayHealthCheckPolicySchema = Type.Object(
  {
    healthyThreshold: Type.Intersect([
      VirtualGatewayHealthCheckThresholdSchema,
      Type.Any({
        description:
          'The number of consecutive successful health checks that must occur before declaring the listener healthy.',
      }),
    ]),
    intervalMillis: Type.Intersect([
      VirtualGatewayHealthCheckIntervalMillisSchema,
      Type.Any({
        description: 'The time period in milliseconds between each health check execution.',
      }),
    ]),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
        }),
      ]),
    ),
    port: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
        }),
      ]),
    ),
    protocol: Type.Intersect([
      VirtualGatewayPortProtocolSchema,
      Type.Any({
        description:
          'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
      }),
    ]),
    timeoutMillis: Type.Intersect([
      VirtualGatewayHealthCheckTimeoutMillisSchema,
      Type.Any({
        description:
          'The amount of time to wait when receiving a response from the health check, in milliseconds.',
      }),
    ]),
    unhealthyThreshold: Type.Intersect([
      VirtualGatewayHealthCheckThresholdSchema,
      Type.Any({
        description:
          'The number of consecutive failed health checks that must occur before declaring a virtual gateway unhealthy.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayHealthCheckPolicy',
    description:
      "An object that represents the health check policy for a virtual gateway's listener.",
  },
)

export type VirtualGatewayHealthCheckPolicy = Static<typeof VirtualGatewayHealthCheckPolicySchema>

export const VirtualGatewayPortMappingSchema = Type.Object(
  {
    port: Type.Intersect([
      PortNumberSchema,
      Type.Any({ description: 'The port used for the port mapping. Specify one protocol.' }),
    ]),
    protocol: Type.Intersect([
      VirtualGatewayPortProtocolSchema,
      Type.Any({ description: 'The protocol used for the port mapping.' }),
    ]),
  },
  { ref: 'VirtualGatewayPortMapping', description: 'An object that represents a port mapping.' },
)

export type VirtualGatewayPortMapping = Static<typeof VirtualGatewayPortMappingSchema>

export const VirtualGatewayListenerTlsAcmCertificateSchema = Type.Object(
  {
    certificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayListenerTlsAcmCertificate',
    description: 'An object that represents an Certificate Manager certificate.',
  },
)

export type VirtualGatewayListenerTlsAcmCertificate = Static<
  typeof VirtualGatewayListenerTlsAcmCertificateSchema
>

export const VirtualGatewayListenerTlsCertificateSchema = Type.Object(
  {
    acm: Type.Optional(
      Type.Intersect([
        VirtualGatewayListenerTlsAcmCertificateSchema,
        Type.Any({
          description:
            'A reference to an object that represents an Certificate Manager certificate.',
        }),
      ]),
    ),
    file: Type.Optional(
      Type.Intersect([
        VirtualGatewayListenerTlsFileCertificateSchema,
        Type.Any({
          description: 'A reference to an object that represents a local file certificate.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        VirtualGatewayListenerTlsSdsCertificateSchema,
        Type.Any({
          description:
            "A reference to an object that represents a virtual gateway's listener's Secret Discovery Service certificate.",
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayListenerTlsCertificate',
    description:
      "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  },
)

export type VirtualGatewayListenerTlsCertificate = Static<
  typeof VirtualGatewayListenerTlsCertificateSchema
>

export const VirtualGatewayListenerTlsModeSchema = Type.Union(
  [Type.Literal('STRICT'), Type.Literal('PERMISSIVE'), Type.Literal('DISABLED')],
  { ref: 'VirtualGatewayListenerTlsMode' },
)

export type VirtualGatewayListenerTlsMode = Static<typeof VirtualGatewayListenerTlsModeSchema>

export const VirtualGatewayListenerTlsValidationContextTrustSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Intersect([
        VirtualGatewayTlsValidationContextFileTrustSchema,
        Type.Any({
          description:
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        VirtualGatewayTlsValidationContextSdsTrustSchema,
        Type.Any({
          description:
            "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayListenerTlsValidationContextTrust',
    description:
      "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context trust.",
  },
)

export type VirtualGatewayListenerTlsValidationContextTrust = Static<
  typeof VirtualGatewayListenerTlsValidationContextTrustSchema
>

export const VirtualGatewayListenerTlsValidationContextSchema = Type.Object(
  {
    subjectAlternativeNames: Type.Optional(
      Type.Intersect([
        SubjectAlternativeNamesSchema,
        Type.Any({
          description:
            "A reference to an object that represents the SANs for a virtual gateway listener's Transport Layer Security (TLS) validation context.",
        }),
      ]),
    ),
    trust: Type.Intersect([
      VirtualGatewayListenerTlsValidationContextTrustSchema,
      Type.Any({
        description:
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayListenerTlsValidationContext',
    description:
      "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
  },
)

export type VirtualGatewayListenerTlsValidationContext = Static<
  typeof VirtualGatewayListenerTlsValidationContextSchema
>

export const VirtualGatewayListenerTlsSchema = Type.Object(
  {
    certificate: Type.Intersect([
      VirtualGatewayListenerTlsCertificateSchema,
      Type.Any({
        description: 'An object that represents a Transport Layer Security (TLS) certificate.',
      }),
    ]),
    mode: Type.Intersect([
      VirtualGatewayListenerTlsModeSchema,
      Type.Any({
        description:
          '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
      }),
    ]),
    validation: Type.Optional(
      Type.Intersect([
        VirtualGatewayListenerTlsValidationContextSchema,
        Type.Any({
          description:
            "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayListenerTls',
    description:
      'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  },
)

export type VirtualGatewayListenerTls = Static<typeof VirtualGatewayListenerTlsSchema>

export const VirtualGatewayListenerSchema = Type.Object(
  {
    connectionPool: Type.Optional(
      Type.Intersect([
        VirtualGatewayConnectionPoolSchema,
        Type.Any({
          description: 'The connection pool information for the virtual gateway listener.',
        }),
      ]),
    ),
    healthCheck: Type.Optional(
      Type.Intersect([
        VirtualGatewayHealthCheckPolicySchema,
        Type.Any({ description: 'The health check information for the listener.' }),
      ]),
    ),
    portMapping: Type.Intersect([
      VirtualGatewayPortMappingSchema,
      Type.Any({ description: 'The port mapping information for the listener.' }),
    ]),
    tls: Type.Optional(
      Type.Intersect([
        VirtualGatewayListenerTlsSchema,
        Type.Any({
          description:
            'A reference to an object that represents the Transport Layer Security (TLS) properties for the listener.',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayListener',
    description: 'An object that represents a listener for a virtual gateway.',
  },
)

export type VirtualGatewayListener = Static<typeof VirtualGatewayListenerSchema>

export const VirtualGatewayListenersSchema = Type.Array(VirtualGatewayListenerSchema, {
  ref: 'VirtualGatewayListeners',
})

export type VirtualGatewayListeners = Static<typeof VirtualGatewayListenersSchema>

export const JsonKeySchema = Type.String({ ref: 'JsonKey', minLength: 1, maxLength: 100 })

export type JsonKey = Static<typeof JsonKeySchema>

export const JsonValueSchema = Type.String({ ref: 'JsonValue', minLength: 1, maxLength: 100 })

export type JsonValue = Static<typeof JsonValueSchema>

export const JsonFormatRefSchema = Type.Object(
  {
    key: Type.Intersect([
      JsonKeySchema,
      Type.Any({ description: 'The specified key for the JSON.' }),
    ]),
    value: Type.Intersect([
      JsonValueSchema,
      Type.Any({ description: 'The specified value for the JSON.' }),
    ]),
  },
  {
    ref: 'JsonFormatRef',
    description: 'An object that represents the key value pairs for the JSON.',
  },
)

export type JsonFormatRef = Static<typeof JsonFormatRefSchema>

export const JsonFormatSchema = Type.Array(JsonFormatRefSchema, { ref: 'JsonFormat' })

export type JsonFormat = Static<typeof JsonFormatSchema>

export const TextFormatSchema = Type.String({ ref: 'TextFormat', minLength: 1, maxLength: 1000 })

export type TextFormat = Static<typeof TextFormatSchema>

export const LoggingFormatSchema = Type.Object(
  {
    json: Type.Optional(Type.Intersect([JsonFormatSchema, Type.Any({ description: '<p/>' })])),
    text: Type.Optional(Type.Intersect([TextFormatSchema, Type.Any({ description: '<p/>' })])),
  },
  { ref: 'LoggingFormat', description: 'An object that represents the format for the logs.' },
)

export type LoggingFormat = Static<typeof LoggingFormatSchema>

export const VirtualGatewayFileAccessLogSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        LoggingFormatSchema,
        Type.Any({
          description:
            'The specified format for the virtual gateway access logs. It can be either <code>json_format</code> or <code>text_format</code>.',
        }),
      ]),
    ),
    path: Type.Intersect([
      FilePathSchema,
      Type.Any({
        description:
          "The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.",
      }),
    ]),
  },
  {
    ref: 'VirtualGatewayFileAccessLog',
    description: 'An object that represents an access log file.',
  },
)

export type VirtualGatewayFileAccessLog = Static<typeof VirtualGatewayFileAccessLogSchema>

export const VirtualGatewayAccessLogSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Intersect([
        VirtualGatewayFileAccessLogSchema,
        Type.Any({ description: 'The file object to send virtual gateway access logs to.' }),
      ]),
    ),
  },
  {
    ref: 'VirtualGatewayAccessLog',
    description: 'The access log configuration for a virtual gateway.',
  },
)

export type VirtualGatewayAccessLog = Static<typeof VirtualGatewayAccessLogSchema>

export const VirtualGatewayLoggingSchema = Type.Object(
  {
    accessLog: Type.Optional(
      Type.Intersect([
        VirtualGatewayAccessLogSchema,
        Type.Any({ description: 'The access log configuration.' }),
      ]),
    ),
  },
  { ref: 'VirtualGatewayLogging', description: 'An object that represents logging information.' },
)

export type VirtualGatewayLogging = Static<typeof VirtualGatewayLoggingSchema>

export const VirtualGatewaySpecSchema = Type.Object(
  {
    backendDefaults: Type.Optional(
      Type.Intersect([
        VirtualGatewayBackendDefaultsSchema,
        Type.Any({
          description: 'A reference to an object that represents the defaults for backends.',
        }),
      ]),
    ),
    listeners: Type.Intersect([
      VirtualGatewayListenersSchema,
      Type.Any({
        description:
          'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
      }),
    ]),
    logging: Type.Optional(VirtualGatewayLoggingSchema),
  },
  {
    ref: 'VirtualGatewaySpec',
    description: 'An object that represents the specification of a service mesh resource.',
  },
)

export type VirtualGatewaySpec = Static<typeof VirtualGatewaySpecSchema>

export const VirtualGatewayStatusCodeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
  { ref: 'VirtualGatewayStatusCode' },
)

export type VirtualGatewayStatusCode = Static<typeof VirtualGatewayStatusCodeSchema>

export const VirtualGatewayStatusSchema = Type.Object(
  {
    status: Type.Intersect([
      VirtualGatewayStatusCodeSchema,
      Type.Any({ description: 'The current status.' }),
    ]),
  },
  {
    ref: 'VirtualGatewayStatus',
    description: 'An object that represents the status of the mesh resource.',
  },
)

export type VirtualGatewayStatus = Static<typeof VirtualGatewayStatusSchema>

export const VirtualGatewayDataSchema = Type.Object(
  {
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service mesh that the virtual gateway resides in.',
      }),
    ]),
    metadata: ResourceMetadataSchema,
    spec: Type.Intersect([
      VirtualGatewaySpecSchema,
      Type.Any({ description: 'The specifications of the virtual gateway.' }),
    ]),
    status: Type.Intersect([
      VirtualGatewayStatusSchema,
      Type.Any({ description: 'The current status of the virtual gateway.' }),
    ]),
    virtualGatewayName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the virtual gateway.' }),
    ]),
  },
  {
    ref: 'VirtualGatewayData',
    description: 'An object that represents a virtual gateway returned by a describe operation.',
  },
)

export type VirtualGatewayData = Static<typeof VirtualGatewayDataSchema>

export const CreateVirtualGatewayOutputSchema = Type.Object(
  {
    virtualGateway: Type.Intersect([
      VirtualGatewayDataSchema,
      Type.Any({
        description: 'The full description of your virtual gateway following the create call.',
      }),
    ]),
  },
  { ref: 'CreateVirtualGatewayOutput' },
)

export type CreateVirtualGatewayOutput = Static<typeof CreateVirtualGatewayOutputSchema>

export const ListenerTlsFileCertificateSchema = Type.Object(
  {
    certificateChain: Type.Intersect([
      FilePathSchema,
      Type.Any({ description: 'The certificate chain for the certificate.' }),
    ]),
    privateKey: Type.Intersect([
      FilePathSchema,
      Type.Any({
        description:
          'The private key for a certificate stored on the file system of the virtual node that the proxy is running on.',
      }),
    ]),
  },
  {
    ref: 'ListenerTlsFileCertificate',
    description:
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  },
)

export type ListenerTlsFileCertificate = Static<typeof ListenerTlsFileCertificateSchema>

export const SdsSecretNameSchema = Type.String({ ref: 'SdsSecretName' })

export type SdsSecretName = Static<typeof SdsSecretNameSchema>

export const ListenerTlsSdsCertificateSchema = Type.Object(
  {
    secretName: Type.Intersect([
      SdsSecretNameSchema,
      Type.Any({
        description:
          'A reference to an object that represents the name of the secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
      }),
    ]),
  },
  {
    ref: 'ListenerTlsSdsCertificate',
    description:
      'An object that represents the listener\'s Secret Discovery Service certificate. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  },
)

export type ListenerTlsSdsCertificate = Static<typeof ListenerTlsSdsCertificateSchema>

export const ClientTlsCertificateSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Intersect([
        ListenerTlsFileCertificateSchema,
        Type.Any({
          description:
            'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">Transport Layer Security (TLS)</a>.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        ListenerTlsSdsCertificateSchema,
        Type.Any({
          description:
            "A reference to an object that represents a client's TLS Secret Discovery Service certificate.",
        }),
      ]),
    ),
  },
  {
    ref: 'ClientTlsCertificate',
    description: "An object that represents the client's certificate.",
  },
)

export type ClientTlsCertificate = Static<typeof ClientTlsCertificateSchema>

export const CertificateAuthorityArnsSchema = Type.Array(ArnSchema, {
  ref: 'CertificateAuthorityArns',
  minItems: 1,
  maxItems: 3,
})

export type CertificateAuthorityArns = Static<typeof CertificateAuthorityArnsSchema>

export const TlsValidationContextAcmTrustSchema = Type.Object(
  {
    certificateAuthorityArns: Type.Intersect([
      CertificateAuthorityArnsSchema,
      Type.Any({ description: 'One or more ACM Amazon Resource Name (ARN)s.' }),
    ]),
  },
  {
    ref: 'TlsValidationContextAcmTrust',
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  },
)

export type TlsValidationContextAcmTrust = Static<typeof TlsValidationContextAcmTrustSchema>

export const TlsValidationContextFileTrustSchema = Type.Object(
  {
    certificateChain: Type.Intersect([
      FilePathSchema,
      Type.Any({
        description:
          'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
      }),
    ]),
  },
  {
    ref: 'TlsValidationContextFileTrust',
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  },
)

export type TlsValidationContextFileTrust = Static<typeof TlsValidationContextFileTrustSchema>

export const TlsValidationContextSdsTrustSchema = Type.Object(
  {
    secretName: Type.Intersect([
      SdsSecretNameSchema,
      Type.Any({
        description:
          'A reference to an object that represents the name of the secret for a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
      }),
    ]),
  },
  {
    ref: 'TlsValidationContextSdsTrust',
    description:
      'An object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  },
)

export type TlsValidationContextSdsTrust = Static<typeof TlsValidationContextSdsTrustSchema>

export const TlsValidationContextTrustSchema = Type.Object(
  {
    acm: Type.Optional(
      Type.Intersect([
        TlsValidationContextAcmTrustSchema,
        Type.Any({
          description:
            'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
        }),
      ]),
    ),
    file: Type.Optional(
      Type.Intersect([
        TlsValidationContextFileTrustSchema,
        Type.Any({
          description:
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        TlsValidationContextSdsTrustSchema,
        Type.Any({
          description:
            'A reference to an object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
        }),
      ]),
    ),
  },
  {
    ref: 'TlsValidationContextTrust',
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust.',
  },
)

export type TlsValidationContextTrust = Static<typeof TlsValidationContextTrustSchema>

export const TlsValidationContextSchema = Type.Object(
  {
    subjectAlternativeNames: Type.Optional(
      Type.Intersect([
        SubjectAlternativeNamesSchema,
        Type.Any({
          description:
            "A reference to an object that represents the SANs for a Transport Layer Security (TLS) validation context. If you don't specify SANs on the <i>terminating</i> mesh endpoint, the Envoy proxy for that node doesn't verify the SAN on a peer client certificate. If you don't specify SANs on the <i>originating</i> mesh endpoint, the SAN on the certificate provided by the terminating endpoint must match the mesh endpoint service discovery configuration. Since SPIRE vended certificates have a SPIFFE ID as a name, you must set the SAN since the name doesn't match the service discovery name.",
        }),
      ]),
    ),
    trust: Type.Intersect([
      TlsValidationContextTrustSchema,
      Type.Any({
        description:
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
      }),
    ]),
  },
  {
    ref: 'TlsValidationContext',
    description:
      'An object that represents how the proxy will validate its peer during Transport Layer Security (TLS) negotiation.',
  },
)

export type TlsValidationContext = Static<typeof TlsValidationContextSchema>

export const ClientPolicyTlsSchema = Type.Object(
  {
    certificate: Type.Optional(
      Type.Intersect([
        ClientTlsCertificateSchema,
        Type.Any({
          description: "A reference to an object that represents a client's TLS certificate.",
        }),
      ]),
    ),
    enforce: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
        }),
      ]),
    ),
    ports: Type.Optional(
      Type.Intersect([
        PortSetSchema,
        Type.Any({ description: 'One or more ports that the policy is enforced for.' }),
      ]),
    ),
    validation: Type.Intersect([
      TlsValidationContextSchema,
      Type.Any({
        description: 'A reference to an object that represents a TLS validation context.',
      }),
    ]),
  },
  {
    ref: 'ClientPolicyTls',
    description:
      'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
  },
)

export type ClientPolicyTls = Static<typeof ClientPolicyTlsSchema>

export const ClientPolicySchema = Type.Object(
  {
    tls: Type.Optional(
      Type.Intersect([
        ClientPolicyTlsSchema,
        Type.Any({
          description:
            'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
        }),
      ]),
    ),
  },
  { ref: 'ClientPolicy', description: 'An object that represents a client policy.' },
)

export type ClientPolicy = Static<typeof ClientPolicySchema>

export const BackendDefaultsSchema = Type.Object(
  {
    clientPolicy: Type.Optional(
      Type.Intersect([
        ClientPolicySchema,
        Type.Any({ description: 'A reference to an object that represents a client policy.' }),
      ]),
    ),
  },
  {
    ref: 'BackendDefaults',
    description: 'An object that represents the default properties for a backend.',
  },
)

export type BackendDefaults = Static<typeof BackendDefaultsSchema>

export const VirtualServiceBackendSchema = Type.Object(
  {
    clientPolicy: Type.Optional(
      Type.Intersect([
        ClientPolicySchema,
        Type.Any({
          description: 'A reference to an object that represents the client policy for a backend.',
        }),
      ]),
    ),
    virtualServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description: 'The name of the virtual service that is acting as a virtual node backend.',
      }),
    ]),
  },
  {
    ref: 'VirtualServiceBackend',
    description: 'An object that represents a virtual service backend for a virtual node.',
  },
)

export type VirtualServiceBackend = Static<typeof VirtualServiceBackendSchema>

export const BackendSchema = Type.Object(
  {
    virtualService: Type.Optional(
      Type.Intersect([
        VirtualServiceBackendSchema,
        Type.Any({ description: 'Specifies a virtual service to use as a backend. ' }),
      ]),
    ),
  },
  {
    ref: 'Backend',
    description:
      'An object that represents the backends that a virtual node is expected to send outbound traffic to.',
  },
)

export type Backend = Static<typeof BackendSchema>

export const BackendsSchema = Type.Array(BackendSchema, { ref: 'Backends' })

export type Backends = Static<typeof BackendsSchema>

export const VirtualNodeGrpcConnectionPoolSchema = Type.Object(
  {
    maxRequests: Type.Intersect([
      MaxRequestsSchema,
      Type.Any({
        description:
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
      }),
    ]),
  },
  {
    ref: 'VirtualNodeGrpcConnectionPool',
    description: 'An object that represents a type of connection pool.',
  },
)

export type VirtualNodeGrpcConnectionPool = Static<typeof VirtualNodeGrpcConnectionPoolSchema>

export const VirtualNodeHttpConnectionPoolSchema = Type.Object(
  {
    maxConnections: Type.Intersect([
      MaxConnectionsSchema,
      Type.Any({
        description:
          'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
      }),
    ]),
    maxPendingRequests: Type.Optional(
      Type.Intersect([
        MaxPendingRequestsSchema,
        Type.Any({
          description:
            'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualNodeHttpConnectionPool',
    description: 'An object that represents a type of connection pool.',
  },
)

export type VirtualNodeHttpConnectionPool = Static<typeof VirtualNodeHttpConnectionPoolSchema>

export const VirtualNodeHttp2ConnectionPoolSchema = Type.Object(
  {
    maxRequests: Type.Intersect([
      MaxRequestsSchema,
      Type.Any({
        description:
          'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
      }),
    ]),
  },
  {
    ref: 'VirtualNodeHttp2ConnectionPool',
    description: 'An object that represents a type of connection pool.',
  },
)

export type VirtualNodeHttp2ConnectionPool = Static<typeof VirtualNodeHttp2ConnectionPoolSchema>

export const VirtualNodeTcpConnectionPoolSchema = Type.Object(
  {
    maxConnections: Type.Intersect([
      MaxConnectionsSchema,
      Type.Any({
        description:
          'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
      }),
    ]),
  },
  {
    ref: 'VirtualNodeTcpConnectionPool',
    description: 'An object that represents a type of connection pool.',
  },
)

export type VirtualNodeTcpConnectionPool = Static<typeof VirtualNodeTcpConnectionPoolSchema>

export const VirtualNodeConnectionPoolSchema = Type.Object(
  {
    grpc: Type.Optional(
      Type.Intersect([
        VirtualNodeGrpcConnectionPoolSchema,
        Type.Any({ description: 'An object that represents a type of connection pool.' }),
      ]),
    ),
    http: Type.Optional(
      Type.Intersect([
        VirtualNodeHttpConnectionPoolSchema,
        Type.Any({ description: 'An object that represents a type of connection pool.' }),
      ]),
    ),
    http2: Type.Optional(
      Type.Intersect([
        VirtualNodeHttp2ConnectionPoolSchema,
        Type.Any({ description: 'An object that represents a type of connection pool.' }),
      ]),
    ),
    tcp: Type.Optional(
      Type.Intersect([
        VirtualNodeTcpConnectionPoolSchema,
        Type.Any({ description: 'An object that represents a type of connection pool.' }),
      ]),
    ),
  },
  {
    ref: 'VirtualNodeConnectionPool',
    description:
      '<p>An object that represents the type of virtual node connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p> <p/>',
  },
)

export type VirtualNodeConnectionPool = Static<typeof VirtualNodeConnectionPoolSchema>

export const HealthCheckThresholdSchema = Type.Integer({
  ref: 'HealthCheckThreshold',
  minimum: 2,
  maximum: 10,
})

export type HealthCheckThreshold = Static<typeof HealthCheckThresholdSchema>

export const HealthCheckIntervalMillisSchema = Type.Integer({
  ref: 'HealthCheckIntervalMillis',
  minimum: 5000,
  maximum: 300000,
})

export type HealthCheckIntervalMillis = Static<typeof HealthCheckIntervalMillisSchema>

export const PortProtocolSchema = Type.Union(
  [Type.Literal('http'), Type.Literal('tcp'), Type.Literal('http2'), Type.Literal('grpc')],
  { ref: 'PortProtocol' },
)

export type PortProtocol = Static<typeof PortProtocolSchema>

export const HealthCheckTimeoutMillisSchema = Type.Integer({
  ref: 'HealthCheckTimeoutMillis',
  minimum: 2000,
  maximum: 60000,
})

export type HealthCheckTimeoutMillis = Static<typeof HealthCheckTimeoutMillisSchema>

export const HealthCheckPolicySchema = Type.Object(
  {
    healthyThreshold: Type.Intersect([
      HealthCheckThresholdSchema,
      Type.Any({
        description:
          'The number of consecutive successful health checks that must occur before declaring listener healthy.',
      }),
    ]),
    intervalMillis: Type.Intersect([
      HealthCheckIntervalMillisSchema,
      Type.Any({
        description: 'The time period in milliseconds between each health check execution.',
      }),
    ]),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
        }),
      ]),
    ),
    port: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
        }),
      ]),
    ),
    protocol: Type.Intersect([
      PortProtocolSchema,
      Type.Any({
        description:
          'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
      }),
    ]),
    timeoutMillis: Type.Intersect([
      HealthCheckTimeoutMillisSchema,
      Type.Any({
        description:
          'The amount of time to wait when receiving a response from the health check, in milliseconds.',
      }),
    ]),
    unhealthyThreshold: Type.Intersect([
      HealthCheckThresholdSchema,
      Type.Any({
        description:
          'The number of consecutive failed health checks that must occur before declaring a virtual node unhealthy. ',
      }),
    ]),
  },
  {
    ref: 'HealthCheckPolicy',
    description: "An object that represents the health check policy for a virtual node's listener.",
  },
)

export type HealthCheckPolicy = Static<typeof HealthCheckPolicySchema>

export const OutlierDetectionMaxEjectionPercentSchema = Type.Integer({
  ref: 'OutlierDetectionMaxEjectionPercent',
  minimum: 0,
  maximum: 100,
})

export type OutlierDetectionMaxEjectionPercent = Static<
  typeof OutlierDetectionMaxEjectionPercentSchema
>

export const OutlierDetectionMaxServerErrorsSchema = Type.Integer({
  ref: 'OutlierDetectionMaxServerErrors',
  minimum: 1,
})

export type OutlierDetectionMaxServerErrors = Static<typeof OutlierDetectionMaxServerErrorsSchema>

export const OutlierDetectionSchema = Type.Object(
  {
    baseEjectionDuration: Type.Intersect([
      DurationSchema,
      Type.Any({ description: 'The base amount of time for which a host is ejected.' }),
    ]),
    interval: Type.Intersect([
      DurationSchema,
      Type.Any({ description: 'The time interval between ejection sweep analysis.' }),
    ]),
    maxEjectionPercent: Type.Intersect([
      OutlierDetectionMaxEjectionPercentSchema,
      Type.Any({
        description:
          'Maximum percentage of hosts in load balancing pool for upstream service that can be ejected. Will eject at least one host regardless of the value.',
      }),
    ]),
    maxServerErrors: Type.Intersect([
      OutlierDetectionMaxServerErrorsSchema,
      Type.Any({
        description: 'Number of consecutive <code>5xx</code> errors required for ejection. ',
      }),
    ]),
  },
  {
    ref: 'OutlierDetection',
    description: "An object that represents the outlier detection for a virtual node's listener.",
  },
)

export type OutlierDetection = Static<typeof OutlierDetectionSchema>

export const PortMappingSchema = Type.Object(
  {
    port: Type.Intersect([
      PortNumberSchema,
      Type.Any({ description: 'The port used for the port mapping.' }),
    ]),
    protocol: Type.Intersect([
      PortProtocolSchema,
      Type.Any({ description: 'The protocol used for the port mapping. Specify one protocol.' }),
    ]),
  },
  { ref: 'PortMapping', description: 'An object that represents a port mapping.' },
)

export type PortMapping = Static<typeof PortMappingSchema>

export const ListenerTimeoutSchema = Type.Object(
  {
    grpc: Type.Optional(
      Type.Intersect([
        GrpcTimeoutSchema,
        Type.Any({ description: 'An object that represents types of timeouts. ' }),
      ]),
    ),
    http: Type.Optional(
      Type.Intersect([
        HttpTimeoutSchema,
        Type.Any({ description: 'An object that represents types of timeouts. ' }),
      ]),
    ),
    http2: Type.Optional(
      Type.Intersect([
        HttpTimeoutSchema,
        Type.Any({ description: 'An object that represents types of timeouts. ' }),
      ]),
    ),
    tcp: Type.Optional(
      Type.Intersect([
        TcpTimeoutSchema,
        Type.Any({ description: 'An object that represents types of timeouts. ' }),
      ]),
    ),
  },
  {
    ref: 'ListenerTimeout',
    description: 'An object that represents timeouts for different protocols.',
  },
)

export type ListenerTimeout = Static<typeof ListenerTimeoutSchema>

export const ListenerTlsAcmCertificateSchema = Type.Object(
  {
    certificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
      }),
    ]),
  },
  {
    ref: 'ListenerTlsAcmCertificate',
    description: 'An object that represents an Certificate Manager certificate.',
  },
)

export type ListenerTlsAcmCertificate = Static<typeof ListenerTlsAcmCertificateSchema>

export const ListenerTlsCertificateSchema = Type.Object(
  {
    acm: Type.Optional(
      Type.Intersect([
        ListenerTlsAcmCertificateSchema,
        Type.Any({
          description:
            'A reference to an object that represents an Certificate Manager certificate.',
        }),
      ]),
    ),
    file: Type.Optional(
      Type.Intersect([
        ListenerTlsFileCertificateSchema,
        Type.Any({
          description: 'A reference to an object that represents a local file certificate.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        ListenerTlsSdsCertificateSchema,
        Type.Any({
          description:
            "A reference to an object that represents a listener's Secret Discovery Service certificate.",
        }),
      ]),
    ),
  },
  {
    ref: 'ListenerTlsCertificate',
    description:
      "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  },
)

export type ListenerTlsCertificate = Static<typeof ListenerTlsCertificateSchema>

export const ListenerTlsModeSchema = Type.Union(
  [Type.Literal('STRICT'), Type.Literal('PERMISSIVE'), Type.Literal('DISABLED')],
  { ref: 'ListenerTlsMode' },
)

export type ListenerTlsMode = Static<typeof ListenerTlsModeSchema>

export const ListenerTlsValidationContextTrustSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Intersect([
        TlsValidationContextFileTrustSchema,
        Type.Any({
          description:
            'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
        }),
      ]),
    ),
    sds: Type.Optional(
      Type.Intersect([
        TlsValidationContextSdsTrustSchema,
        Type.Any({
          description:
            "A reference to an object that represents a listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
        }),
      ]),
    ),
  },
  {
    ref: 'ListenerTlsValidationContextTrust',
    description:
      "An object that represents a listener's Transport Layer Security (TLS) validation context trust.",
  },
)

export type ListenerTlsValidationContextTrust = Static<
  typeof ListenerTlsValidationContextTrustSchema
>

export const ListenerTlsValidationContextSchema = Type.Object(
  {
    subjectAlternativeNames: Type.Optional(
      Type.Intersect([
        SubjectAlternativeNamesSchema,
        Type.Any({
          description:
            "A reference to an object that represents the SANs for a listener's Transport Layer Security (TLS) validation context.",
        }),
      ]),
    ),
    trust: Type.Intersect([
      ListenerTlsValidationContextTrustSchema,
      Type.Any({
        description:
          'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
      }),
    ]),
  },
  {
    ref: 'ListenerTlsValidationContext',
    description:
      "An object that represents a listener's Transport Layer Security (TLS) validation context.",
  },
)

export type ListenerTlsValidationContext = Static<typeof ListenerTlsValidationContextSchema>

export const ListenerTlsSchema = Type.Object(
  {
    certificate: Type.Intersect([
      ListenerTlsCertificateSchema,
      Type.Any({
        description:
          "A reference to an object that represents a listener's Transport Layer Security (TLS) certificate.",
      }),
    ]),
    mode: Type.Intersect([
      ListenerTlsModeSchema,
      Type.Any({
        description:
          '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
      }),
    ]),
    validation: Type.Optional(
      Type.Intersect([
        ListenerTlsValidationContextSchema,
        Type.Any({
          description:
            "A reference to an object that represents a listener's Transport Layer Security (TLS) validation context.",
        }),
      ]),
    ),
  },
  {
    ref: 'ListenerTls',
    description:
      'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  },
)

export type ListenerTls = Static<typeof ListenerTlsSchema>

export const ListenerSchema = Type.Object(
  {
    connectionPool: Type.Optional(
      Type.Intersect([
        VirtualNodeConnectionPoolSchema,
        Type.Any({ description: 'The connection pool information for the listener.' }),
      ]),
    ),
    healthCheck: Type.Optional(
      Type.Intersect([
        HealthCheckPolicySchema,
        Type.Any({ description: 'The health check information for the listener.' }),
      ]),
    ),
    outlierDetection: Type.Optional(
      Type.Intersect([
        OutlierDetectionSchema,
        Type.Any({ description: 'The outlier detection information for the listener.' }),
      ]),
    ),
    portMapping: Type.Intersect([
      PortMappingSchema,
      Type.Any({ description: 'The port mapping information for the listener.' }),
    ]),
    timeout: Type.Optional(
      Type.Intersect([
        ListenerTimeoutSchema,
        Type.Any({ description: 'An object that represents timeouts for different protocols.' }),
      ]),
    ),
    tls: Type.Optional(
      Type.Intersect([
        ListenerTlsSchema,
        Type.Any({
          description:
            'A reference to an object that represents the Transport Layer Security (TLS) properties for a listener.',
        }),
      ]),
    ),
  },
  { ref: 'Listener', description: 'An object that represents a listener for a virtual node.' },
)

export type Listener = Static<typeof ListenerSchema>

export const ListenersSchema = Type.Array(ListenerSchema, { ref: 'Listeners' })

export type Listeners = Static<typeof ListenersSchema>

export const FileAccessLogSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        LoggingFormatSchema,
        Type.Any({
          description:
            'The specified format for the logs. The format is either <code>json_format</code> or <code>text_format</code>.',
        }),
      ]),
    ),
    path: Type.Intersect([
      FilePathSchema,
      Type.Any({
        description:
          "<p>The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.</p> <pre><code> &lt;note&gt; &lt;p&gt;The Envoy process must have write permissions to the path that you specify here. Otherwise, Envoy fails to bootstrap properly.&lt;/p&gt; &lt;/note&gt; </code></pre>",
      }),
    ]),
  },
  { ref: 'FileAccessLog', description: 'An object that represents an access log file.' },
)

export type FileAccessLog = Static<typeof FileAccessLogSchema>

export const AccessLogSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Intersect([
        FileAccessLogSchema,
        Type.Any({ description: 'The file object to send virtual node access logs to.' }),
      ]),
    ),
  },
  {
    ref: 'AccessLog',
    description: 'An object that represents the access logging information for a virtual node.',
  },
)

export type AccessLog = Static<typeof AccessLogSchema>

export const LoggingSchema = Type.Object(
  {
    accessLog: Type.Optional(
      Type.Intersect([
        AccessLogSchema,
        Type.Any({ description: 'The access log configuration for a virtual node.' }),
      ]),
    ),
  },
  {
    ref: 'Logging',
    description: 'An object that represents the logging information for a virtual node.',
  },
)

export type Logging = Static<typeof LoggingSchema>

export const AwsCloudMapInstanceAttributeKeySchema = Type.String({
  ref: 'AwsCloudMapInstanceAttributeKey',
  pattern: '^[a-zA-Z0-9!-~]+$',
  minLength: 1,
  maxLength: 255,
})

export type AwsCloudMapInstanceAttributeKey = Static<typeof AwsCloudMapInstanceAttributeKeySchema>

export const AwsCloudMapInstanceAttributeValueSchema = Type.String({
  ref: 'AwsCloudMapInstanceAttributeValue',
  pattern: '^([a-zA-Z0-9!-~][  a-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$',
  minLength: 1,
  maxLength: 1024,
})

export type AwsCloudMapInstanceAttributeValue = Static<
  typeof AwsCloudMapInstanceAttributeValueSchema
>

export const AwsCloudMapInstanceAttributeSchema = Type.Object(
  {
    key: Type.Intersect([
      AwsCloudMapInstanceAttributeKeySchema,
      Type.Any({
        description:
          'The name of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
      }),
    ]),
    value: Type.Intersect([
      AwsCloudMapInstanceAttributeValueSchema,
      Type.Any({
        description:
          'The value of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
      }),
    ]),
  },
  {
    ref: 'AwsCloudMapInstanceAttribute',
    description:
      '<p>An object that represents the Cloud Map attribute information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  },
)

export type AwsCloudMapInstanceAttribute = Static<typeof AwsCloudMapInstanceAttributeSchema>

export const AwsCloudMapInstanceAttributesSchema = Type.Array(AwsCloudMapInstanceAttributeSchema, {
  ref: 'AwsCloudMapInstanceAttributes',
})

export type AwsCloudMapInstanceAttributes = Static<typeof AwsCloudMapInstanceAttributesSchema>

export const AwsCloudMapNameSchema = Type.String({
  ref: 'AwsCloudMapName',
  minLength: 1,
  maxLength: 1024,
})

export type AwsCloudMapName = Static<typeof AwsCloudMapNameSchema>

export const AwsCloudMapServiceDiscoverySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        AwsCloudMapInstanceAttributesSchema,
        Type.Any({
          description:
            'A string map that contains attributes with values that you can use to filter instances by any custom attribute that you specified when you registered the instance. Only instances that match all of the specified key/value pairs will be returned.',
        }),
      ]),
    ),
    ipPreference: Type.Optional(
      Type.Intersect([
        IpPreferenceSchema,
        Type.Any({
          description:
            'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
        }),
      ]),
    ),
    namespaceName: Type.Intersect([
      AwsCloudMapNameSchema,
      Type.Any({ description: 'The name of the Cloud Map namespace to use.' }),
    ]),
    serviceName: Type.Intersect([
      AwsCloudMapNameSchema,
      Type.Any({ description: 'The name of the Cloud Map service to use.' }),
    ]),
  },
  {
    ref: 'AwsCloudMapServiceDiscovery',
    description:
      '<p>An object that represents the Cloud Map service discovery information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  },
)

export type AwsCloudMapServiceDiscovery = Static<typeof AwsCloudMapServiceDiscoverySchema>

export const HostnameSchema = Type.String({ ref: 'Hostname' })

export type Hostname = Static<typeof HostnameSchema>

export const DnsResponseTypeSchema = Type.Union(
  [Type.Literal('LOADBALANCER'), Type.Literal('ENDPOINTS')],
  { ref: 'DnsResponseType' },
)

export type DnsResponseType = Static<typeof DnsResponseTypeSchema>

export const DnsServiceDiscoverySchema = Type.Object(
  {
    hostname: Type.Intersect([
      HostnameSchema,
      Type.Any({
        description: 'Specifies the DNS service discovery hostname for the virtual node. ',
      }),
    ]),
    ipPreference: Type.Optional(
      Type.Intersect([
        IpPreferenceSchema,
        Type.Any({
          description:
            'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
        }),
      ]),
    ),
    responseType: Type.Optional(
      Type.Intersect([
        DnsResponseTypeSchema,
        Type.Any({ description: 'Specifies the DNS response type for the virtual node.' }),
      ]),
    ),
  },
  {
    ref: 'DnsServiceDiscovery',
    description:
      'An object that represents the DNS service discovery information for your virtual node.',
  },
)

export type DnsServiceDiscovery = Static<typeof DnsServiceDiscoverySchema>

export const ServiceDiscoverySchema = Type.Object(
  {
    awsCloudMap: Type.Optional(
      Type.Intersect([
        AwsCloudMapServiceDiscoverySchema,
        Type.Any({ description: 'Specifies any Cloud Map information for the virtual node.' }),
      ]),
    ),
    dns: Type.Optional(
      Type.Intersect([
        DnsServiceDiscoverySchema,
        Type.Any({ description: 'Specifies the DNS information for the virtual node.' }),
      ]),
    ),
  },
  {
    ref: 'ServiceDiscovery',
    description: 'An object that represents the service discovery information for a virtual node.',
  },
)

export type ServiceDiscovery = Static<typeof ServiceDiscoverySchema>

export const VirtualNodeSpecSchema = Type.Object(
  {
    backendDefaults: Type.Optional(
      Type.Intersect([
        BackendDefaultsSchema,
        Type.Any({
          description: 'A reference to an object that represents the defaults for backends.',
        }),
      ]),
    ),
    backends: Type.Optional(
      Type.Intersect([
        BackendsSchema,
        Type.Any({
          description:
            'The backends that the virtual node is expected to send outbound traffic to.',
        }),
      ]),
    ),
    listeners: Type.Optional(
      Type.Intersect([
        ListenersSchema,
        Type.Any({
          description:
            'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
        }),
      ]),
    ),
    logging: Type.Optional(
      Type.Intersect([
        LoggingSchema,
        Type.Any({
          description: 'The inbound and outbound access logging information for the virtual node.',
        }),
      ]),
    ),
    serviceDiscovery: Type.Optional(
      Type.Intersect([
        ServiceDiscoverySchema,
        Type.Any({
          description:
            'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualNodeSpec',
    description: 'An object that represents the specification of a virtual node.',
  },
)

export type VirtualNodeSpec = Static<typeof VirtualNodeSpecSchema>

export const VirtualNodeStatusCodeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
  { ref: 'VirtualNodeStatusCode' },
)

export type VirtualNodeStatusCode = Static<typeof VirtualNodeStatusCodeSchema>

export const VirtualNodeStatusSchema = Type.Object(
  {
    status: Type.Intersect([
      VirtualNodeStatusCodeSchema,
      Type.Any({ description: 'The current status of the virtual node.' }),
    ]),
  },
  {
    ref: 'VirtualNodeStatus',
    description: 'An object that represents the current status of the virtual node.',
  },
)

export type VirtualNodeStatus = Static<typeof VirtualNodeStatusSchema>

export const VirtualNodeDataSchema = Type.Object(
  {
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the virtual node resides in.' }),
    ]),
    metadata: Type.Intersect([
      ResourceMetadataSchema,
      Type.Any({ description: 'The associated metadata for the virtual node.' }),
    ]),
    spec: Type.Intersect([
      VirtualNodeSpecSchema,
      Type.Any({ description: 'The specifications of the virtual node.' }),
    ]),
    status: Type.Intersect([
      VirtualNodeStatusSchema,
      Type.Any({ description: 'The current status for the virtual node.' }),
    ]),
    virtualNodeName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the virtual node.' }),
    ]),
  },
  {
    ref: 'VirtualNodeData',
    description: 'An object that represents a virtual node returned by a describe operation.',
  },
)

export type VirtualNodeData = Static<typeof VirtualNodeDataSchema>

export const CreateVirtualNodeOutputSchema = Type.Object(
  {
    virtualNode: Type.Intersect([
      VirtualNodeDataSchema,
      Type.Any({
        description: 'The full description of your virtual node following the create call.',
      }),
    ]),
  },
  { ref: 'CreateVirtualNodeOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateVirtualNodeOutput = Static<typeof CreateVirtualNodeOutputSchema>

export const VirtualRouterListenerSchema = Type.Object(
  { portMapping: PortMappingSchema },
  {
    ref: 'VirtualRouterListener',
    description: 'An object that represents a virtual router listener.',
  },
)

export type VirtualRouterListener = Static<typeof VirtualRouterListenerSchema>

export const VirtualRouterListenersSchema = Type.Array(VirtualRouterListenerSchema, {
  ref: 'VirtualRouterListeners',
})

export type VirtualRouterListeners = Static<typeof VirtualRouterListenersSchema>

export const VirtualRouterSpecSchema = Type.Object(
  {
    listeners: Type.Optional(
      Type.Intersect([
        VirtualRouterListenersSchema,
        Type.Any({
          description:
            'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualRouterSpec',
    description: 'An object that represents the specification of a virtual router.',
  },
)

export type VirtualRouterSpec = Static<typeof VirtualRouterSpecSchema>

export const VirtualRouterStatusCodeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
  { ref: 'VirtualRouterStatusCode' },
)

export type VirtualRouterStatusCode = Static<typeof VirtualRouterStatusCodeSchema>

export const VirtualRouterStatusSchema = Type.Object(
  {
    status: Type.Intersect([
      VirtualRouterStatusCodeSchema,
      Type.Any({ description: 'The current status of the virtual router.' }),
    ]),
  },
  {
    ref: 'VirtualRouterStatus',
    description: 'An object that represents the status of a virtual router. ',
  },
)

export type VirtualRouterStatus = Static<typeof VirtualRouterStatusSchema>

export const VirtualRouterDataSchema = Type.Object(
  {
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the virtual router resides in.' }),
    ]),
    metadata: Type.Intersect([
      ResourceMetadataSchema,
      Type.Any({ description: 'The associated metadata for the virtual router.' }),
    ]),
    spec: Type.Intersect([
      VirtualRouterSpecSchema,
      Type.Any({ description: 'The specifications of the virtual router.' }),
    ]),
    status: Type.Intersect([
      VirtualRouterStatusSchema,
      Type.Any({ description: 'The current status of the virtual router.' }),
    ]),
    virtualRouterName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the virtual router.' }),
    ]),
  },
  {
    ref: 'VirtualRouterData',
    description: 'An object that represents a virtual router returned by a describe operation.',
  },
)

export type VirtualRouterData = Static<typeof VirtualRouterDataSchema>

export const CreateVirtualRouterOutputSchema = Type.Object(
  {
    virtualRouter: Type.Intersect([
      VirtualRouterDataSchema,
      Type.Any({
        description: 'The full description of your virtual router following the create call.',
      }),
    ]),
  },
  { ref: 'CreateVirtualRouterOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateVirtualRouterOutput = Static<typeof CreateVirtualRouterOutputSchema>

export const VirtualNodeServiceProviderSchema = Type.Object(
  {
    virtualNodeName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the virtual node that is acting as a service provider.',
      }),
    ]),
  },
  {
    ref: 'VirtualNodeServiceProvider',
    description: 'An object that represents a virtual node service provider.',
  },
)

export type VirtualNodeServiceProvider = Static<typeof VirtualNodeServiceProviderSchema>

export const VirtualRouterServiceProviderSchema = Type.Object(
  {
    virtualRouterName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the virtual router that is acting as a service provider.',
      }),
    ]),
  },
  {
    ref: 'VirtualRouterServiceProvider',
    description: 'An object that represents a virtual node service provider.',
  },
)

export type VirtualRouterServiceProvider = Static<typeof VirtualRouterServiceProviderSchema>

export const VirtualServiceProviderSchema = Type.Object(
  {
    virtualNode: Type.Optional(
      Type.Intersect([
        VirtualNodeServiceProviderSchema,
        Type.Any({ description: 'The virtual node associated with a virtual service.' }),
      ]),
    ),
    virtualRouter: Type.Optional(
      Type.Intersect([
        VirtualRouterServiceProviderSchema,
        Type.Any({ description: 'The virtual router associated with a virtual service.' }),
      ]),
    ),
  },
  {
    ref: 'VirtualServiceProvider',
    description: 'An object that represents the provider for a virtual service.',
  },
)

export type VirtualServiceProvider = Static<typeof VirtualServiceProviderSchema>

export const VirtualServiceSpecSchema = Type.Object(
  {
    provider: Type.Optional(
      Type.Intersect([
        VirtualServiceProviderSchema,
        Type.Any({
          description:
            'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualServiceSpec',
    description: 'An object that represents the specification of a virtual service.',
  },
)

export type VirtualServiceSpec = Static<typeof VirtualServiceSpecSchema>

export const VirtualServiceStatusCodeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETED')],
  { ref: 'VirtualServiceStatusCode' },
)

export type VirtualServiceStatusCode = Static<typeof VirtualServiceStatusCodeSchema>

export const VirtualServiceStatusSchema = Type.Object(
  {
    status: Type.Intersect([
      VirtualServiceStatusCodeSchema,
      Type.Any({ description: 'The current status of the virtual service.' }),
    ]),
  },
  {
    ref: 'VirtualServiceStatus',
    description: 'An object that represents the status of a virtual service.',
  },
)

export type VirtualServiceStatus = Static<typeof VirtualServiceStatusSchema>

export const VirtualServiceDataSchema = Type.Object(
  {
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service mesh that the virtual service resides in.',
      }),
    ]),
    metadata: ResourceMetadataSchema,
    spec: Type.Intersect([
      VirtualServiceSpecSchema,
      Type.Any({ description: 'The specifications of the virtual service.' }),
    ]),
    status: Type.Intersect([
      VirtualServiceStatusSchema,
      Type.Any({ description: 'The current status of the virtual service.' }),
    ]),
    virtualServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name of the virtual service.' }),
    ]),
  },
  {
    ref: 'VirtualServiceData',
    description: 'An object that represents a virtual service returned by a describe operation.',
  },
)

export type VirtualServiceData = Static<typeof VirtualServiceDataSchema>

export const CreateVirtualServiceOutputSchema = Type.Object(
  {
    virtualService: Type.Intersect([
      VirtualServiceDataSchema,
      Type.Any({
        description: 'The full description of your virtual service following the create call.',
      }),
    ]),
  },
  { ref: 'CreateVirtualServiceOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateVirtualServiceOutput = Static<typeof CreateVirtualServiceOutputSchema>

export const DeleteGatewayRouteOutputSchema = Type.Object(
  {
    gatewayRoute: Type.Intersect([
      GatewayRouteDataSchema,
      Type.Any({ description: 'The gateway route that was deleted.' }),
    ]),
  },
  { ref: 'DeleteGatewayRouteOutput' },
)

export type DeleteGatewayRouteOutput = Static<typeof DeleteGatewayRouteOutputSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DeleteMeshOutputSchema = Type.Object(
  {
    mesh: Type.Intersect([
      MeshDataSchema,
      Type.Any({ description: 'The service mesh that was deleted.' }),
    ]),
  },
  { ref: 'DeleteMeshOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteMeshOutput = Static<typeof DeleteMeshOutputSchema>

export const DeleteRouteOutputSchema = Type.Object(
  {
    route: Type.Intersect([
      RouteDataSchema,
      Type.Any({ description: 'The route that was deleted.' }),
    ]),
  },
  { ref: 'DeleteRouteOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteRouteOutput = Static<typeof DeleteRouteOutputSchema>

export const DeleteVirtualGatewayOutputSchema = Type.Object(
  {
    virtualGateway: Type.Intersect([
      VirtualGatewayDataSchema,
      Type.Any({ description: 'The virtual gateway that was deleted.' }),
    ]),
  },
  { ref: 'DeleteVirtualGatewayOutput' },
)

export type DeleteVirtualGatewayOutput = Static<typeof DeleteVirtualGatewayOutputSchema>

export const DeleteVirtualNodeOutputSchema = Type.Object(
  {
    virtualNode: Type.Intersect([
      VirtualNodeDataSchema,
      Type.Any({ description: 'The virtual node that was deleted.' }),
    ]),
  },
  { ref: 'DeleteVirtualNodeOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteVirtualNodeOutput = Static<typeof DeleteVirtualNodeOutputSchema>

export const DeleteVirtualRouterOutputSchema = Type.Object(
  {
    virtualRouter: Type.Intersect([
      VirtualRouterDataSchema,
      Type.Any({ description: 'The virtual router that was deleted.' }),
    ]),
  },
  { ref: 'DeleteVirtualRouterOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteVirtualRouterOutput = Static<typeof DeleteVirtualRouterOutputSchema>

export const DeleteVirtualServiceOutputSchema = Type.Object(
  {
    virtualService: Type.Intersect([
      VirtualServiceDataSchema,
      Type.Any({ description: 'The virtual service that was deleted.' }),
    ]),
  },
  { ref: 'DeleteVirtualServiceOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteVirtualServiceOutput = Static<typeof DeleteVirtualServiceOutputSchema>

export const DescribeGatewayRouteOutputSchema = Type.Object(
  {
    gatewayRoute: Type.Intersect([
      GatewayRouteDataSchema,
      Type.Any({ description: 'The full description of your gateway route.' }),
    ]),
  },
  { ref: 'DescribeGatewayRouteOutput' },
)

export type DescribeGatewayRouteOutput = Static<typeof DescribeGatewayRouteOutputSchema>

export const DescribeMeshOutputSchema = Type.Object(
  {
    mesh: Type.Intersect([
      MeshDataSchema,
      Type.Any({ description: 'The full description of your service mesh.' }),
    ]),
  },
  { ref: 'DescribeMeshOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeMeshOutput = Static<typeof DescribeMeshOutputSchema>

export const DescribeRouteOutputSchema = Type.Object(
  {
    route: Type.Intersect([
      RouteDataSchema,
      Type.Any({ description: 'The full description of your route.' }),
    ]),
  },
  { ref: 'DescribeRouteOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeRouteOutput = Static<typeof DescribeRouteOutputSchema>

export const DescribeVirtualGatewayOutputSchema = Type.Object(
  {
    virtualGateway: Type.Intersect([
      VirtualGatewayDataSchema,
      Type.Any({ description: 'The full description of your virtual gateway.' }),
    ]),
  },
  { ref: 'DescribeVirtualGatewayOutput' },
)

export type DescribeVirtualGatewayOutput = Static<typeof DescribeVirtualGatewayOutputSchema>

export const DescribeVirtualNodeOutputSchema = Type.Object(
  {
    virtualNode: Type.Intersect([
      VirtualNodeDataSchema,
      Type.Any({ description: 'The full description of your virtual node.' }),
    ]),
  },
  { ref: 'DescribeVirtualNodeOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeVirtualNodeOutput = Static<typeof DescribeVirtualNodeOutputSchema>

export const DescribeVirtualRouterOutputSchema = Type.Object(
  {
    virtualRouter: Type.Intersect([
      VirtualRouterDataSchema,
      Type.Any({ description: 'The full description of your virtual router.' }),
    ]),
  },
  { ref: 'DescribeVirtualRouterOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeVirtualRouterOutput = Static<typeof DescribeVirtualRouterOutputSchema>

export const DescribeVirtualServiceOutputSchema = Type.Object(
  {
    virtualService: Type.Intersect([
      VirtualServiceDataSchema,
      Type.Any({ description: 'The full description of your virtual service.' }),
    ]),
  },
  { ref: 'DescribeVirtualServiceOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeVirtualServiceOutput = Static<typeof DescribeVirtualServiceOutputSchema>

export const GatewayRouteRefSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) for the gateway route.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    gatewayRouteName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the gateway route.' }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the resource resides in. ' }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
    virtualGatewayName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The virtual gateway that the gateway route is associated with.' }),
    ]),
  },
  {
    ref: 'GatewayRouteRef',
    description: 'An object that represents a gateway route returned by a list operation.',
  },
)

export type GatewayRouteRef = Static<typeof GatewayRouteRefSchema>

export const GatewayRouteListSchema = Type.Array(GatewayRouteRefSchema, { ref: 'GatewayRouteList' })

export type GatewayRouteList = Static<typeof GatewayRouteListSchema>

export const ListGatewayRoutesOutputSchema = Type.Object(
  {
    gatewayRoutes: Type.Intersect([
      GatewayRouteListSchema,
      Type.Any({
        description:
          'The list of existing gateway routes for the specified service mesh and virtual gateway.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListGatewayRoutes</code> request. When the results of a <code>ListGatewayRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListGatewayRoutesOutput' },
)

export type ListGatewayRoutesOutput = Static<typeof ListGatewayRoutesOutputSchema>

export const MeshRefSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) of the service mesh.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh.' }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
  },
  {
    ref: 'MeshRef',
    description: 'An object that represents a service mesh returned by a list operation.',
  },
)

export type MeshRef = Static<typeof MeshRefSchema>

export const MeshListSchema = Type.Array(MeshRefSchema, { ref: 'MeshList' })

export type MeshList = Static<typeof MeshListSchema>

export const ListMeshesOutputSchema = Type.Object(
  {
    meshes: Type.Intersect([
      MeshListSchema,
      Type.Any({ description: 'The list of existing service meshes.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListMeshes</code> request. When the results of a <code>ListMeshes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListMeshesOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListMeshesOutput = Static<typeof ListMeshesOutputSchema>

export const RouteRefSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) for the route.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the route resides in.' }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    routeName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the route.' }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
    virtualRouterName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The virtual router that the route is associated with.' }),
    ]),
  },
  {
    ref: 'RouteRef',
    description: 'An object that represents a route returned by a list operation.',
  },
)

export type RouteRef = Static<typeof RouteRefSchema>

export const RouteListSchema = Type.Array(RouteRefSchema, { ref: 'RouteList' })

export type RouteList = Static<typeof RouteListSchema>

export const ListRoutesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListRoutes</code> request. When the results of a <code>ListRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    routes: Type.Intersect([
      RouteListSchema,
      Type.Any({
        description:
          'The list of existing routes for the specified service mesh and virtual router.',
      }),
    ]),
  },
  { ref: 'ListRoutesOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListRoutesOutput = Static<typeof ListRoutesOutputSchema>

export const TagListSchema = Type.Array(TagRefSchema, { ref: 'TagList', minItems: 0, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListTagsForResource</code> request. When the results of a <code>ListTagsForResource</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    tags: Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the resource.' })]),
  },
  { ref: 'ListTagsForResourceOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const VirtualGatewayRefSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) for the resource.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the resource resides in.' }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
    virtualGatewayName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the resource.' }),
    ]),
  },
  {
    ref: 'VirtualGatewayRef',
    description: 'An object that represents a virtual gateway returned by a list operation.',
  },
)

export type VirtualGatewayRef = Static<typeof VirtualGatewayRefSchema>

export const VirtualGatewayListSchema = Type.Array(VirtualGatewayRefSchema, {
  ref: 'VirtualGatewayList',
})

export type VirtualGatewayList = Static<typeof VirtualGatewayListSchema>

export const ListVirtualGatewaysOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListVirtualGateways</code> request. When the results of a <code>ListVirtualGateways</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    virtualGateways: Type.Intersect([
      VirtualGatewayListSchema,
      Type.Any({
        description: 'The list of existing virtual gateways for the specified service mesh.',
      }),
    ]),
  },
  { ref: 'ListVirtualGatewaysOutput' },
)

export type ListVirtualGatewaysOutput = Static<typeof ListVirtualGatewaysOutputSchema>

export const VirtualNodeRefSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) for the virtual node.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the virtual node resides in.' }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
    virtualNodeName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the virtual node.' }),
    ]),
  },
  {
    ref: 'VirtualNodeRef',
    description: 'An object that represents a virtual node returned by a list operation.',
  },
)

export type VirtualNodeRef = Static<typeof VirtualNodeRefSchema>

export const VirtualNodeListSchema = Type.Array(VirtualNodeRefSchema, { ref: 'VirtualNodeList' })

export type VirtualNodeList = Static<typeof VirtualNodeListSchema>

export const ListVirtualNodesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListVirtualNodes</code> request. When the results of a <code>ListVirtualNodes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    virtualNodes: Type.Intersect([
      VirtualNodeListSchema,
      Type.Any({
        description: 'The list of existing virtual nodes for the specified service mesh.',
      }),
    ]),
  },
  { ref: 'ListVirtualNodesOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListVirtualNodesOutput = Static<typeof ListVirtualNodesOutputSchema>

export const VirtualRouterRefSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) for the virtual router.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service mesh that the virtual router resides in.' }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
    virtualRouterName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the virtual router.' }),
    ]),
  },
  {
    ref: 'VirtualRouterRef',
    description: 'An object that represents a virtual router returned by a list operation.',
  },
)

export type VirtualRouterRef = Static<typeof VirtualRouterRefSchema>

export const VirtualRouterListSchema = Type.Array(VirtualRouterRefSchema, {
  ref: 'VirtualRouterList',
})

export type VirtualRouterList = Static<typeof VirtualRouterListSchema>

export const ListVirtualRoutersOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListVirtualRouters</code> request. When the results of a <code>ListVirtualRouters</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    virtualRouters: Type.Intersect([
      VirtualRouterListSchema,
      Type.Any({
        description: 'The list of existing virtual routers for the specified service mesh.',
      }),
    ]),
  },
  { ref: 'ListVirtualRoutersOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListVirtualRoutersOutput = Static<typeof ListVirtualRoutersOutputSchema>

export const VirtualServiceRefSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The full Amazon Resource Name (ARN) for the virtual service.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was created.',
      }),
    ]),
    lastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The Unix epoch timestamp in seconds for when the resource was last updated.',
      }),
    ]),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service mesh that the virtual service resides in.',
      }),
    ]),
    meshOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    resourceOwner: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
      }),
    ]),
    version: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
      }),
    ]),
    virtualServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name of the virtual service.' }),
    ]),
  },
  {
    ref: 'VirtualServiceRef',
    description: 'An object that represents a virtual service returned by a list operation.',
  },
)

export type VirtualServiceRef = Static<typeof VirtualServiceRefSchema>

export const VirtualServiceListSchema = Type.Array(VirtualServiceRefSchema, {
  ref: 'VirtualServiceList',
})

export type VirtualServiceList = Static<typeof VirtualServiceListSchema>

export const ListVirtualServicesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListVirtualServices</code> request. When the results of a <code>ListVirtualServices</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    virtualServices: Type.Intersect([
      VirtualServiceListSchema,
      Type.Any({
        description: 'The list of existing virtual services for the specified service mesh.',
      }),
    ]),
  },
  { ref: 'ListVirtualServicesOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListVirtualServicesOutput = Static<typeof ListVirtualServicesOutputSchema>

export const TagResourceOutputSchema = Type.Object(
  {},
  { ref: 'TagResourceOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UntagResourceOutputSchema = Type.Object(
  {},
  { ref: 'UntagResourceOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const UpdateGatewayRouteOutputSchema = Type.Object(
  {
    gatewayRoute: Type.Intersect([
      GatewayRouteDataSchema,
      Type.Any({ description: 'A full description of the gateway route that was updated.' }),
    ]),
  },
  { ref: 'UpdateGatewayRouteOutput' },
)

export type UpdateGatewayRouteOutput = Static<typeof UpdateGatewayRouteOutputSchema>

export const UpdateMeshOutputSchema = Type.Object(
  { mesh: MeshDataSchema },
  { ref: 'UpdateMeshOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateMeshOutput = Static<typeof UpdateMeshOutputSchema>

export const UpdateRouteOutputSchema = Type.Object(
  {
    route: Type.Intersect([
      RouteDataSchema,
      Type.Any({ description: 'A full description of the route that was updated.' }),
    ]),
  },
  { ref: 'UpdateRouteOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateRouteOutput = Static<typeof UpdateRouteOutputSchema>

export const UpdateVirtualGatewayOutputSchema = Type.Object(
  {
    virtualGateway: Type.Intersect([
      VirtualGatewayDataSchema,
      Type.Any({ description: 'A full description of the virtual gateway that was updated.' }),
    ]),
  },
  { ref: 'UpdateVirtualGatewayOutput' },
)

export type UpdateVirtualGatewayOutput = Static<typeof UpdateVirtualGatewayOutputSchema>

export const UpdateVirtualNodeOutputSchema = Type.Object(
  {
    virtualNode: Type.Intersect([
      VirtualNodeDataSchema,
      Type.Any({ description: 'A full description of the virtual node that was updated.' }),
    ]),
  },
  { ref: 'UpdateVirtualNodeOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateVirtualNodeOutput = Static<typeof UpdateVirtualNodeOutputSchema>

export const UpdateVirtualRouterOutputSchema = Type.Object(
  {
    virtualRouter: Type.Intersect([
      VirtualRouterDataSchema,
      Type.Any({ description: 'A full description of the virtual router that was updated.' }),
    ]),
  },
  { ref: 'UpdateVirtualRouterOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateVirtualRouterOutput = Static<typeof UpdateVirtualRouterOutputSchema>

export const UpdateVirtualServiceOutputSchema = Type.Object(
  {
    virtualService: Type.Intersect([
      VirtualServiceDataSchema,
      Type.Any({ description: 'A full description of the virtual service that was updated.' }),
    ]),
  },
  { ref: 'UpdateVirtualServiceOutput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateVirtualServiceOutput = Static<typeof UpdateVirtualServiceOutputSchema>

export const CreateGatewayRouteInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    gatewayRouteName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name to use for the gateway route.' }),
    ]),
    spec: Type.Intersect([
      GatewayRouteSpecSchema,
      Type.Any({ description: 'The gateway route specification to apply.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGatewayRouteInput' },
)

export type CreateGatewayRouteInput = Static<typeof CreateGatewayRouteInputSchema>

export const CreateMeshInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    meshName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name to use for the service mesh.' }),
    ]),
    spec: Type.Optional(
      Type.Intersect([
        MeshSpecSchema,
        Type.Any({ description: 'The service mesh specification to apply.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateMeshInput = Static<typeof CreateMeshInputSchema>

export const CreateRouteInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    routeName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name to use for the route.' }),
    ]),
    spec: Type.Intersect([
      RouteSpecSchema,
      Type.Any({ description: 'The route specification to apply.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateRouteInput = Static<typeof CreateRouteInputSchema>

export const CreateVirtualGatewayInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualGatewaySpecSchema,
      Type.Any({ description: 'The virtual gateway specification to apply.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
    virtualGatewayName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name to use for the virtual gateway.' }),
    ]),
  },
  { ref: 'CreateVirtualGatewayInput' },
)

export type CreateVirtualGatewayInput = Static<typeof CreateVirtualGatewayInputSchema>

export const CreateVirtualNodeInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualNodeSpecSchema,
      Type.Any({ description: 'The virtual node specification to apply.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
    virtualNodeName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name to use for the virtual node.' }),
    ]),
  },
  { ref: 'CreateVirtualNodeInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateVirtualNodeInput = Static<typeof CreateVirtualNodeInputSchema>

export const CreateVirtualRouterInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualRouterSpecSchema,
      Type.Any({ description: 'The virtual router specification to apply.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
    virtualRouterName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name to use for the virtual router.' }),
    ]),
  },
  { ref: 'CreateVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateVirtualRouterInput = Static<typeof CreateVirtualRouterInputSchema>

export const CreateVirtualServiceInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualServiceSpecSchema,
      Type.Any({ description: 'The virtual service specification to apply.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
    virtualServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name to use for the virtual service.' }),
    ]),
  },
  { ref: 'CreateVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type CreateVirtualServiceInput = Static<typeof CreateVirtualServiceInputSchema>

export const DeleteGatewayRouteInputSchema = Type.Object({}, { ref: 'DeleteGatewayRouteInput' })

export type DeleteGatewayRouteInput = Static<typeof DeleteGatewayRouteInputSchema>

export const DeleteMeshInputSchema = Type.Object(
  {},
  { ref: 'DeleteMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteMeshInput = Static<typeof DeleteMeshInputSchema>

export const DeleteRouteInputSchema = Type.Object(
  {},
  { ref: 'DeleteRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteRouteInput = Static<typeof DeleteRouteInputSchema>

export const DeleteVirtualGatewayInputSchema = Type.Object({}, { ref: 'DeleteVirtualGatewayInput' })

export type DeleteVirtualGatewayInput = Static<typeof DeleteVirtualGatewayInputSchema>

export const DeleteVirtualNodeInputSchema = Type.Object(
  {},
  { ref: 'DeleteVirtualNodeInput', description: 'Deletes a virtual node input.' },
)

export type DeleteVirtualNodeInput = Static<typeof DeleteVirtualNodeInputSchema>

export const DeleteVirtualRouterInputSchema = Type.Object(
  {},
  { ref: 'DeleteVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteVirtualRouterInput = Static<typeof DeleteVirtualRouterInputSchema>

export const DeleteVirtualServiceInputSchema = Type.Object(
  {},
  { ref: 'DeleteVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DeleteVirtualServiceInput = Static<typeof DeleteVirtualServiceInputSchema>

export const DescribeGatewayRouteInputSchema = Type.Object({}, { ref: 'DescribeGatewayRouteInput' })

export type DescribeGatewayRouteInput = Static<typeof DescribeGatewayRouteInputSchema>

export const DescribeMeshInputSchema = Type.Object(
  {},
  { ref: 'DescribeMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeMeshInput = Static<typeof DescribeMeshInputSchema>

export const DescribeRouteInputSchema = Type.Object(
  {},
  { ref: 'DescribeRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeRouteInput = Static<typeof DescribeRouteInputSchema>

export const DescribeVirtualGatewayInputSchema = Type.Object(
  {},
  { ref: 'DescribeVirtualGatewayInput' },
)

export type DescribeVirtualGatewayInput = Static<typeof DescribeVirtualGatewayInputSchema>

export const DescribeVirtualNodeInputSchema = Type.Object(
  {},
  { ref: 'DescribeVirtualNodeInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeVirtualNodeInput = Static<typeof DescribeVirtualNodeInputSchema>

export const DescribeVirtualRouterInputSchema = Type.Object(
  {},
  { ref: 'DescribeVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeVirtualRouterInput = Static<typeof DescribeVirtualRouterInputSchema>

export const DescribeVirtualServiceInputSchema = Type.Object(
  {},
  { ref: 'DescribeVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type DescribeVirtualServiceInput = Static<typeof DescribeVirtualServiceInputSchema>

export const ListGatewayRoutesLimitSchema = Type.Integer({
  ref: 'ListGatewayRoutesLimit',
  minimum: 1,
  maximum: 100,
})

export type ListGatewayRoutesLimit = Static<typeof ListGatewayRoutesLimitSchema>

export const ListGatewayRoutesInputSchema = Type.Object({}, { ref: 'ListGatewayRoutesInput' })

export type ListGatewayRoutesInput = Static<typeof ListGatewayRoutesInputSchema>

export const ListMeshesLimitSchema = Type.Integer({
  ref: 'ListMeshesLimit',
  minimum: 1,
  maximum: 100,
})

export type ListMeshesLimit = Static<typeof ListMeshesLimitSchema>

export const ListMeshesInputSchema = Type.Object(
  {},
  { ref: 'ListMeshesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListMeshesInput = Static<typeof ListMeshesInputSchema>

export const ListRoutesLimitSchema = Type.Integer({
  ref: 'ListRoutesLimit',
  minimum: 1,
  maximum: 100,
})

export type ListRoutesLimit = Static<typeof ListRoutesLimitSchema>

export const ListRoutesInputSchema = Type.Object(
  {},
  { ref: 'ListRoutesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListRoutesInput = Static<typeof ListRoutesInputSchema>

export const TagsLimitSchema = Type.Integer({ ref: 'TagsLimit', minimum: 1, maximum: 50 })

export type TagsLimit = Static<typeof TagsLimitSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ListVirtualGatewaysLimitSchema = Type.Integer({
  ref: 'ListVirtualGatewaysLimit',
  minimum: 1,
  maximum: 100,
})

export type ListVirtualGatewaysLimit = Static<typeof ListVirtualGatewaysLimitSchema>

export const ListVirtualGatewaysInputSchema = Type.Object({}, { ref: 'ListVirtualGatewaysInput' })

export type ListVirtualGatewaysInput = Static<typeof ListVirtualGatewaysInputSchema>

export const ListVirtualNodesLimitSchema = Type.Integer({
  ref: 'ListVirtualNodesLimit',
  minimum: 1,
  maximum: 100,
})

export type ListVirtualNodesLimit = Static<typeof ListVirtualNodesLimitSchema>

export const ListVirtualNodesInputSchema = Type.Object(
  {},
  { ref: 'ListVirtualNodesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListVirtualNodesInput = Static<typeof ListVirtualNodesInputSchema>

export const ListVirtualRoutersLimitSchema = Type.Integer({
  ref: 'ListVirtualRoutersLimit',
  minimum: 1,
  maximum: 100,
})

export type ListVirtualRoutersLimit = Static<typeof ListVirtualRoutersLimitSchema>

export const ListVirtualRoutersInputSchema = Type.Object(
  {},
  { ref: 'ListVirtualRoutersInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListVirtualRoutersInput = Static<typeof ListVirtualRoutersInputSchema>

export const ListVirtualServicesLimitSchema = Type.Integer({
  ref: 'ListVirtualServicesLimit',
  minimum: 1,
  maximum: 100,
})

export type ListVirtualServicesLimit = Static<typeof ListVirtualServicesLimitSchema>

export const ListVirtualServicesInputSchema = Type.Object(
  {},
  { ref: 'ListVirtualServicesInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type ListVirtualServicesInput = Static<typeof ListVirtualServicesInputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceInputSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ]),
  },
  { ref: 'TagResourceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The keys of the tags to be removed.' }),
    ]),
  },
  { ref: 'UntagResourceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateGatewayRouteInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      GatewayRouteSpecSchema,
      Type.Any({
        description:
          'The new gateway route specification to apply. This overwrites the existing data.',
      }),
    ]),
  },
  { ref: 'UpdateGatewayRouteInput' },
)

export type UpdateGatewayRouteInput = Static<typeof UpdateGatewayRouteInputSchema>

export const UpdateMeshInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Optional(
      Type.Intersect([
        MeshSpecSchema,
        Type.Any({ description: 'The service mesh specification to apply.' }),
      ]),
    ),
  },
  { ref: 'UpdateMeshInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateMeshInput = Static<typeof UpdateMeshInputSchema>

export const UpdateRouteInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      RouteSpecSchema,
      Type.Any({
        description: 'The new route specification to apply. This overwrites the existing data.',
      }),
    ]),
  },
  { ref: 'UpdateRouteInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateRouteInput = Static<typeof UpdateRouteInputSchema>

export const UpdateVirtualGatewayInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualGatewaySpecSchema,
      Type.Any({
        description:
          'The new virtual gateway specification to apply. This overwrites the existing data.',
      }),
    ]),
  },
  { ref: 'UpdateVirtualGatewayInput' },
)

export type UpdateVirtualGatewayInput = Static<typeof UpdateVirtualGatewayInputSchema>

export const UpdateVirtualNodeInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualNodeSpecSchema,
      Type.Any({
        description:
          'The new virtual node specification to apply. This overwrites the existing data.',
      }),
    ]),
  },
  { ref: 'UpdateVirtualNodeInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateVirtualNodeInput = Static<typeof UpdateVirtualNodeInputSchema>

export const UpdateVirtualRouterInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualRouterSpecSchema,
      Type.Any({
        description:
          'The new virtual router specification to apply. This overwrites the existing data.',
      }),
    ]),
  },
  { ref: 'UpdateVirtualRouterInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateVirtualRouterInput = Static<typeof UpdateVirtualRouterInputSchema>

export const UpdateVirtualServiceInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
      ]),
    ),
    spec: Type.Intersect([
      VirtualServiceSpecSchema,
      Type.Any({
        description:
          'The new virtual service specification to apply. This overwrites the existing data.',
      }),
    ]),
  },
  { ref: 'UpdateVirtualServiceInput', description: '<zonbook></zonbook><xhtml></xhtml>' },
)

export type UpdateVirtualServiceInput = Static<typeof UpdateVirtualServiceInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
