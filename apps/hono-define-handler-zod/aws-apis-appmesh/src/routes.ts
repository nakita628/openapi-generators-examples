import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceNameSchema = z.string().min(1).max(255)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ArnSchema = z.string()

export type Arn = z.infer<typeof ArnSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AccountIdSchema = z.string().length(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ResourceMetadataSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) for the resource.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    uid: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the resource.' }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
  })
  .meta({ description: 'An object that represents metadata for a resource.' })

export type ResourceMetadata = z.infer<typeof ResourceMetadataSchema>

export const DefaultGatewayRouteRewriteSchema = z.enum(['ENABLED', 'DISABLED'])

export type DefaultGatewayRouteRewrite = z.infer<typeof DefaultGatewayRouteRewriteSchema>

export const GatewayRouteHostnameRewriteSchema = z
  .object({
    defaultTargetHostname: z
      .intersection(
        DefaultGatewayRouteRewriteSchema,
        z.any().meta({ description: 'The default target host name to write to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the gateway route host name to rewrite.' })

export type GatewayRouteHostnameRewrite = z.infer<typeof GatewayRouteHostnameRewriteSchema>

export const GrpcGatewayRouteRewriteSchema = z
  .object({
    hostname: z
      .intersection(
        GatewayRouteHostnameRewriteSchema,
        z.any().meta({ description: 'The host name of the gateway route to rewrite.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the gateway route to rewrite.' })

export type GrpcGatewayRouteRewrite = z.infer<typeof GrpcGatewayRouteRewriteSchema>

export const ListenerPortSchema = z.int().min(1).max(65535)

export type ListenerPort = z.infer<typeof ListenerPortSchema>

export const GatewayRouteVirtualServiceSchema = z
  .object({
    virtualServiceName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the virtual service that traffic is routed to.' }),
    ),
  })
  .meta({ description: 'An object that represents the virtual service that traffic is routed to.' })

export type GatewayRouteVirtualService = z.infer<typeof GatewayRouteVirtualServiceSchema>

export const GatewayRouteTargetSchema = z
  .object({
    port: z
      .intersection(
        ListenerPortSchema,
        z.any().meta({ description: 'The port number of the gateway route target.' }),
      )
      .exactOptional(),
    virtualService: z.intersection(
      GatewayRouteVirtualServiceSchema,
      z
        .any()
        .meta({ description: 'An object that represents a virtual service gateway route target.' }),
    ),
  })
  .meta({ description: 'An object that represents a gateway route target.' })

export type GatewayRouteTarget = z.infer<typeof GatewayRouteTargetSchema>

export const GrpcGatewayRouteActionSchema = z
  .object({
    rewrite: z
      .intersection(
        GrpcGatewayRouteRewriteSchema,
        z.any().meta({ description: 'The gateway route action to rewrite.' }),
      )
      .exactOptional(),
    target: z.intersection(
      GatewayRouteTargetSchema,
      z
        .any()
        .meta({
          description:
            'An object that represents the target that traffic is routed to when a request matches the gateway route.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the action to take if a match is determined.' })

export type GrpcGatewayRouteAction = z.infer<typeof GrpcGatewayRouteActionSchema>

export const ExactHostNameSchema = z.string().min(1).max(253)

export type ExactHostName = z.infer<typeof ExactHostNameSchema>

export const SuffixHostnameSchema = z.string().min(1).max(253)

export type SuffixHostname = z.infer<typeof SuffixHostnameSchema>

export const GatewayRouteHostnameMatchSchema = z
  .object({
    exact: z
      .intersection(
        ExactHostNameSchema,
        z.any().meta({ description: 'The exact host name to match on.' }),
      )
      .exactOptional(),
    suffix: z
      .intersection(
        SuffixHostnameSchema,
        z
          .any()
          .meta({ description: 'The specified ending characters of the host name to match on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the gateway route host name to match.' })

export type GatewayRouteHostnameMatch = z.infer<typeof GatewayRouteHostnameMatchSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const HeaderMatchSchema = z.string().min(1).max(255)

export type HeaderMatch = z.infer<typeof HeaderMatchSchema>

export const MatchRangeSchema = z
  .object({
    end: z.intersection(LongSchema, z.any().meta({ description: 'The end of the range.' })),
    start: z.intersection(LongSchema, z.any().meta({ description: 'The start of the range.' })),
  })
  .meta({
    description:
      'An object that represents the range of values to match on. The first character of the range is included in the range, though the last character is not. For example, if the range specified were 1-100, only values 1-99 would be matched.',
  })

export type MatchRange = z.infer<typeof MatchRangeSchema>

export const GrpcMetadataMatchMethodSchema = z
  .object({
    exact: z
      .intersection(
        HeaderMatchSchema,
        z.any().meta({ description: 'The exact method header to be matched on.' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description:
              'The specified beginning characters of the method header to be matched on.',
          }),
      )
      .exactOptional(),
    range: MatchRangeSchema.exactOptional(),
    regex: z
      .intersection(
        HeaderMatchSchema,
        z.any().meta({ description: 'The regex used to match the method header.' }),
      )
      .exactOptional(),
    suffix: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The specified ending characters of the method header to match on.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the method header to be matched.' })

export type GrpcMetadataMatchMethod = z.infer<typeof GrpcMetadataMatchMethodSchema>

export const HeaderNameSchema = z.string().min(1).max(50)

export type HeaderName = z.infer<typeof HeaderNameSchema>

export const GrpcGatewayRouteMetadataSchema = z
  .object({
    invert: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          }),
      )
      .exactOptional(),
    match: z
      .intersection(
        GrpcMetadataMatchMethodSchema,
        z.any().meta({ description: 'The criteria for determining a metadata match.' }),
      )
      .exactOptional(),
    name: z.intersection(
      HeaderNameSchema,
      z.any().meta({ description: 'A name for the gateway route metadata.' }),
    ),
  })
  .meta({ description: 'An object representing the metadata of the gateway route.' })

export type GrpcGatewayRouteMetadata = z.infer<typeof GrpcGatewayRouteMetadataSchema>

export const GrpcGatewayRouteMetadataListSchema = z
  .array(GrpcGatewayRouteMetadataSchema)
  .min(1)
  .max(10)

export type GrpcGatewayRouteMetadataList = z.infer<typeof GrpcGatewayRouteMetadataListSchema>

export const ServiceNameSchema = z.string()

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const GrpcGatewayRouteMatchSchema = z
  .object({
    hostname: z
      .intersection(
        GatewayRouteHostnameMatchSchema,
        z.any().meta({ description: 'The gateway route host name to be matched on.' }),
      )
      .exactOptional(),
    metadata: z
      .intersection(
        GrpcGatewayRouteMetadataListSchema,
        z.any().meta({ description: 'The gateway route metadata to be matched on.' }),
      )
      .exactOptional(),
    port: z
      .intersection(
        ListenerPortSchema,
        z.any().meta({ description: 'The port number to match from the request.' }),
      )
      .exactOptional(),
    serviceName: z
      .intersection(
        ServiceNameSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified domain name for the service to match from the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the criteria for determining a request match.' })

export type GrpcGatewayRouteMatch = z.infer<typeof GrpcGatewayRouteMatchSchema>

export const GrpcGatewayRouteSchema = z
  .object({
    action: z.intersection(
      GrpcGatewayRouteActionSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the action to take if a match is determined.',
        }),
    ),
    match: z.intersection(
      GrpcGatewayRouteMatchSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the criteria for determining a request match.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a gRPC gateway route.' })

export type GrpcGatewayRoute = z.infer<typeof GrpcGatewayRouteSchema>

export const HttpPathExactSchema = z.string().min(1).max(255)

export type HttpPathExact = z.infer<typeof HttpPathExactSchema>

export const HttpGatewayRoutePathRewriteSchema = z
  .object({
    exact: z
      .intersection(
        HttpPathExactSchema,
        z.any().meta({ description: 'The exact path to rewrite.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the path to rewrite.' })

export type HttpGatewayRoutePathRewrite = z.infer<typeof HttpGatewayRoutePathRewriteSchema>

export const HttpGatewayRoutePrefixSchema = z.string().min(1).max(255)

export type HttpGatewayRoutePrefix = z.infer<typeof HttpGatewayRoutePrefixSchema>

export const HttpGatewayRoutePrefixRewriteSchema = z
  .object({
    defaultPrefix: z
      .intersection(
        DefaultGatewayRouteRewriteSchema,
        z
          .any()
          .meta({
            description:
              'The default prefix used to replace the incoming route prefix when rewritten.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        HttpGatewayRoutePrefixSchema,
        z
          .any()
          .meta({
            description: 'The value used to replace the incoming route prefix when rewritten.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the beginning characters of the route to rewrite.' })

export type HttpGatewayRoutePrefixRewrite = z.infer<typeof HttpGatewayRoutePrefixRewriteSchema>

export const HttpGatewayRouteRewriteSchema = z
  .object({
    hostname: z
      .intersection(
        GatewayRouteHostnameRewriteSchema,
        z.any().meta({ description: 'The host name to rewrite.' }),
      )
      .exactOptional(),
    path: z
      .intersection(
        HttpGatewayRoutePathRewriteSchema,
        z.any().meta({ description: 'The path to rewrite.' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        HttpGatewayRoutePrefixRewriteSchema,
        z.any().meta({ description: 'The specified beginning characters to rewrite.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the gateway route to rewrite.' })

export type HttpGatewayRouteRewrite = z.infer<typeof HttpGatewayRouteRewriteSchema>

export const HttpGatewayRouteActionSchema = z
  .object({
    rewrite: z
      .intersection(
        HttpGatewayRouteRewriteSchema,
        z.any().meta({ description: 'The gateway route action to rewrite.' }),
      )
      .exactOptional(),
    target: z.intersection(
      GatewayRouteTargetSchema,
      z
        .any()
        .meta({
          description:
            'An object that represents the target that traffic is routed to when a request matches the gateway route.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the action to take if a match is determined.' })

export type HttpGatewayRouteAction = z.infer<typeof HttpGatewayRouteActionSchema>

export const HeaderMatchMethodSchema = z
  .object({
    exact: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must match the specified value exactly.',
          }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must begin with the specified characters.',
          }),
      )
      .exactOptional(),
    range: z
      .intersection(
        MatchRangeSchema,
        z.any().meta({ description: 'An object that represents the range of values to match on.' }),
      )
      .exactOptional(),
    regex: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must include the specified characters.',
          }),
      )
      .exactOptional(),
    suffix: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must end with the specified characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
  })

export type HeaderMatchMethod = z.infer<typeof HeaderMatchMethodSchema>

export const HttpGatewayRouteHeaderSchema = z
  .object({
    invert: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          }),
      )
      .exactOptional(),
    match: z
      .intersection(
        HeaderMatchMethodSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents the method and value to match with the header value sent in a request. Specify one match method.',
          }),
      )
      .exactOptional(),
    name: z.intersection(
      HeaderNameSchema,
      z
        .any()
        .meta({
          description: 'A name for the HTTP header in the gateway route that will be matched on.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the HTTP header in the gateway route.' })

export type HttpGatewayRouteHeader = z.infer<typeof HttpGatewayRouteHeaderSchema>

export const HttpGatewayRouteHeadersSchema = z.array(HttpGatewayRouteHeaderSchema).min(1).max(10)

export type HttpGatewayRouteHeaders = z.infer<typeof HttpGatewayRouteHeadersSchema>

export const HttpMethodSchema = z.enum([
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

export type HttpMethod = z.infer<typeof HttpMethodSchema>

export const HttpPathRegexSchema = z.string().min(1).max(255)

export type HttpPathRegex = z.infer<typeof HttpPathRegexSchema>

export const HttpPathMatchSchema = z
  .object({
    exact: z
      .intersection(
        HttpPathExactSchema,
        z.any().meta({ description: 'The exact path to match on.' }),
      )
      .exactOptional(),
    regex: z
      .intersection(
        HttpPathRegexSchema,
        z.any().meta({ description: 'The regex used to match the path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the path to match in the request.' })

export type HttpPathMatch = z.infer<typeof HttpPathMatchSchema>

export const QueryParameterMatchSchema = z
  .object({
    exact: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The exact query parameter to match on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the query parameter to match.' })

export type QueryParameterMatch = z.infer<typeof QueryParameterMatchSchema>

export const QueryParameterNameSchema = z.string()

export type QueryParameterName = z.infer<typeof QueryParameterNameSchema>

export const HttpQueryParameterSchema = z
  .object({
    match: z
      .intersection(
        QueryParameterMatchSchema,
        z.any().meta({ description: 'The query parameter to match on.' }),
      )
      .exactOptional(),
    name: z.intersection(
      QueryParameterNameSchema,
      z.any().meta({ description: 'A name for the query parameter that will be matched on.' }),
    ),
  })
  .meta({ description: 'An object that represents the query parameter in the request.' })

export type HttpQueryParameter = z.infer<typeof HttpQueryParameterSchema>

export const HttpQueryParametersSchema = z.array(HttpQueryParameterSchema).min(1).max(10)

export type HttpQueryParameters = z.infer<typeof HttpQueryParametersSchema>

export const HttpGatewayRouteMatchSchema = z
  .object({
    headers: z
      .intersection(
        HttpGatewayRouteHeadersSchema,
        z.any().meta({ description: 'The client request headers to match on.' }),
      )
      .exactOptional(),
    hostname: z
      .intersection(
        GatewayRouteHostnameMatchSchema,
        z.any().meta({ description: 'The host name to match on.' }),
      )
      .exactOptional(),
    method: z
      .intersection(HttpMethodSchema, z.any().meta({ description: 'The method to match on.' }))
      .exactOptional(),
    path: z
      .intersection(HttpPathMatchSchema, z.any().meta({ description: 'The path to match on.' }))
      .exactOptional(),
    port: z
      .intersection(
        ListenerPortSchema,
        z.any().meta({ description: 'The port number to match on.' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
          }),
      )
      .exactOptional(),
    queryParameters: z
      .intersection(
        HttpQueryParametersSchema,
        z.any().meta({ description: 'The query parameter to match on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the criteria for determining a request match.' })

export type HttpGatewayRouteMatch = z.infer<typeof HttpGatewayRouteMatchSchema>

export const HttpGatewayRouteSchema = z
  .object({
    action: z.intersection(
      HttpGatewayRouteActionSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the action to take if a match is determined.',
        }),
    ),
    match: z.intersection(
      HttpGatewayRouteMatchSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the criteria for determining a request match.',
        }),
    ),
  })
  .meta({ description: 'An object that represents an HTTP gateway route.' })

export type HttpGatewayRoute = z.infer<typeof HttpGatewayRouteSchema>

export const GatewayRoutePrioritySchema = z.int().min(0).max(1000)

export type GatewayRoutePriority = z.infer<typeof GatewayRoutePrioritySchema>

export const GatewayRouteSpecSchema = z
  .object({
    grpcRoute: z
      .intersection(
        GrpcGatewayRouteSchema,
        z
          .any()
          .meta({
            description: 'An object that represents the specification of a gRPC gateway route.',
          }),
      )
      .exactOptional(),
    http2Route: z
      .intersection(
        HttpGatewayRouteSchema,
        z
          .any()
          .meta({
            description: 'An object that represents the specification of an HTTP/2 gateway route.',
          }),
      )
      .exactOptional(),
    httpRoute: z
      .intersection(
        HttpGatewayRouteSchema,
        z
          .any()
          .meta({
            description: 'An object that represents the specification of an HTTP gateway route.',
          }),
      )
      .exactOptional(),
    priority: z
      .intersection(
        GatewayRoutePrioritySchema,
        z.any().meta({ description: 'The ordering of the gateway routes spec.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a gateway route specification. Specify one gateway route type.',
  })

export type GatewayRouteSpec = z.infer<typeof GatewayRouteSpecSchema>

export const GatewayRouteStatusCodeSchema = z.enum(['ACTIVE', 'INACTIVE', 'DELETED'])

export type GatewayRouteStatusCode = z.infer<typeof GatewayRouteStatusCodeSchema>

export const GatewayRouteStatusSchema = z
  .object({
    status: z.intersection(
      GatewayRouteStatusCodeSchema,
      z.any().meta({ description: 'The current status for the gateway route.' }),
    ),
  })
  .meta({ description: 'An object that represents the current status of a gateway route.' })

export type GatewayRouteStatus = z.infer<typeof GatewayRouteStatusSchema>

export const GatewayRouteDataSchema = z
  .object({
    gatewayRouteName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the gateway route.' }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service mesh that the resource resides in. ' }),
    ),
    metadata: ResourceMetadataSchema,
    spec: z.intersection(
      GatewayRouteSpecSchema,
      z.any().meta({ description: 'The specifications of the gateway route.' }),
    ),
    status: z.intersection(
      GatewayRouteStatusSchema,
      z.any().meta({ description: 'The status of the gateway route.' }),
    ),
    virtualGatewayName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The virtual gateway that the gateway route is associated with.' }),
    ),
  })
  .meta({
    description: 'An object that represents a gateway route returned by a describe operation.',
  })

export type GatewayRouteData = z.infer<typeof GatewayRouteDataSchema>

export const CreateGatewayRouteOutputSchema = z.object({
  gatewayRoute: z.intersection(
    GatewayRouteDataSchema,
    z
      .any()
      .meta({
        description: 'The full description of your gateway route following the create call.',
      }),
  ),
})

export type CreateGatewayRouteOutput = z.infer<typeof CreateGatewayRouteOutputSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagRefSchema = z
  .object({
    key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
        }),
    ),
    value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
        }),
    ),
  })
  .meta({
    description:
      'Optional metadata that you apply to a resource to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  })

export type TagRef = z.infer<typeof TagRefSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const EgressFilterTypeSchema = z.enum(['ALLOW_ALL', 'DROP_ALL'])

export type EgressFilterType = z.infer<typeof EgressFilterTypeSchema>

export const EgressFilterSchema = z
  .object({
    type: z.intersection(
      EgressFilterTypeSchema,
      z
        .any()
        .meta({
          description:
            'The egress filter type. By default, the type is <code>DROP_ALL</code>, which allows egress only from virtual nodes to other defined resources in the service mesh (and any traffic to <code>*.amazonaws.com</code> for Amazon Web Services API calls). You can set the egress filter type to <code>ALLOW_ALL</code> to allow egress to any endpoint inside or outside of the service mesh.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the egress filter rules for a service mesh.' })

export type EgressFilter = z.infer<typeof EgressFilterSchema>

export const IpPreferenceSchema = z.enum([
  'IPv6_PREFERRED',
  'IPv4_PREFERRED',
  'IPv4_ONLY',
  'IPv6_ONLY',
])

export type IpPreference = z.infer<typeof IpPreferenceSchema>

export const MeshServiceDiscoverySchema = z
  .object({
    ipPreference: z
      .intersection(
        IpPreferenceSchema,
        z.any().meta({ description: 'The IP version to use to control traffic within the mesh.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that represents the service discovery information for a service mesh.',
  })

export type MeshServiceDiscovery = z.infer<typeof MeshServiceDiscoverySchema>

export const MeshSpecSchema = z
  .object({
    egressFilter: z
      .intersection(
        EgressFilterSchema,
        z.any().meta({ description: 'The egress filter rules for the service mesh.' }),
      )
      .exactOptional(),
    serviceDiscovery: MeshServiceDiscoverySchema.exactOptional(),
  })
  .meta({ description: 'An object that represents the specification of a service mesh.' })

export type MeshSpec = z.infer<typeof MeshSpecSchema>

export const MeshStatusCodeSchema = z.enum(['ACTIVE', 'INACTIVE', 'DELETED'])

export type MeshStatusCode = z.infer<typeof MeshStatusCodeSchema>

export const MeshStatusSchema = z
  .object({
    status: z
      .intersection(MeshStatusCodeSchema, z.any().meta({ description: 'The current mesh status.' }))
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the status of a service mesh.' })

export type MeshStatus = z.infer<typeof MeshStatusSchema>

export const MeshDataSchema = z
  .object({
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service mesh.' }),
    ),
    metadata: z.intersection(
      ResourceMetadataSchema,
      z.any().meta({ description: 'The associated metadata for the service mesh.' }),
    ),
    spec: z.intersection(
      MeshSpecSchema,
      z.any().meta({ description: 'The associated specification for the service mesh.' }),
    ),
    status: z.intersection(
      MeshStatusSchema,
      z.any().meta({ description: 'The status of the service mesh.' }),
    ),
  })
  .meta({
    description: 'An object that represents a service mesh returned by a describe operation.',
  })

export type MeshData = z.infer<typeof MeshDataSchema>

export const CreateMeshOutputSchema = z
  .object({
    mesh: z.intersection(
      MeshDataSchema,
      z
        .any()
        .meta({
          description: 'The full description of your service mesh following the create call.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateMeshOutput = z.infer<typeof CreateMeshOutputSchema>

export const PercentIntSchema = z.int().min(0).max(100)

export type PercentInt = z.infer<typeof PercentIntSchema>

export const WeightedTargetSchema = z
  .object({
    port: z
      .intersection(
        ListenerPortSchema,
        z.any().meta({ description: 'The targeted port of the weighted object.' }),
      )
      .exactOptional(),
    virtualNode: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The virtual node to associate with the weighted target.' }),
    ),
    weight: z.intersection(
      PercentIntSchema,
      z.any().meta({ description: 'The relative weight of the weighted target.' }),
    ),
  })
  .meta({
    description:
      'An object that represents a target and its relative weight. Traffic is distributed across targets according to their relative weight. For example, a weighted target with a relative weight of 50 receives five times as much traffic as one with a relative weight of 10. The total weight for all targets combined must be less than or equal to 100.',
  })

export type WeightedTarget = z.infer<typeof WeightedTargetSchema>

export const WeightedTargetsSchema = z.array(WeightedTargetSchema).min(1).max(10)

export type WeightedTargets = z.infer<typeof WeightedTargetsSchema>

export const GrpcRouteActionSchema = z
  .object({
    weightedTargets: z.intersection(
      WeightedTargetsSchema,
      z
        .any()
        .meta({
          description:
            'An object that represents the targets that traffic is routed to when a request matches the route.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the action to take if a match is determined.' })

export type GrpcRouteAction = z.infer<typeof GrpcRouteActionSchema>

export const GrpcRouteMetadataMatchMethodSchema = z
  .object({
    exact: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must match the specified value exactly.',
          }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must begin with the specified characters.',
          }),
      )
      .exactOptional(),
    range: z
      .intersection(
        MatchRangeSchema,
        z.any().meta({ description: 'An object that represents the range of values to match on.' }),
      )
      .exactOptional(),
    regex: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must include the specified characters.',
          }),
      )
      .exactOptional(),
    suffix: z
      .intersection(
        HeaderMatchSchema,
        z
          .any()
          .meta({
            description: 'The value sent by the client must end with the specified characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that represents the match method. Specify one of the match values.',
  })

export type GrpcRouteMetadataMatchMethod = z.infer<typeof GrpcRouteMetadataMatchMethodSchema>

export const GrpcRouteMetadataSchema = z
  .object({
    invert: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          }),
      )
      .exactOptional(),
    match: z
      .intersection(
        GrpcRouteMetadataMatchMethodSchema,
        z
          .any()
          .meta({ description: 'An object that represents the data to match from the request.' }),
      )
      .exactOptional(),
    name: z.intersection(HeaderNameSchema, z.any().meta({ description: 'The name of the route.' })),
  })
  .meta({ description: 'An object that represents the match metadata for the route.' })

export type GrpcRouteMetadata = z.infer<typeof GrpcRouteMetadataSchema>

export const GrpcRouteMetadataListSchema = z.array(GrpcRouteMetadataSchema).min(1).max(10)

export type GrpcRouteMetadataList = z.infer<typeof GrpcRouteMetadataListSchema>

export const MethodNameSchema = z.string().min(1).max(50)

export type MethodName = z.infer<typeof MethodNameSchema>

export const GrpcRouteMatchSchema = z
  .object({
    metadata: z
      .intersection(
        GrpcRouteMetadataListSchema,
        z
          .any()
          .meta({ description: 'An object that represents the data to match from the request.' }),
      )
      .exactOptional(),
    methodName: z
      .intersection(
        MethodNameSchema,
        z
          .any()
          .meta({
            description:
              'The method name to match from the request. If you specify a name, you must also specify a <code>serviceName</code>.',
          }),
      )
      .exactOptional(),
    port: z
      .intersection(
        ListenerPortSchema,
        z.any().meta({ description: 'The port number to match on.' }),
      )
      .exactOptional(),
    serviceName: z
      .intersection(
        ServiceNameSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified domain name for the service to match from the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the criteria for determining a request match.' })

export type GrpcRouteMatch = z.infer<typeof GrpcRouteMatchSchema>

export const GrpcRetryPolicyEventSchema = z.enum([
  'cancelled',
  'deadline-exceeded',
  'internal',
  'resource-exhausted',
  'unavailable',
])

export type GrpcRetryPolicyEvent = z.infer<typeof GrpcRetryPolicyEventSchema>

export const GrpcRetryPolicyEventsSchema = z.array(GrpcRetryPolicyEventSchema).min(1).max(5)

export type GrpcRetryPolicyEvents = z.infer<typeof GrpcRetryPolicyEventsSchema>

export const HttpRetryPolicyEventSchema = z.string().min(1).max(25)

export type HttpRetryPolicyEvent = z.infer<typeof HttpRetryPolicyEventSchema>

export const HttpRetryPolicyEventsSchema = z.array(HttpRetryPolicyEventSchema).min(1).max(25)

export type HttpRetryPolicyEvents = z.infer<typeof HttpRetryPolicyEventsSchema>

export const MaxRetriesSchema = z.int().min(0)

export type MaxRetries = z.infer<typeof MaxRetriesSchema>

export const DurationUnitSchema = z.enum(['s', 'ms'])

export type DurationUnit = z.infer<typeof DurationUnitSchema>

export const DurationValueSchema = z.int().min(0)

export type DurationValue = z.infer<typeof DurationValueSchema>

export const DurationSchema = z
  .object({
    unit: z
      .intersection(DurationUnitSchema, z.any().meta({ description: 'A unit of time.' }))
      .exactOptional(),
    value: z
      .intersection(DurationValueSchema, z.any().meta({ description: 'A number of time units.' }))
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a duration of time.' })

export type Duration = z.infer<typeof DurationSchema>

export const TcpRetryPolicyEventSchema = z.literal('connection-error')

export type TcpRetryPolicyEvent = z.infer<typeof TcpRetryPolicyEventSchema>

export const TcpRetryPolicyEventsSchema = z.array(TcpRetryPolicyEventSchema).length(1)

export type TcpRetryPolicyEvents = z.infer<typeof TcpRetryPolicyEventsSchema>

export const GrpcRetryPolicySchema = z
  .object({
    grpcRetryEvents: z
      .intersection(
        GrpcRetryPolicyEventsSchema,
        z.any().meta({ description: 'Specify at least one of the valid values.' }),
      )
      .exactOptional(),
    httpRetryEvents: z
      .intersection(
        HttpRetryPolicyEventsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    maxRetries: z.intersection(
      MaxRetriesSchema,
      z.any().meta({ description: 'The maximum number of retry attempts.' }),
    ),
    perRetryTimeout: z.intersection(
      DurationSchema,
      z.any().meta({ description: 'The timeout for each retry attempt.' }),
    ),
    tcpRetryEvents: z
      .intersection(
        TcpRetryPolicyEventsSchema,
        z
          .any()
          .meta({
            description:
              'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  })

export type GrpcRetryPolicy = z.infer<typeof GrpcRetryPolicySchema>

export const GrpcTimeoutSchema = z
  .object({
    idle: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
          }),
      )
      .exactOptional(),
    perRequest: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents types of timeouts. ' })

export type GrpcTimeout = z.infer<typeof GrpcTimeoutSchema>

export const GrpcRouteSchema = z
  .object({
    action: z.intersection(
      GrpcRouteActionSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the action to take if a match is determined.',
        }),
    ),
    match: z.intersection(
      GrpcRouteMatchSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the criteria for determining a request match.',
        }),
    ),
    retryPolicy: z
      .intersection(
        GrpcRetryPolicySchema,
        z.any().meta({ description: 'An object that represents a retry policy.' }),
      )
      .exactOptional(),
    timeout: z
      .intersection(
        GrpcTimeoutSchema,
        z.any().meta({ description: 'An object that represents types of timeouts. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a gRPC route type.' })

export type GrpcRoute = z.infer<typeof GrpcRouteSchema>

export const HttpRouteActionSchema = z
  .object({
    weightedTargets: z.intersection(
      WeightedTargetsSchema,
      z
        .any()
        .meta({
          description:
            'An object that represents the targets that traffic is routed to when a request matches the route.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the action to take if a match is determined.' })

export type HttpRouteAction = z.infer<typeof HttpRouteActionSchema>

export const HttpRouteHeaderSchema = z
  .object({
    invert: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specify <code>True</code> to match anything except the match criteria. The default value is <code>False</code>.',
          }),
      )
      .exactOptional(),
    match: z
      .intersection(
        HeaderMatchMethodSchema,
        z.any().meta({ description: 'The <code>HeaderMatchMethod</code> object.' }),
      )
      .exactOptional(),
    name: z.intersection(
      HeaderNameSchema,
      z
        .any()
        .meta({
          description: 'A name for the HTTP header in the client request that will be matched on.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the HTTP header in the request.' })

export type HttpRouteHeader = z.infer<typeof HttpRouteHeaderSchema>

export const HttpRouteHeadersSchema = z.array(HttpRouteHeaderSchema).min(1).max(10)

export type HttpRouteHeaders = z.infer<typeof HttpRouteHeadersSchema>

export const HttpSchemeSchema = z.enum(['http', 'https'])

export type HttpScheme = z.infer<typeof HttpSchemeSchema>

export const HttpRouteMatchSchema = z
  .object({
    headers: z
      .intersection(
        HttpRouteHeadersSchema,
        z.any().meta({ description: 'The client request headers to match on.' }),
      )
      .exactOptional(),
    method: z
      .intersection(
        HttpMethodSchema,
        z.any().meta({ description: 'The client request method to match on. Specify only one.' }),
      )
      .exactOptional(),
    path: z
      .intersection(
        HttpPathMatchSchema,
        z.any().meta({ description: 'The client request path to match on.' }),
      )
      .exactOptional(),
    port: z
      .intersection(
        ListenerPortSchema,
        z.any().meta({ description: 'The port number to match on.' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the path to match requests with. This parameter must always start with <code>/</code>, which by itself matches all requests to the virtual service name. You can also match for path-based routing of requests. For example, if your virtual service name is <code>my-service.local</code> and you want the route to match requests to <code>my-service.local/metrics</code>, your prefix should be <code>/metrics</code>.',
          }),
      )
      .exactOptional(),
    queryParameters: z
      .intersection(
        HttpQueryParametersSchema,
        z.any().meta({ description: 'The client request query parameters to match on.' }),
      )
      .exactOptional(),
    scheme: z
      .intersection(
        HttpSchemeSchema,
        z
          .any()
          .meta({
            description:
              'The client request scheme to match on. Specify only one. Applicable only for HTTP2 routes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the requirements for a route to match HTTP requests for a virtual router.',
  })

export type HttpRouteMatch = z.infer<typeof HttpRouteMatchSchema>

export const HttpRetryPolicySchema = z
  .object({
    httpRetryEvents: z
      .intersection(
        HttpRetryPolicyEventsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify at least one of the following values.</p> <ul> <li> <p> <b>server-error</b> – HTTP status codes 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, and 511</p> </li> <li> <p> <b>gateway-error</b> – HTTP status codes 502, 503, and 504</p> </li> <li> <p> <b>client-error</b> – HTTP status code 409</p> </li> <li> <p> <b>stream-error</b> – Retry on refused stream</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    maxRetries: z.intersection(
      MaxRetriesSchema,
      z.any().meta({ description: 'The maximum number of retry attempts.' }),
    ),
    perRetryTimeout: z.intersection(
      DurationSchema,
      z.any().meta({ description: 'The timeout for each retry attempt.' }),
    ),
    tcpRetryEvents: z
      .intersection(
        TcpRetryPolicyEventsSchema,
        z
          .any()
          .meta({
            description:
              'Specify a valid value. The event occurs before any processing of a request has started and is encountered when the upstream is temporarily or permanently unavailable.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a retry policy. Specify at least one value for at least one of the types of <code>RetryEvents</code>, a value for <code>maxRetries</code>, and a value for <code>perRetryTimeout</code>. Both <code>server-error</code> and <code>gateway-error</code> under <code>httpRetryEvents</code> include the Envoy <code>reset</code> policy. For more information on the <code>reset</code> policy, see the <a href="https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/router_filter#x-envoy-retry-on">Envoy documentation</a>.',
  })

export type HttpRetryPolicy = z.infer<typeof HttpRetryPolicySchema>

export const HttpTimeoutSchema = z
  .object({
    idle: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
          }),
      )
      .exactOptional(),
    perRequest: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a per request timeout. The default value is 15 seconds. If you set a higher timeout, then make sure that the higher value is set for each App Mesh resource in a conversation. For example, if a virtual node backend uses a virtual router provider to route to another virtual node, then the timeout should be greater than 15 seconds for the source and destination virtual node and the route.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents types of timeouts. ' })

export type HttpTimeout = z.infer<typeof HttpTimeoutSchema>

export const HttpRouteSchema = z
  .object({
    action: z.intersection(
      HttpRouteActionSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the action to take if a match is determined.',
        }),
    ),
    match: z.intersection(
      HttpRouteMatchSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the criteria for determining a request match.',
        }),
    ),
    retryPolicy: z
      .intersection(
        HttpRetryPolicySchema,
        z.any().meta({ description: 'An object that represents a retry policy.' }),
      )
      .exactOptional(),
    timeout: z
      .intersection(
        HttpTimeoutSchema,
        z.any().meta({ description: 'An object that represents types of timeouts. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents an HTTP or HTTP/2 route type.' })

export type HttpRoute = z.infer<typeof HttpRouteSchema>

export const RoutePrioritySchema = z.int().min(0).max(1000)

export type RoutePriority = z.infer<typeof RoutePrioritySchema>

export const TcpRouteActionSchema = z
  .object({
    weightedTargets: z.intersection(
      WeightedTargetsSchema,
      z
        .any()
        .meta({
          description:
            'An object that represents the targets that traffic is routed to when a request matches the route.',
        }),
    ),
  })
  .meta({ description: 'An object that represents the action to take if a match is determined.' })

export type TcpRouteAction = z.infer<typeof TcpRouteActionSchema>

export const TcpRouteMatchSchema = z
  .object({
    port: z
      .intersection(
        ListenerPortSchema,
        z.any().meta({ description: 'The port number to match on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the TCP route to match.' })

export type TcpRouteMatch = z.infer<typeof TcpRouteMatchSchema>

export const TcpTimeoutSchema = z
  .object({
    idle: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents an idle timeout. An idle timeout bounds the amount of time that a connection may be idle. The default value is none.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents types of timeouts. ' })

export type TcpTimeout = z.infer<typeof TcpTimeoutSchema>

export const TcpRouteSchema = z
  .object({
    action: z.intersection(
      TcpRouteActionSchema,
      z.any().meta({ description: 'The action to take if a match is determined.' }),
    ),
    match: z
      .intersection(
        TcpRouteMatchSchema,
        z
          .any()
          .meta({
            description: 'An object that represents the criteria for determining a request match.',
          }),
      )
      .exactOptional(),
    timeout: z
      .intersection(
        TcpTimeoutSchema,
        z.any().meta({ description: 'An object that represents types of timeouts. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a TCP route type.' })

export type TcpRoute = z.infer<typeof TcpRouteSchema>

export const RouteSpecSchema = z
  .object({
    grpcRoute: z
      .intersection(
        GrpcRouteSchema,
        z
          .any()
          .meta({ description: 'An object that represents the specification of a gRPC route.' }),
      )
      .exactOptional(),
    http2Route: z
      .intersection(
        HttpRouteSchema,
        z
          .any()
          .meta({ description: 'An object that represents the specification of an HTTP/2 route.' }),
      )
      .exactOptional(),
    httpRoute: z
      .intersection(
        HttpRouteSchema,
        z
          .any()
          .meta({ description: 'An object that represents the specification of an HTTP route.' }),
      )
      .exactOptional(),
    priority: z
      .intersection(
        RoutePrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
          }),
      )
      .exactOptional(),
    tcpRoute: z
      .intersection(
        TcpRouteSchema,
        z
          .any()
          .meta({ description: 'An object that represents the specification of a TCP route.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a route specification. Specify one route type.' })

export type RouteSpec = z.infer<typeof RouteSpecSchema>

export const RouteStatusCodeSchema = z.enum(['ACTIVE', 'INACTIVE', 'DELETED'])

export type RouteStatusCode = z.infer<typeof RouteStatusCodeSchema>

export const RouteStatusSchema = z
  .object({
    status: z.intersection(
      RouteStatusCodeSchema,
      z.any().meta({ description: 'The current status for the route.' }),
    ),
  })
  .meta({ description: 'An object that represents the current status of a route.' })

export type RouteStatus = z.infer<typeof RouteStatusSchema>

export const RouteDataSchema = z
  .object({
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service mesh that the route resides in.' }),
    ),
    metadata: z.intersection(
      ResourceMetadataSchema,
      z.any().meta({ description: 'The associated metadata for the route.' }),
    ),
    routeName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the route.' }),
    ),
    spec: z.intersection(
      RouteSpecSchema,
      z.any().meta({ description: 'The specifications of the route.' }),
    ),
    status: z.intersection(
      RouteStatusSchema,
      z.any().meta({ description: 'The status of the route.' }),
    ),
    virtualRouterName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The virtual router that the route is associated with.' }),
    ),
  })
  .meta({ description: 'An object that represents a route returned by a describe operation.' })

export type RouteData = z.infer<typeof RouteDataSchema>

export const CreateRouteOutputSchema = z
  .object({
    route: z.intersection(
      RouteDataSchema,
      z.any().meta({ description: 'The full description of your mesh following the create call.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateRouteOutput = z.infer<typeof CreateRouteOutputSchema>

export const FilePathSchema = z.string().min(1).max(255)

export type FilePath = z.infer<typeof FilePathSchema>

export const VirtualGatewayListenerTlsFileCertificateSchema = z
  .object({
    certificateChain: z.intersection(
      FilePathSchema,
      z.any().meta({ description: 'The certificate chain for the certificate.' }),
    ),
    privateKey: z.intersection(
      FilePathSchema,
      z
        .any()
        .meta({
          description:
            'The private key for a certificate stored on the file system of the mesh endpoint that the proxy is running on.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  })

export type VirtualGatewayListenerTlsFileCertificate = z.infer<
  typeof VirtualGatewayListenerTlsFileCertificateSchema
>

export const VirtualGatewaySdsSecretNameSchema = z.string()

export type VirtualGatewaySdsSecretName = z.infer<typeof VirtualGatewaySdsSecretNameSchema>

export const VirtualGatewayListenerTlsSdsCertificateSchema = z
  .object({
    secretName: z.intersection(
      VirtualGatewaySdsSecretNameSchema,
      z
        .any()
        .meta({
          description:
            'A reference to an object that represents the name of the secret secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents the virtual gateway\'s listener\'s Secret Discovery Service certificate.The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh<a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info. ',
  })

export type VirtualGatewayListenerTlsSdsCertificate = z.infer<
  typeof VirtualGatewayListenerTlsSdsCertificateSchema
>

export const VirtualGatewayClientTlsCertificateSchema = z
  .object({
    file: z
      .intersection(
        VirtualGatewayListenerTlsFileCertificateSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html"> Transport Layer Security (TLS) </a>.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        VirtualGatewayListenerTlsSdsCertificateSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a virtual gateway's client's Secret Discovery Service certificate.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object that represents the virtual gateway's client's Transport Layer Security (TLS) certificate.",
  })

export type VirtualGatewayClientTlsCertificate = z.infer<
  typeof VirtualGatewayClientTlsCertificateSchema
>

export const PortNumberSchema = z.int().min(1).max(65535)

export type PortNumber = z.infer<typeof PortNumberSchema>

export const PortSetSchema = z.array(PortNumberSchema)

export type PortSet = z.infer<typeof PortSetSchema>

export const SubjectAlternativeNameSchema = z.string().min(1).max(254)

export type SubjectAlternativeName = z.infer<typeof SubjectAlternativeNameSchema>

export const SubjectAlternativeNameListSchema = z.array(SubjectAlternativeNameSchema)

export type SubjectAlternativeNameList = z.infer<typeof SubjectAlternativeNameListSchema>

export const SubjectAlternativeNameMatchersSchema = z
  .object({
    exact: z.intersection(
      SubjectAlternativeNameListSchema,
      z.any().meta({ description: 'The values sent must match the specified values exactly.' }),
    ),
  })
  .meta({
    description:
      'An object that represents the methods by which a subject alternative name on a peer Transport Layer Security (TLS) certificate can be matched.',
  })

export type SubjectAlternativeNameMatchers = z.infer<typeof SubjectAlternativeNameMatchersSchema>

export const SubjectAlternativeNamesSchema = z
  .object({
    match: z.intersection(
      SubjectAlternativeNameMatchersSchema,
      z
        .any()
        .meta({
          description: 'An object that represents the criteria for determining a SANs match.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents the subject alternative names secured by the certificate.',
  })

export type SubjectAlternativeNames = z.infer<typeof SubjectAlternativeNamesSchema>

export const VirtualGatewayCertificateAuthorityArnsSchema = z.array(ArnSchema).min(1).max(3)

export type VirtualGatewayCertificateAuthorityArns = z.infer<
  typeof VirtualGatewayCertificateAuthorityArnsSchema
>

export const VirtualGatewayTlsValidationContextAcmTrustSchema = z
  .object({
    certificateAuthorityArns: z.intersection(
      VirtualGatewayCertificateAuthorityArnsSchema,
      z.any().meta({ description: 'One or more ACM Amazon Resource Name (ARN)s.' }),
    ),
  })
  .meta({
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  })

export type VirtualGatewayTlsValidationContextAcmTrust = z.infer<
  typeof VirtualGatewayTlsValidationContextAcmTrustSchema
>

export const VirtualGatewayTlsValidationContextFileTrustSchema = z
  .object({
    certificateChain: z.intersection(
      FilePathSchema,
      z
        .any()
        .meta({
          description:
            'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  })

export type VirtualGatewayTlsValidationContextFileTrust = z.infer<
  typeof VirtualGatewayTlsValidationContextFileTrustSchema
>

export const VirtualGatewayTlsValidationContextSdsTrustSchema = z
  .object({
    secretName: z.intersection(
      VirtualGatewaySdsSecretNameSchema,
      z
        .any()
        .meta({
          description:
            "A reference to an object that represents the name of the secret for a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
        }),
    ),
  })
  .meta({
    description:
      'An object that represents a virtual gateway\'s listener\'s Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  })

export type VirtualGatewayTlsValidationContextSdsTrust = z.infer<
  typeof VirtualGatewayTlsValidationContextSdsTrustSchema
>

export const VirtualGatewayTlsValidationContextTrustSchema = z
  .object({
    acm: z
      .intersection(
        VirtualGatewayTlsValidationContextAcmTrustSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
          }),
      )
      .exactOptional(),
    file: z
      .intersection(
        VirtualGatewayTlsValidationContextFileTrustSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        VirtualGatewayTlsValidationContextSdsTrustSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a virtual gateway's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust.',
  })

export type VirtualGatewayTlsValidationContextTrust = z.infer<
  typeof VirtualGatewayTlsValidationContextTrustSchema
>

export const VirtualGatewayTlsValidationContextSchema = z
  .object({
    subjectAlternativeNames: z
      .intersection(
        SubjectAlternativeNamesSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents the SANs for a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
          }),
      )
      .exactOptional(),
    trust: z.intersection(
      VirtualGatewayTlsValidationContextTrustSchema,
      z
        .any()
        .meta({
          description:
            'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        }),
    ),
  })
  .meta({
    description: 'An object that represents a Transport Layer Security (TLS) validation context.',
  })

export type VirtualGatewayTlsValidationContext = z.infer<
  typeof VirtualGatewayTlsValidationContextSchema
>

export const VirtualGatewayClientPolicyTlsSchema = z
  .object({
    certificate: z
      .intersection(
        VirtualGatewayClientTlsCertificateSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a virtual gateway's client's Transport Layer Security (TLS) certificate.",
          }),
      )
      .exactOptional(),
    enforce: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
          }),
      )
      .exactOptional(),
    ports: z
      .intersection(
        PortSetSchema,
        z.any().meta({ description: 'One or more ports that the policy is enforced for.' }),
      )
      .exactOptional(),
    validation: z.intersection(
      VirtualGatewayTlsValidationContextSchema,
      z
        .any()
        .meta({
          description:
            'A reference to an object that represents a Transport Layer Security (TLS) validation context.',
        }),
    ),
  })
  .meta({
    description: 'An object that represents a Transport Layer Security (TLS) client policy.',
  })

export type VirtualGatewayClientPolicyTls = z.infer<typeof VirtualGatewayClientPolicyTlsSchema>

export const VirtualGatewayClientPolicySchema = z
  .object({
    tls: z
      .intersection(
        VirtualGatewayClientPolicyTlsSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a client policy.' })

export type VirtualGatewayClientPolicy = z.infer<typeof VirtualGatewayClientPolicySchema>

export const VirtualGatewayBackendDefaultsSchema = z
  .object({
    clientPolicy: z
      .intersection(
        VirtualGatewayClientPolicySchema,
        z.any().meta({ description: 'A reference to an object that represents a client policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the default properties for a backend.' })

export type VirtualGatewayBackendDefaults = z.infer<typeof VirtualGatewayBackendDefaultsSchema>

export const MaxRequestsSchema = z.int().min(1)

export type MaxRequests = z.infer<typeof MaxRequestsSchema>

export const VirtualGatewayGrpcConnectionPoolSchema = z
  .object({
    maxRequests: z.intersection(
      MaxRequestsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a type of connection pool.' })

export type VirtualGatewayGrpcConnectionPool = z.infer<
  typeof VirtualGatewayGrpcConnectionPoolSchema
>

export const MaxConnectionsSchema = z.int().min(1)

export type MaxConnections = z.infer<typeof MaxConnectionsSchema>

export const MaxPendingRequestsSchema = z.int().min(1)

export type MaxPendingRequests = z.infer<typeof MaxPendingRequestsSchema>

export const VirtualGatewayHttpConnectionPoolSchema = z
  .object({
    maxConnections: z.intersection(
      MaxConnectionsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
        }),
    ),
    maxPendingRequests: z
      .intersection(
        MaxPendingRequestsSchema,
        z
          .any()
          .meta({
            description:
              'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a type of connection pool.' })

export type VirtualGatewayHttpConnectionPool = z.infer<
  typeof VirtualGatewayHttpConnectionPoolSchema
>

export const VirtualGatewayHttp2ConnectionPoolSchema = z
  .object({
    maxRequests: z.intersection(
      MaxRequestsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a type of connection pool.' })

export type VirtualGatewayHttp2ConnectionPool = z.infer<
  typeof VirtualGatewayHttp2ConnectionPoolSchema
>

export const VirtualGatewayConnectionPoolSchema = z
  .object({
    grpc: z
      .intersection(
        VirtualGatewayGrpcConnectionPoolSchema,
        z.any().meta({ description: 'An object that represents a type of connection pool. ' }),
      )
      .exactOptional(),
    http: z
      .intersection(
        VirtualGatewayHttpConnectionPoolSchema,
        z.any().meta({ description: 'An object that represents a type of connection pool.' }),
      )
      .exactOptional(),
    http2: z
      .intersection(
        VirtualGatewayHttp2ConnectionPoolSchema,
        z.any().meta({ description: 'An object that represents a type of connection pool.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that represents the type of virtual gateway connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p>',
  })

export type VirtualGatewayConnectionPool = z.infer<typeof VirtualGatewayConnectionPoolSchema>

export const VirtualGatewayHealthCheckThresholdSchema = z.int().min(2).max(10)

export type VirtualGatewayHealthCheckThreshold = z.infer<
  typeof VirtualGatewayHealthCheckThresholdSchema
>

export const VirtualGatewayHealthCheckIntervalMillisSchema = z.int().min(5000).max(300000)

export type VirtualGatewayHealthCheckIntervalMillis = z.infer<
  typeof VirtualGatewayHealthCheckIntervalMillisSchema
>

export const VirtualGatewayPortProtocolSchema = z.enum(['http', 'http2', 'grpc'])

export type VirtualGatewayPortProtocol = z.infer<typeof VirtualGatewayPortProtocolSchema>

export const VirtualGatewayHealthCheckTimeoutMillisSchema = z.int().min(2000).max(60000)

export type VirtualGatewayHealthCheckTimeoutMillis = z.infer<
  typeof VirtualGatewayHealthCheckTimeoutMillisSchema
>

export const VirtualGatewayHealthCheckPolicySchema = z
  .object({
    healthyThreshold: z.intersection(
      VirtualGatewayHealthCheckThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive successful health checks that must occur before declaring the listener healthy.',
        }),
    ),
    intervalMillis: z.intersection(
      VirtualGatewayHealthCheckIntervalMillisSchema,
      z
        .any()
        .meta({
          description: 'The time period in milliseconds between each health check execution.',
        }),
    ),
    path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
          }),
      )
      .exactOptional(),
    port: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
          }),
      )
      .exactOptional(),
    protocol: z.intersection(
      VirtualGatewayPortProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
        }),
    ),
    timeoutMillis: z.intersection(
      VirtualGatewayHealthCheckTimeoutMillisSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time to wait when receiving a response from the health check, in milliseconds.',
        }),
    ),
    unhealthyThreshold: z.intersection(
      VirtualGatewayHealthCheckThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive failed health checks that must occur before declaring a virtual gateway unhealthy.',
        }),
    ),
  })
  .meta({
    description:
      "An object that represents the health check policy for a virtual gateway's listener.",
  })

export type VirtualGatewayHealthCheckPolicy = z.infer<typeof VirtualGatewayHealthCheckPolicySchema>

export const VirtualGatewayPortMappingSchema = z
  .object({
    port: z.intersection(
      PortNumberSchema,
      z.any().meta({ description: 'The port used for the port mapping. Specify one protocol.' }),
    ),
    protocol: z.intersection(
      VirtualGatewayPortProtocolSchema,
      z.any().meta({ description: 'The protocol used for the port mapping.' }),
    ),
  })
  .meta({ description: 'An object that represents a port mapping.' })

export type VirtualGatewayPortMapping = z.infer<typeof VirtualGatewayPortMappingSchema>

export const VirtualGatewayListenerTlsAcmCertificateSchema = z
  .object({
    certificateArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
        }),
    ),
  })
  .meta({ description: 'An object that represents an Certificate Manager certificate.' })

export type VirtualGatewayListenerTlsAcmCertificate = z.infer<
  typeof VirtualGatewayListenerTlsAcmCertificateSchema
>

export const VirtualGatewayListenerTlsCertificateSchema = z
  .object({
    acm: z
      .intersection(
        VirtualGatewayListenerTlsAcmCertificateSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents an Certificate Manager certificate.',
          }),
      )
      .exactOptional(),
    file: z
      .intersection(
        VirtualGatewayListenerTlsFileCertificateSchema,
        z
          .any()
          .meta({
            description: 'A reference to an object that represents a local file certificate.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        VirtualGatewayListenerTlsSdsCertificateSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a virtual gateway's listener's Secret Discovery Service certificate.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  })

export type VirtualGatewayListenerTlsCertificate = z.infer<
  typeof VirtualGatewayListenerTlsCertificateSchema
>

export const VirtualGatewayListenerTlsModeSchema = z.enum(['STRICT', 'PERMISSIVE', 'DISABLED'])

export type VirtualGatewayListenerTlsMode = z.infer<typeof VirtualGatewayListenerTlsModeSchema>

export const VirtualGatewayListenerTlsValidationContextTrustSchema = z
  .object({
    file: z
      .intersection(
        VirtualGatewayTlsValidationContextFileTrustSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        VirtualGatewayTlsValidationContextSdsTrustSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context trust.",
  })

export type VirtualGatewayListenerTlsValidationContextTrust = z.infer<
  typeof VirtualGatewayListenerTlsValidationContextTrustSchema
>

export const VirtualGatewayListenerTlsValidationContextSchema = z
  .object({
    subjectAlternativeNames: z
      .intersection(
        SubjectAlternativeNamesSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents the SANs for a virtual gateway listener's Transport Layer Security (TLS) validation context.",
          }),
      )
      .exactOptional(),
    trust: z.intersection(
      VirtualGatewayListenerTlsValidationContextTrustSchema,
      z
        .any()
        .meta({
          description:
            'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        }),
    ),
  })
  .meta({
    description:
      "An object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
  })

export type VirtualGatewayListenerTlsValidationContext = z.infer<
  typeof VirtualGatewayListenerTlsValidationContextSchema
>

export const VirtualGatewayListenerTlsSchema = z
  .object({
    certificate: z.intersection(
      VirtualGatewayListenerTlsCertificateSchema,
      z
        .any()
        .meta({
          description: 'An object that represents a Transport Layer Security (TLS) certificate.',
        }),
    ),
    mode: z.intersection(
      VirtualGatewayListenerTlsModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
        }),
    ),
    validation: z
      .intersection(
        VirtualGatewayListenerTlsValidationContextSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a virtual gateway's listener's Transport Layer Security (TLS) validation context.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  })

export type VirtualGatewayListenerTls = z.infer<typeof VirtualGatewayListenerTlsSchema>

export const VirtualGatewayListenerSchema = z
  .object({
    connectionPool: z
      .intersection(
        VirtualGatewayConnectionPoolSchema,
        z
          .any()
          .meta({
            description: 'The connection pool information for the virtual gateway listener.',
          }),
      )
      .exactOptional(),
    healthCheck: z
      .intersection(
        VirtualGatewayHealthCheckPolicySchema,
        z.any().meta({ description: 'The health check information for the listener.' }),
      )
      .exactOptional(),
    portMapping: z.intersection(
      VirtualGatewayPortMappingSchema,
      z.any().meta({ description: 'The port mapping information for the listener.' }),
    ),
    tls: z
      .intersection(
        VirtualGatewayListenerTlsSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents the Transport Layer Security (TLS) properties for the listener.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a listener for a virtual gateway.' })

export type VirtualGatewayListener = z.infer<typeof VirtualGatewayListenerSchema>

export const VirtualGatewayListenersSchema = z.array(VirtualGatewayListenerSchema)

export type VirtualGatewayListeners = z.infer<typeof VirtualGatewayListenersSchema>

export const JsonKeySchema = z.string().min(1).max(100)

export type JsonKey = z.infer<typeof JsonKeySchema>

export const JsonValueSchema = z.string().min(1).max(100)

export type JsonValue = z.infer<typeof JsonValueSchema>

export const JsonFormatRefSchema = z
  .object({
    key: z.intersection(
      JsonKeySchema,
      z.any().meta({ description: 'The specified key for the JSON.' }),
    ),
    value: z.intersection(
      JsonValueSchema,
      z.any().meta({ description: 'The specified value for the JSON.' }),
    ),
  })
  .meta({ description: 'An object that represents the key value pairs for the JSON.' })

export type JsonFormatRef = z.infer<typeof JsonFormatRefSchema>

export const JsonFormatSchema = z.array(JsonFormatRefSchema)

export type JsonFormat = z.infer<typeof JsonFormatSchema>

export const TextFormatSchema = z.string().min(1).max(1000)

export type TextFormat = z.infer<typeof TextFormatSchema>

export const LoggingFormatSchema = z
  .object({
    json: z.intersection(JsonFormatSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    text: z.intersection(TextFormatSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({ description: 'An object that represents the format for the logs.' })

export type LoggingFormat = z.infer<typeof LoggingFormatSchema>

export const VirtualGatewayFileAccessLogSchema = z
  .object({
    format: z
      .intersection(
        LoggingFormatSchema,
        z
          .any()
          .meta({
            description:
              'The specified format for the virtual gateway access logs. It can be either <code>json_format</code> or <code>text_format</code>.',
          }),
      )
      .exactOptional(),
    path: z.intersection(
      FilePathSchema,
      z
        .any()
        .meta({
          description:
            "The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.",
        }),
    ),
  })
  .meta({ description: 'An object that represents an access log file.' })

export type VirtualGatewayFileAccessLog = z.infer<typeof VirtualGatewayFileAccessLogSchema>

export const VirtualGatewayAccessLogSchema = z
  .object({
    file: z
      .intersection(
        VirtualGatewayFileAccessLogSchema,
        z.any().meta({ description: 'The file object to send virtual gateway access logs to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The access log configuration for a virtual gateway.' })

export type VirtualGatewayAccessLog = z.infer<typeof VirtualGatewayAccessLogSchema>

export const VirtualGatewayLoggingSchema = z
  .object({
    accessLog: z
      .intersection(
        VirtualGatewayAccessLogSchema,
        z.any().meta({ description: 'The access log configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents logging information.' })

export type VirtualGatewayLogging = z.infer<typeof VirtualGatewayLoggingSchema>

export const VirtualGatewaySpecSchema = z
  .object({
    backendDefaults: z
      .intersection(
        VirtualGatewayBackendDefaultsSchema,
        z
          .any()
          .meta({
            description: 'A reference to an object that represents the defaults for backends.',
          }),
      )
      .exactOptional(),
    listeners: z.intersection(
      VirtualGatewayListenersSchema,
      z
        .any()
        .meta({
          description:
            'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
        }),
    ),
    logging: VirtualGatewayLoggingSchema.exactOptional(),
  })
  .meta({ description: 'An object that represents the specification of a service mesh resource.' })

export type VirtualGatewaySpec = z.infer<typeof VirtualGatewaySpecSchema>

export const VirtualGatewayStatusCodeSchema = z.enum(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualGatewayStatusCode = z.infer<typeof VirtualGatewayStatusCodeSchema>

export const VirtualGatewayStatusSchema = z
  .object({
    status: z.intersection(
      VirtualGatewayStatusCodeSchema,
      z.any().meta({ description: 'The current status.' }),
    ),
  })
  .meta({ description: 'An object that represents the status of the mesh resource.' })

export type VirtualGatewayStatus = z.infer<typeof VirtualGatewayStatusSchema>

export const VirtualGatewayDataSchema = z
  .object({
    meshName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service mesh that the virtual gateway resides in.' }),
    ),
    metadata: ResourceMetadataSchema,
    spec: z.intersection(
      VirtualGatewaySpecSchema,
      z.any().meta({ description: 'The specifications of the virtual gateway.' }),
    ),
    status: z.intersection(
      VirtualGatewayStatusSchema,
      z.any().meta({ description: 'The current status of the virtual gateway.' }),
    ),
    virtualGatewayName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the virtual gateway.' }),
    ),
  })
  .meta({
    description: 'An object that represents a virtual gateway returned by a describe operation.',
  })

export type VirtualGatewayData = z.infer<typeof VirtualGatewayDataSchema>

export const CreateVirtualGatewayOutputSchema = z.object({
  virtualGateway: z.intersection(
    VirtualGatewayDataSchema,
    z
      .any()
      .meta({
        description: 'The full description of your virtual gateway following the create call.',
      }),
  ),
})

export type CreateVirtualGatewayOutput = z.infer<typeof CreateVirtualGatewayOutputSchema>

export const ListenerTlsFileCertificateSchema = z
  .object({
    certificateChain: z.intersection(
      FilePathSchema,
      z.any().meta({ description: 'The certificate chain for the certificate.' }),
    ),
    privateKey: z.intersection(
      FilePathSchema,
      z
        .any()
        .meta({
          description:
            'The private key for a certificate stored on the file system of the virtual node that the proxy is running on.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
  })

export type ListenerTlsFileCertificate = z.infer<typeof ListenerTlsFileCertificateSchema>

export const SdsSecretNameSchema = z.string()

export type SdsSecretName = z.infer<typeof SdsSecretNameSchema>

export const ListenerTlsSdsCertificateSchema = z
  .object({
    secretName: z.intersection(
      SdsSecretNameSchema,
      z
        .any()
        .meta({
          description:
            'A reference to an object that represents the name of the secret requested from the Secret Discovery Service provider representing Transport Layer Security (TLS) materials like a certificate or certificate chain.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents the listener\'s Secret Discovery Service certificate. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  })

export type ListenerTlsSdsCertificate = z.infer<typeof ListenerTlsSdsCertificateSchema>

export const ClientTlsCertificateSchema = z
  .object({
    file: z
      .intersection(
        ListenerTlsFileCertificateSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a local file certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">Transport Layer Security (TLS)</a>.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        ListenerTlsSdsCertificateSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a client's TLS Secret Discovery Service certificate.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "An object that represents the client's certificate." })

export type ClientTlsCertificate = z.infer<typeof ClientTlsCertificateSchema>

export const CertificateAuthorityArnsSchema = z.array(ArnSchema).min(1).max(3)

export type CertificateAuthorityArns = z.infer<typeof CertificateAuthorityArnsSchema>

export const TlsValidationContextAcmTrustSchema = z
  .object({
    certificateAuthorityArns: z.intersection(
      CertificateAuthorityArnsSchema,
      z.any().meta({ description: 'One or more ACM Amazon Resource Name (ARN)s.' }),
    ),
  })
  .meta({
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
  })

export type TlsValidationContextAcmTrust = z.infer<typeof TlsValidationContextAcmTrustSchema>

export const TlsValidationContextFileTrustSchema = z
  .object({
    certificateChain: z.intersection(
      FilePathSchema,
      z
        .any()
        .meta({
          description:
            'The certificate trust chain for a certificate stored on the file system of the virtual node that the proxy is running on.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
  })

export type TlsValidationContextFileTrust = z.infer<typeof TlsValidationContextFileTrustSchema>

export const TlsValidationContextSdsTrustSchema = z
  .object({
    secretName: z.intersection(
      SdsSecretNameSchema,
      z
        .any()
        .meta({
          description:
            'A reference to an object that represents the name of the secret for a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust. The proxy must be configured with a local SDS provider via a Unix Domain Socket. See App Mesh <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html">TLS documentation</a> for more info.',
  })

export type TlsValidationContextSdsTrust = z.infer<typeof TlsValidationContextSdsTrustSchema>

export const TlsValidationContextTrustSchema = z
  .object({
    acm: z
      .intersection(
        TlsValidationContextAcmTrustSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents a Transport Layer Security (TLS) validation context trust for an Certificate Manager certificate.',
          }),
      )
      .exactOptional(),
    file: z
      .intersection(
        TlsValidationContextFileTrustSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        TlsValidationContextSdsTrustSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents a Transport Layer Security (TLS) Secret Discovery Service validation context trust.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a Transport Layer Security (TLS) validation context trust.',
  })

export type TlsValidationContextTrust = z.infer<typeof TlsValidationContextTrustSchema>

export const TlsValidationContextSchema = z
  .object({
    subjectAlternativeNames: z
      .intersection(
        SubjectAlternativeNamesSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents the SANs for a Transport Layer Security (TLS) validation context. If you don't specify SANs on the <i>terminating</i> mesh endpoint, the Envoy proxy for that node doesn't verify the SAN on a peer client certificate. If you don't specify SANs on the <i>originating</i> mesh endpoint, the SAN on the certificate provided by the terminating endpoint must match the mesh endpoint service discovery configuration. Since SPIRE vended certificates have a SPIFFE ID as a name, you must set the SAN since the name doesn't match the service discovery name.",
          }),
      )
      .exactOptional(),
    trust: z.intersection(
      TlsValidationContextTrustSchema,
      z
        .any()
        .meta({
          description:
            'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        }),
    ),
  })
  .meta({
    description:
      'An object that represents how the proxy will validate its peer during Transport Layer Security (TLS) negotiation.',
  })

export type TlsValidationContext = z.infer<typeof TlsValidationContextSchema>

export const ClientPolicyTlsSchema = z
  .object({
    certificate: z
      .intersection(
        ClientTlsCertificateSchema,
        z
          .any()
          .meta({
            description: "A reference to an object that represents a client's TLS certificate.",
          }),
      )
      .exactOptional(),
    enforce: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Whether the policy is enforced. The default is <code>True</code>, if a value isn't specified.",
          }),
      )
      .exactOptional(),
    ports: z
      .intersection(
        PortSetSchema,
        z.any().meta({ description: 'One or more ports that the policy is enforced for.' }),
      )
      .exactOptional(),
    validation: z.intersection(
      TlsValidationContextSchema,
      z
        .any()
        .meta({
          description: 'A reference to an object that represents a TLS validation context.',
        }),
    ),
  })
  .meta({
    description:
      'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
  })

export type ClientPolicyTls = z.infer<typeof ClientPolicyTlsSchema>

export const ClientPolicySchema = z
  .object({
    tls: z
      .intersection(
        ClientPolicyTlsSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents a Transport Layer Security (TLS) client policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a client policy.' })

export type ClientPolicy = z.infer<typeof ClientPolicySchema>

export const BackendDefaultsSchema = z
  .object({
    clientPolicy: z
      .intersection(
        ClientPolicySchema,
        z.any().meta({ description: 'A reference to an object that represents a client policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the default properties for a backend.' })

export type BackendDefaults = z.infer<typeof BackendDefaultsSchema>

export const VirtualServiceBackendSchema = z
  .object({
    clientPolicy: z
      .intersection(
        ClientPolicySchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents the client policy for a backend.',
          }),
      )
      .exactOptional(),
    virtualServiceName: z.intersection(
      ServiceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the virtual service that is acting as a virtual node backend.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a virtual service backend for a virtual node.' })

export type VirtualServiceBackend = z.infer<typeof VirtualServiceBackendSchema>

export const BackendSchema = z
  .object({
    virtualService: z
      .intersection(
        VirtualServiceBackendSchema,
        z.any().meta({ description: 'Specifies a virtual service to use as a backend. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the backends that a virtual node is expected to send outbound traffic to.',
  })

export type Backend = z.infer<typeof BackendSchema>

export const BackendsSchema = z.array(BackendSchema)

export type Backends = z.infer<typeof BackendsSchema>

export const VirtualNodeGrpcConnectionPoolSchema = z
  .object({
    maxRequests: z.intersection(
      MaxRequestsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a type of connection pool.' })

export type VirtualNodeGrpcConnectionPool = z.infer<typeof VirtualNodeGrpcConnectionPoolSchema>

export const VirtualNodeHttpConnectionPoolSchema = z
  .object({
    maxConnections: z.intersection(
      MaxConnectionsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
        }),
    ),
    maxPendingRequests: z
      .intersection(
        MaxPendingRequestsSchema,
        z
          .any()
          .meta({
            description:
              'Number of overflowing requests after <code>max_connections</code> Envoy will queue to upstream cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a type of connection pool.' })

export type VirtualNodeHttpConnectionPool = z.infer<typeof VirtualNodeHttpConnectionPoolSchema>

export const VirtualNodeHttp2ConnectionPoolSchema = z
  .object({
    maxRequests: z.intersection(
      MaxRequestsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of inflight requests Envoy can concurrently support across hosts in upstream cluster.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a type of connection pool.' })

export type VirtualNodeHttp2ConnectionPool = z.infer<typeof VirtualNodeHttp2ConnectionPoolSchema>

export const VirtualNodeTcpConnectionPoolSchema = z
  .object({
    maxConnections: z.intersection(
      MaxConnectionsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of outbound TCP connections Envoy can establish concurrently with all hosts in upstream cluster.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a type of connection pool.' })

export type VirtualNodeTcpConnectionPool = z.infer<typeof VirtualNodeTcpConnectionPoolSchema>

export const VirtualNodeConnectionPoolSchema = z
  .object({
    grpc: z
      .intersection(
        VirtualNodeGrpcConnectionPoolSchema,
        z.any().meta({ description: 'An object that represents a type of connection pool.' }),
      )
      .exactOptional(),
    http: z
      .intersection(
        VirtualNodeHttpConnectionPoolSchema,
        z.any().meta({ description: 'An object that represents a type of connection pool.' }),
      )
      .exactOptional(),
    http2: z
      .intersection(
        VirtualNodeHttp2ConnectionPoolSchema,
        z.any().meta({ description: 'An object that represents a type of connection pool.' }),
      )
      .exactOptional(),
    tcp: z
      .intersection(
        VirtualNodeTcpConnectionPoolSchema,
        z.any().meta({ description: 'An object that represents a type of connection pool.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that represents the type of virtual node connection pool.</p> <p>Only one protocol is used at a time and should be the same protocol as the one chosen under port mapping.</p> <p>If not present the default value for <code>maxPendingRequests</code> is <code>2147483647</code>.</p> <p/>',
  })

export type VirtualNodeConnectionPool = z.infer<typeof VirtualNodeConnectionPoolSchema>

export const HealthCheckThresholdSchema = z.int().min(2).max(10)

export type HealthCheckThreshold = z.infer<typeof HealthCheckThresholdSchema>

export const HealthCheckIntervalMillisSchema = z.int().min(5000).max(300000)

export type HealthCheckIntervalMillis = z.infer<typeof HealthCheckIntervalMillisSchema>

export const PortProtocolSchema = z.enum(['http', 'tcp', 'http2', 'grpc'])

export type PortProtocol = z.infer<typeof PortProtocolSchema>

export const HealthCheckTimeoutMillisSchema = z.int().min(2000).max(60000)

export type HealthCheckTimeoutMillis = z.infer<typeof HealthCheckTimeoutMillisSchema>

export const HealthCheckPolicySchema = z
  .object({
    healthyThreshold: z.intersection(
      HealthCheckThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive successful health checks that must occur before declaring listener healthy.',
        }),
    ),
    intervalMillis: z.intersection(
      HealthCheckIntervalMillisSchema,
      z
        .any()
        .meta({
          description: 'The time period in milliseconds between each health check execution.',
        }),
    ),
    path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The destination path for the health check request. This value is only used if the specified protocol is HTTP or HTTP/2. For any other protocol, this value is ignored.',
          }),
      )
      .exactOptional(),
    port: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The destination port for the health check request. This port must match the port defined in the <a>PortMapping</a> for the listener.',
          }),
      )
      .exactOptional(),
    protocol: z.intersection(
      PortProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The protocol for the health check request. If you specify <code>grpc</code>, then your service must conform to the <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">GRPC Health Checking Protocol</a>.',
        }),
    ),
    timeoutMillis: z.intersection(
      HealthCheckTimeoutMillisSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time to wait when receiving a response from the health check, in milliseconds.',
        }),
    ),
    unhealthyThreshold: z.intersection(
      HealthCheckThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive failed health checks that must occur before declaring a virtual node unhealthy. ',
        }),
    ),
  })
  .meta({
    description: "An object that represents the health check policy for a virtual node's listener.",
  })

export type HealthCheckPolicy = z.infer<typeof HealthCheckPolicySchema>

export const OutlierDetectionMaxEjectionPercentSchema = z.int().min(0).max(100)

export type OutlierDetectionMaxEjectionPercent = z.infer<
  typeof OutlierDetectionMaxEjectionPercentSchema
>

export const OutlierDetectionMaxServerErrorsSchema = z.int().min(1)

export type OutlierDetectionMaxServerErrors = z.infer<typeof OutlierDetectionMaxServerErrorsSchema>

export const OutlierDetectionSchema = z
  .object({
    baseEjectionDuration: z.intersection(
      DurationSchema,
      z.any().meta({ description: 'The base amount of time for which a host is ejected.' }),
    ),
    interval: z.intersection(
      DurationSchema,
      z.any().meta({ description: 'The time interval between ejection sweep analysis.' }),
    ),
    maxEjectionPercent: z.intersection(
      OutlierDetectionMaxEjectionPercentSchema,
      z
        .any()
        .meta({
          description:
            'Maximum percentage of hosts in load balancing pool for upstream service that can be ejected. Will eject at least one host regardless of the value.',
        }),
    ),
    maxServerErrors: z.intersection(
      OutlierDetectionMaxServerErrorsSchema,
      z
        .any()
        .meta({
          description: 'Number of consecutive <code>5xx</code> errors required for ejection. ',
        }),
    ),
  })
  .meta({
    description: "An object that represents the outlier detection for a virtual node's listener.",
  })

export type OutlierDetection = z.infer<typeof OutlierDetectionSchema>

export const PortMappingSchema = z
  .object({
    port: z.intersection(
      PortNumberSchema,
      z.any().meta({ description: 'The port used for the port mapping.' }),
    ),
    protocol: z.intersection(
      PortProtocolSchema,
      z
        .any()
        .meta({ description: 'The protocol used for the port mapping. Specify one protocol.' }),
    ),
  })
  .meta({ description: 'An object that represents a port mapping.' })

export type PortMapping = z.infer<typeof PortMappingSchema>

export const ListenerTimeoutSchema = z
  .object({
    grpc: z
      .intersection(
        GrpcTimeoutSchema,
        z.any().meta({ description: 'An object that represents types of timeouts. ' }),
      )
      .exactOptional(),
    http: z
      .intersection(
        HttpTimeoutSchema,
        z.any().meta({ description: 'An object that represents types of timeouts. ' }),
      )
      .exactOptional(),
    http2: z
      .intersection(
        HttpTimeoutSchema,
        z.any().meta({ description: 'An object that represents types of timeouts. ' }),
      )
      .exactOptional(),
    tcp: z
      .intersection(
        TcpTimeoutSchema,
        z.any().meta({ description: 'An object that represents types of timeouts. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents timeouts for different protocols.' })

export type ListenerTimeout = z.infer<typeof ListenerTimeoutSchema>

export const ListenerTlsAcmCertificateSchema = z
  .object({
    certificateArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the certificate. The certificate must meet specific requirements and you must have proxy authorization enabled. For more information, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/tls.html#virtual-node-tls-prerequisites">Transport Layer Security (TLS)</a>.',
        }),
    ),
  })
  .meta({ description: 'An object that represents an Certificate Manager certificate.' })

export type ListenerTlsAcmCertificate = z.infer<typeof ListenerTlsAcmCertificateSchema>

export const ListenerTlsCertificateSchema = z
  .object({
    acm: z
      .intersection(
        ListenerTlsAcmCertificateSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents an Certificate Manager certificate.',
          }),
      )
      .exactOptional(),
    file: z
      .intersection(
        ListenerTlsFileCertificateSchema,
        z
          .any()
          .meta({
            description: 'A reference to an object that represents a local file certificate.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        ListenerTlsSdsCertificateSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a listener's Secret Discovery Service certificate.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object that represents a listener's Transport Layer Security (TLS) certificate.",
  })

export type ListenerTlsCertificate = z.infer<typeof ListenerTlsCertificateSchema>

export const ListenerTlsModeSchema = z.enum(['STRICT', 'PERMISSIVE', 'DISABLED'])

export type ListenerTlsMode = z.infer<typeof ListenerTlsModeSchema>

export const ListenerTlsValidationContextTrustSchema = z
  .object({
    file: z
      .intersection(
        TlsValidationContextFileTrustSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents a Transport Layer Security (TLS) validation context trust for a local file.',
          }),
      )
      .exactOptional(),
    sds: z
      .intersection(
        TlsValidationContextSdsTrustSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a listener's Transport Layer Security (TLS) Secret Discovery Service validation context trust.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object that represents a listener's Transport Layer Security (TLS) validation context trust.",
  })

export type ListenerTlsValidationContextTrust = z.infer<
  typeof ListenerTlsValidationContextTrustSchema
>

export const ListenerTlsValidationContextSchema = z
  .object({
    subjectAlternativeNames: z
      .intersection(
        SubjectAlternativeNamesSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents the SANs for a listener's Transport Layer Security (TLS) validation context.",
          }),
      )
      .exactOptional(),
    trust: z.intersection(
      ListenerTlsValidationContextTrustSchema,
      z
        .any()
        .meta({
          description:
            'A reference to where to retrieve the trust chain when validating a peer’s Transport Layer Security (TLS) certificate.',
        }),
    ),
  })
  .meta({
    description:
      "An object that represents a listener's Transport Layer Security (TLS) validation context.",
  })

export type ListenerTlsValidationContext = z.infer<typeof ListenerTlsValidationContextSchema>

export const ListenerTlsSchema = z
  .object({
    certificate: z.intersection(
      ListenerTlsCertificateSchema,
      z
        .any()
        .meta({
          description:
            "A reference to an object that represents a listener's Transport Layer Security (TLS) certificate.",
        }),
    ),
    mode: z.intersection(
      ListenerTlsModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify one of the following modes.</p> <ul> <li> <p> <b/>STRICT – Listener only accepts connections with TLS enabled. </p> </li> <li> <p> <b/>PERMISSIVE – Listener accepts connections with or without TLS enabled.</p> </li> <li> <p> <b/>DISABLED – Listener only accepts connections without TLS. </p> </li> </ul>',
        }),
    ),
    validation: z
      .intersection(
        ListenerTlsValidationContextSchema,
        z
          .any()
          .meta({
            description:
              "A reference to an object that represents a listener's Transport Layer Security (TLS) validation context.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the Transport Layer Security (TLS) properties for a listener.',
  })

export type ListenerTls = z.infer<typeof ListenerTlsSchema>

export const ListenerSchema = z
  .object({
    connectionPool: z
      .intersection(
        VirtualNodeConnectionPoolSchema,
        z.any().meta({ description: 'The connection pool information for the listener.' }),
      )
      .exactOptional(),
    healthCheck: z
      .intersection(
        HealthCheckPolicySchema,
        z.any().meta({ description: 'The health check information for the listener.' }),
      )
      .exactOptional(),
    outlierDetection: z
      .intersection(
        OutlierDetectionSchema,
        z.any().meta({ description: 'The outlier detection information for the listener.' }),
      )
      .exactOptional(),
    portMapping: z.intersection(
      PortMappingSchema,
      z.any().meta({ description: 'The port mapping information for the listener.' }),
    ),
    timeout: z
      .intersection(
        ListenerTimeoutSchema,
        z
          .any()
          .meta({ description: 'An object that represents timeouts for different protocols.' }),
      )
      .exactOptional(),
    tls: z
      .intersection(
        ListenerTlsSchema,
        z
          .any()
          .meta({
            description:
              'A reference to an object that represents the Transport Layer Security (TLS) properties for a listener.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a listener for a virtual node.' })

export type Listener = z.infer<typeof ListenerSchema>

export const ListenersSchema = z.array(ListenerSchema)

export type Listeners = z.infer<typeof ListenersSchema>

export const FileAccessLogSchema = z
  .object({
    format: z
      .intersection(
        LoggingFormatSchema,
        z
          .any()
          .meta({
            description:
              'The specified format for the logs. The format is either <code>json_format</code> or <code>text_format</code>.',
          }),
      )
      .exactOptional(),
    path: z.intersection(
      FilePathSchema,
      z
        .any()
        .meta({
          description:
            "<p>The file path to write access logs to. You can use <code>/dev/stdout</code> to send access logs to standard out and configure your Envoy container to use a log driver, such as <code>awslogs</code>, to export the access logs to a log storage service such as Amazon CloudWatch Logs. You can also specify a path in the Envoy container's file system to write the files to disk.</p> <pre><code> &lt;note&gt; &lt;p&gt;The Envoy process must have write permissions to the path that you specify here. Otherwise, Envoy fails to bootstrap properly.&lt;/p&gt; &lt;/note&gt; </code></pre>",
        }),
    ),
  })
  .meta({ description: 'An object that represents an access log file.' })

export type FileAccessLog = z.infer<typeof FileAccessLogSchema>

export const AccessLogSchema = z
  .object({
    file: z
      .intersection(
        FileAccessLogSchema,
        z.any().meta({ description: 'The file object to send virtual node access logs to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that represents the access logging information for a virtual node.',
  })

export type AccessLog = z.infer<typeof AccessLogSchema>

export const LoggingSchema = z
  .object({
    accessLog: z
      .intersection(
        AccessLogSchema,
        z.any().meta({ description: 'The access log configuration for a virtual node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the logging information for a virtual node.' })

export type Logging = z.infer<typeof LoggingSchema>

export const AwsCloudMapInstanceAttributeKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9!-~]+$/)
  .min(1)
  .max(255)

export type AwsCloudMapInstanceAttributeKey = z.infer<typeof AwsCloudMapInstanceAttributeKeySchema>

export const AwsCloudMapInstanceAttributeValueSchema = z
  .string()
  .regex(/^([a-zA-Z0-9!-~][  a-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$/)
  .min(1)
  .max(1024)

export type AwsCloudMapInstanceAttributeValue = z.infer<
  typeof AwsCloudMapInstanceAttributeValueSchema
>

export const AwsCloudMapInstanceAttributeSchema = z
  .object({
    key: z.intersection(
      AwsCloudMapInstanceAttributeKeySchema,
      z
        .any()
        .meta({
          description:
            'The name of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
        }),
    ),
    value: z.intersection(
      AwsCloudMapInstanceAttributeValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of an Cloud Map service instance attribute key. Any Cloud Map service instance that contains the specified key and value is returned.',
        }),
    ),
  })
  .meta({
    description:
      '<p>An object that represents the Cloud Map attribute information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  })

export type AwsCloudMapInstanceAttribute = z.infer<typeof AwsCloudMapInstanceAttributeSchema>

export const AwsCloudMapInstanceAttributesSchema = z.array(AwsCloudMapInstanceAttributeSchema)

export type AwsCloudMapInstanceAttributes = z.infer<typeof AwsCloudMapInstanceAttributesSchema>

export const AwsCloudMapNameSchema = z.string().min(1).max(1024)

export type AwsCloudMapName = z.infer<typeof AwsCloudMapNameSchema>

export const AwsCloudMapServiceDiscoverySchema = z
  .object({
    attributes: z
      .intersection(
        AwsCloudMapInstanceAttributesSchema,
        z
          .any()
          .meta({
            description:
              'A string map that contains attributes with values that you can use to filter instances by any custom attribute that you specified when you registered the instance. Only instances that match all of the specified key/value pairs will be returned.',
          }),
      )
      .exactOptional(),
    ipPreference: z
      .intersection(
        IpPreferenceSchema,
        z
          .any()
          .meta({
            description:
              'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
          }),
      )
      .exactOptional(),
    namespaceName: z.intersection(
      AwsCloudMapNameSchema,
      z.any().meta({ description: 'The name of the Cloud Map namespace to use.' }),
    ),
    serviceName: z.intersection(
      AwsCloudMapNameSchema,
      z.any().meta({ description: 'The name of the Cloud Map service to use.' }),
    ),
  })
  .meta({
    description:
      '<p>An object that represents the Cloud Map service discovery information for your virtual node.</p> <note> <p>Cloud Map is not available in the eu-south-1 Region.</p> </note>',
  })

export type AwsCloudMapServiceDiscovery = z.infer<typeof AwsCloudMapServiceDiscoverySchema>

export const HostnameSchema = z.string()

export type Hostname = z.infer<typeof HostnameSchema>

export const DnsResponseTypeSchema = z.enum(['LOADBALANCER', 'ENDPOINTS'])

export type DnsResponseType = z.infer<typeof DnsResponseTypeSchema>

export const DnsServiceDiscoverySchema = z
  .object({
    hostname: z.intersection(
      HostnameSchema,
      z
        .any()
        .meta({
          description: 'Specifies the DNS service discovery hostname for the virtual node. ',
        }),
    ),
    ipPreference: z
      .intersection(
        IpPreferenceSchema,
        z
          .any()
          .meta({
            description:
              'The preferred IP version that this virtual node uses. Setting the IP preference on the virtual node only overrides the IP preference set for the mesh on this specific node.',
          }),
      )
      .exactOptional(),
    responseType: z
      .intersection(
        DnsResponseTypeSchema,
        z.any().meta({ description: 'Specifies the DNS response type for the virtual node.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the DNS service discovery information for your virtual node.',
  })

export type DnsServiceDiscovery = z.infer<typeof DnsServiceDiscoverySchema>

export const ServiceDiscoverySchema = z
  .object({
    awsCloudMap: z
      .intersection(
        AwsCloudMapServiceDiscoverySchema,
        z.any().meta({ description: 'Specifies any Cloud Map information for the virtual node.' }),
      )
      .exactOptional(),
    dns: z
      .intersection(
        DnsServiceDiscoverySchema,
        z.any().meta({ description: 'Specifies the DNS information for the virtual node.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that represents the service discovery information for a virtual node.',
  })

export type ServiceDiscovery = z.infer<typeof ServiceDiscoverySchema>

export const VirtualNodeSpecSchema = z
  .object({
    backendDefaults: z
      .intersection(
        BackendDefaultsSchema,
        z
          .any()
          .meta({
            description: 'A reference to an object that represents the defaults for backends.',
          }),
      )
      .exactOptional(),
    backends: z
      .intersection(
        BackendsSchema,
        z
          .any()
          .meta({
            description:
              'The backends that the virtual node is expected to send outbound traffic to.',
          }),
      )
      .exactOptional(),
    listeners: z
      .intersection(
        ListenersSchema,
        z
          .any()
          .meta({
            description:
              'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
          }),
      )
      .exactOptional(),
    logging: z
      .intersection(
        LoggingSchema,
        z
          .any()
          .meta({
            description:
              'The inbound and outbound access logging information for the virtual node.',
          }),
      )
      .exactOptional(),
    serviceDiscovery: z
      .intersection(
        ServiceDiscoverySchema,
        z
          .any()
          .meta({
            description:
              'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the specification of a virtual node.' })

export type VirtualNodeSpec = z.infer<typeof VirtualNodeSpecSchema>

export const VirtualNodeStatusCodeSchema = z.enum(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualNodeStatusCode = z.infer<typeof VirtualNodeStatusCodeSchema>

export const VirtualNodeStatusSchema = z
  .object({
    status: z.intersection(
      VirtualNodeStatusCodeSchema,
      z.any().meta({ description: 'The current status of the virtual node.' }),
    ),
  })
  .meta({ description: 'An object that represents the current status of the virtual node.' })

export type VirtualNodeStatus = z.infer<typeof VirtualNodeStatusSchema>

export const VirtualNodeDataSchema = z
  .object({
    meshName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service mesh that the virtual node resides in.' }),
    ),
    metadata: z.intersection(
      ResourceMetadataSchema,
      z.any().meta({ description: 'The associated metadata for the virtual node.' }),
    ),
    spec: z.intersection(
      VirtualNodeSpecSchema,
      z.any().meta({ description: 'The specifications of the virtual node.' }),
    ),
    status: z.intersection(
      VirtualNodeStatusSchema,
      z.any().meta({ description: 'The current status for the virtual node.' }),
    ),
    virtualNodeName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the virtual node.' }),
    ),
  })
  .meta({
    description: 'An object that represents a virtual node returned by a describe operation.',
  })

export type VirtualNodeData = z.infer<typeof VirtualNodeDataSchema>

export const CreateVirtualNodeOutputSchema = z
  .object({
    virtualNode: z.intersection(
      VirtualNodeDataSchema,
      z
        .any()
        .meta({
          description: 'The full description of your virtual node following the create call.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateVirtualNodeOutput = z.infer<typeof CreateVirtualNodeOutputSchema>

export const VirtualRouterListenerSchema = z
  .object({ portMapping: PortMappingSchema })
  .meta({ description: 'An object that represents a virtual router listener.' })

export type VirtualRouterListener = z.infer<typeof VirtualRouterListenerSchema>

export const VirtualRouterListenersSchema = z.array(VirtualRouterListenerSchema)

export type VirtualRouterListeners = z.infer<typeof VirtualRouterListenersSchema>

export const VirtualRouterSpecSchema = z
  .object({
    listeners: z
      .intersection(
        VirtualRouterListenersSchema,
        z
          .any()
          .meta({
            description:
              'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the specification of a virtual router.' })

export type VirtualRouterSpec = z.infer<typeof VirtualRouterSpecSchema>

export const VirtualRouterStatusCodeSchema = z.enum(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualRouterStatusCode = z.infer<typeof VirtualRouterStatusCodeSchema>

export const VirtualRouterStatusSchema = z
  .object({
    status: z.intersection(
      VirtualRouterStatusCodeSchema,
      z.any().meta({ description: 'The current status of the virtual router.' }),
    ),
  })
  .meta({ description: 'An object that represents the status of a virtual router. ' })

export type VirtualRouterStatus = z.infer<typeof VirtualRouterStatusSchema>

export const VirtualRouterDataSchema = z
  .object({
    meshName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service mesh that the virtual router resides in.' }),
    ),
    metadata: z.intersection(
      ResourceMetadataSchema,
      z.any().meta({ description: 'The associated metadata for the virtual router.' }),
    ),
    spec: z.intersection(
      VirtualRouterSpecSchema,
      z.any().meta({ description: 'The specifications of the virtual router.' }),
    ),
    status: z.intersection(
      VirtualRouterStatusSchema,
      z.any().meta({ description: 'The current status of the virtual router.' }),
    ),
    virtualRouterName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the virtual router.' }),
    ),
  })
  .meta({
    description: 'An object that represents a virtual router returned by a describe operation.',
  })

export type VirtualRouterData = z.infer<typeof VirtualRouterDataSchema>

export const CreateVirtualRouterOutputSchema = z
  .object({
    virtualRouter: z.intersection(
      VirtualRouterDataSchema,
      z
        .any()
        .meta({
          description: 'The full description of your virtual router following the create call.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateVirtualRouterOutput = z.infer<typeof CreateVirtualRouterOutputSchema>

export const VirtualNodeServiceProviderSchema = z
  .object({
    virtualNodeName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the virtual node that is acting as a service provider.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a virtual node service provider.' })

export type VirtualNodeServiceProvider = z.infer<typeof VirtualNodeServiceProviderSchema>

export const VirtualRouterServiceProviderSchema = z
  .object({
    virtualRouterName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the virtual router that is acting as a service provider.',
        }),
    ),
  })
  .meta({ description: 'An object that represents a virtual node service provider.' })

export type VirtualRouterServiceProvider = z.infer<typeof VirtualRouterServiceProviderSchema>

export const VirtualServiceProviderSchema = z
  .object({
    virtualNode: z
      .intersection(
        VirtualNodeServiceProviderSchema,
        z.any().meta({ description: 'The virtual node associated with a virtual service.' }),
      )
      .exactOptional(),
    virtualRouter: z
      .intersection(
        VirtualRouterServiceProviderSchema,
        z.any().meta({ description: 'The virtual router associated with a virtual service.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the provider for a virtual service.' })

export type VirtualServiceProvider = z.infer<typeof VirtualServiceProviderSchema>

export const VirtualServiceSpecSchema = z
  .object({
    provider: z
      .intersection(
        VirtualServiceProviderSchema,
        z
          .any()
          .meta({
            description:
              'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the specification of a virtual service.' })

export type VirtualServiceSpec = z.infer<typeof VirtualServiceSpecSchema>

export const VirtualServiceStatusCodeSchema = z.enum(['ACTIVE', 'INACTIVE', 'DELETED'])

export type VirtualServiceStatusCode = z.infer<typeof VirtualServiceStatusCodeSchema>

export const VirtualServiceStatusSchema = z
  .object({
    status: z.intersection(
      VirtualServiceStatusCodeSchema,
      z.any().meta({ description: 'The current status of the virtual service.' }),
    ),
  })
  .meta({ description: 'An object that represents the status of a virtual service.' })

export type VirtualServiceStatus = z.infer<typeof VirtualServiceStatusSchema>

export const VirtualServiceDataSchema = z
  .object({
    meshName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service mesh that the virtual service resides in.' }),
    ),
    metadata: ResourceMetadataSchema,
    spec: z.intersection(
      VirtualServiceSpecSchema,
      z.any().meta({ description: 'The specifications of the virtual service.' }),
    ),
    status: z.intersection(
      VirtualServiceStatusSchema,
      z.any().meta({ description: 'The current status of the virtual service.' }),
    ),
    virtualServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name of the virtual service.' }),
    ),
  })
  .meta({
    description: 'An object that represents a virtual service returned by a describe operation.',
  })

export type VirtualServiceData = z.infer<typeof VirtualServiceDataSchema>

export const CreateVirtualServiceOutputSchema = z
  .object({
    virtualService: z.intersection(
      VirtualServiceDataSchema,
      z
        .any()
        .meta({
          description: 'The full description of your virtual service following the create call.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateVirtualServiceOutput = z.infer<typeof CreateVirtualServiceOutputSchema>

export const DeleteGatewayRouteOutputSchema = z.object({
  gatewayRoute: z.intersection(
    GatewayRouteDataSchema,
    z.any().meta({ description: 'The gateway route that was deleted.' }),
  ),
})

export type DeleteGatewayRouteOutput = z.infer<typeof DeleteGatewayRouteOutputSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DeleteMeshOutputSchema = z
  .object({
    mesh: z.intersection(
      MeshDataSchema,
      z.any().meta({ description: 'The service mesh that was deleted.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteMeshOutput = z.infer<typeof DeleteMeshOutputSchema>

export const DeleteRouteOutputSchema = z
  .object({
    route: z.intersection(
      RouteDataSchema,
      z.any().meta({ description: 'The route that was deleted.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteRouteOutput = z.infer<typeof DeleteRouteOutputSchema>

export const DeleteVirtualGatewayOutputSchema = z.object({
  virtualGateway: z.intersection(
    VirtualGatewayDataSchema,
    z.any().meta({ description: 'The virtual gateway that was deleted.' }),
  ),
})

export type DeleteVirtualGatewayOutput = z.infer<typeof DeleteVirtualGatewayOutputSchema>

export const DeleteVirtualNodeOutputSchema = z
  .object({
    virtualNode: z.intersection(
      VirtualNodeDataSchema,
      z.any().meta({ description: 'The virtual node that was deleted.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteVirtualNodeOutput = z.infer<typeof DeleteVirtualNodeOutputSchema>

export const DeleteVirtualRouterOutputSchema = z
  .object({
    virtualRouter: z.intersection(
      VirtualRouterDataSchema,
      z.any().meta({ description: 'The virtual router that was deleted.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteVirtualRouterOutput = z.infer<typeof DeleteVirtualRouterOutputSchema>

export const DeleteVirtualServiceOutputSchema = z
  .object({
    virtualService: z.intersection(
      VirtualServiceDataSchema,
      z.any().meta({ description: 'The virtual service that was deleted.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteVirtualServiceOutput = z.infer<typeof DeleteVirtualServiceOutputSchema>

export const DescribeGatewayRouteOutputSchema = z.object({
  gatewayRoute: z.intersection(
    GatewayRouteDataSchema,
    z.any().meta({ description: 'The full description of your gateway route.' }),
  ),
})

export type DescribeGatewayRouteOutput = z.infer<typeof DescribeGatewayRouteOutputSchema>

export const DescribeMeshOutputSchema = z
  .object({
    mesh: z.intersection(
      MeshDataSchema,
      z.any().meta({ description: 'The full description of your service mesh.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeMeshOutput = z.infer<typeof DescribeMeshOutputSchema>

export const DescribeRouteOutputSchema = z
  .object({
    route: z.intersection(
      RouteDataSchema,
      z.any().meta({ description: 'The full description of your route.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeRouteOutput = z.infer<typeof DescribeRouteOutputSchema>

export const DescribeVirtualGatewayOutputSchema = z.object({
  virtualGateway: z.intersection(
    VirtualGatewayDataSchema,
    z.any().meta({ description: 'The full description of your virtual gateway.' }),
  ),
})

export type DescribeVirtualGatewayOutput = z.infer<typeof DescribeVirtualGatewayOutputSchema>

export const DescribeVirtualNodeOutputSchema = z
  .object({
    virtualNode: z.intersection(
      VirtualNodeDataSchema,
      z.any().meta({ description: 'The full description of your virtual node.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeVirtualNodeOutput = z.infer<typeof DescribeVirtualNodeOutputSchema>

export const DescribeVirtualRouterOutputSchema = z
  .object({
    virtualRouter: z.intersection(
      VirtualRouterDataSchema,
      z.any().meta({ description: 'The full description of your virtual router.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeVirtualRouterOutput = z.infer<typeof DescribeVirtualRouterOutputSchema>

export const DescribeVirtualServiceOutputSchema = z
  .object({
    virtualService: z.intersection(
      VirtualServiceDataSchema,
      z.any().meta({ description: 'The full description of your virtual service.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeVirtualServiceOutput = z.infer<typeof DescribeVirtualServiceOutputSchema>

export const GatewayRouteRefSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) for the gateway route.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    gatewayRouteName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the gateway route.' }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service mesh that the resource resides in. ' }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
    virtualGatewayName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The virtual gateway that the gateway route is associated with.' }),
    ),
  })
  .meta({ description: 'An object that represents a gateway route returned by a list operation.' })

export type GatewayRouteRef = z.infer<typeof GatewayRouteRefSchema>

export const GatewayRouteListSchema = z.array(GatewayRouteRefSchema)

export type GatewayRouteList = z.infer<typeof GatewayRouteListSchema>

export const ListGatewayRoutesOutputSchema = z.object({
  gatewayRoutes: z.intersection(
    GatewayRouteListSchema,
    z
      .any()
      .meta({
        description:
          'The list of existing gateway routes for the specified service mesh and virtual gateway.',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListGatewayRoutes</code> request. When the results of a <code>ListGatewayRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListGatewayRoutesOutput = z.infer<typeof ListGatewayRoutesOutputSchema>

export const MeshRefSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) of the service mesh.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service mesh.' }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
  })
  .meta({ description: 'An object that represents a service mesh returned by a list operation.' })

export type MeshRef = z.infer<typeof MeshRefSchema>

export const MeshListSchema = z.array(MeshRefSchema)

export type MeshList = z.infer<typeof MeshListSchema>

export const ListMeshesOutputSchema = z
  .object({
    meshes: z.intersection(
      MeshListSchema,
      z.any().meta({ description: 'The list of existing service meshes.' }),
    ),
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListMeshes</code> request. When the results of a <code>ListMeshes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListMeshesOutput = z.infer<typeof ListMeshesOutputSchema>

export const RouteRefSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) for the route.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service mesh that the route resides in.' }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    routeName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the route.' }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
    virtualRouterName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The virtual router that the route is associated with.' }),
    ),
  })
  .meta({ description: 'An object that represents a route returned by a list operation.' })

export type RouteRef = z.infer<typeof RouteRefSchema>

export const RouteListSchema = z.array(RouteRefSchema)

export type RouteList = z.infer<typeof RouteListSchema>

export const ListRoutesOutputSchema = z
  .object({
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListRoutes</code> request. When the results of a <code>ListRoutes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
    routes: z.intersection(
      RouteListSchema,
      z
        .any()
        .meta({
          description:
            'The list of existing routes for the specified service mesh and virtual router.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListRoutesOutput = z.infer<typeof ListRoutesOutputSchema>

export const TagListSchema = z.array(TagRefSchema).min(0).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceOutputSchema = z
  .object({
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListTagsForResource</code> request. When the results of a <code>ListTagsForResource</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
    tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags for the resource.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const VirtualGatewayRefSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) for the resource.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service mesh that the resource resides in.' }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
    virtualGatewayName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the resource.' }),
    ),
  })
  .meta({
    description: 'An object that represents a virtual gateway returned by a list operation.',
  })

export type VirtualGatewayRef = z.infer<typeof VirtualGatewayRefSchema>

export const VirtualGatewayListSchema = z.array(VirtualGatewayRefSchema)

export type VirtualGatewayList = z.infer<typeof VirtualGatewayListSchema>

export const ListVirtualGatewaysOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListVirtualGateways</code> request. When the results of a <code>ListVirtualGateways</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
  virtualGateways: z.intersection(
    VirtualGatewayListSchema,
    z
      .any()
      .meta({
        description: 'The list of existing virtual gateways for the specified service mesh.',
      }),
  ),
})

export type ListVirtualGatewaysOutput = z.infer<typeof ListVirtualGatewaysOutputSchema>

export const VirtualNodeRefSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) for the virtual node.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service mesh that the virtual node resides in.' }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
    virtualNodeName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the virtual node.' }),
    ),
  })
  .meta({ description: 'An object that represents a virtual node returned by a list operation.' })

export type VirtualNodeRef = z.infer<typeof VirtualNodeRefSchema>

export const VirtualNodeListSchema = z.array(VirtualNodeRefSchema)

export type VirtualNodeList = z.infer<typeof VirtualNodeListSchema>

export const ListVirtualNodesOutputSchema = z
  .object({
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListVirtualNodes</code> request. When the results of a <code>ListVirtualNodes</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
    virtualNodes: z.intersection(
      VirtualNodeListSchema,
      z
        .any()
        .meta({
          description: 'The list of existing virtual nodes for the specified service mesh.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListVirtualNodesOutput = z.infer<typeof ListVirtualNodesOutputSchema>

export const VirtualRouterRefSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) for the virtual router.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service mesh that the virtual router resides in.' }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
    virtualRouterName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the virtual router.' }),
    ),
  })
  .meta({ description: 'An object that represents a virtual router returned by a list operation.' })

export type VirtualRouterRef = z.infer<typeof VirtualRouterRefSchema>

export const VirtualRouterListSchema = z.array(VirtualRouterRefSchema)

export type VirtualRouterList = z.infer<typeof VirtualRouterListSchema>

export const ListVirtualRoutersOutputSchema = z
  .object({
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListVirtualRouters</code> request. When the results of a <code>ListVirtualRouters</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
    virtualRouters: z.intersection(
      VirtualRouterListSchema,
      z
        .any()
        .meta({
          description: 'The list of existing virtual routers for the specified service mesh.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListVirtualRoutersOutput = z.infer<typeof ListVirtualRoutersOutputSchema>

export const VirtualServiceRefSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The full Amazon Resource Name (ARN) for the virtual service.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix epoch timestamp in seconds for when the resource was created.',
        }),
    ),
    lastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp in seconds for when the resource was last updated.',
        }),
    ),
    meshName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service mesh that the virtual service resides in.' }),
    ),
    meshOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the service mesh owner. If the account ID is not your own, then it\'s the ID of the account that shared the mesh with your account. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    resourceOwner: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services IAM account ID of the resource owner. If the account ID is not your own, then it\'s the ID of the mesh owner or of another account that the mesh is shared with. For more information about mesh sharing, see <a href="https://docs.aws.amazon.com/app-mesh/latest/userguide/sharing.html">Working with shared meshes</a>.',
        }),
    ),
    version: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The version of the resource. Resources are created at version 1, and this version is incremented each time that they're updated.",
        }),
    ),
    virtualServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name of the virtual service.' }),
    ),
  })
  .meta({
    description: 'An object that represents a virtual service returned by a list operation.',
  })

export type VirtualServiceRef = z.infer<typeof VirtualServiceRefSchema>

export const VirtualServiceListSchema = z.array(VirtualServiceRefSchema)

export type VirtualServiceList = z.infer<typeof VirtualServiceListSchema>

export const ListVirtualServicesOutputSchema = z
  .object({
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListVirtualServices</code> request. When the results of a <code>ListVirtualServices</code> request exceed <code>limit</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
    virtualServices: z.intersection(
      VirtualServiceListSchema,
      z
        .any()
        .meta({
          description: 'The list of existing virtual services for the specified service mesh.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListVirtualServicesOutput = z.infer<typeof ListVirtualServicesOutputSchema>

export const TagResourceOutputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const UntagResourceOutputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const UpdateGatewayRouteOutputSchema = z.object({
  gatewayRoute: z.intersection(
    GatewayRouteDataSchema,
    z.any().meta({ description: 'A full description of the gateway route that was updated.' }),
  ),
})

export type UpdateGatewayRouteOutput = z.infer<typeof UpdateGatewayRouteOutputSchema>

export const UpdateMeshOutputSchema = z
  .object({ mesh: MeshDataSchema })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateMeshOutput = z.infer<typeof UpdateMeshOutputSchema>

export const UpdateRouteOutputSchema = z
  .object({
    route: z.intersection(
      RouteDataSchema,
      z.any().meta({ description: 'A full description of the route that was updated.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateRouteOutput = z.infer<typeof UpdateRouteOutputSchema>

export const UpdateVirtualGatewayOutputSchema = z.object({
  virtualGateway: z.intersection(
    VirtualGatewayDataSchema,
    z.any().meta({ description: 'A full description of the virtual gateway that was updated.' }),
  ),
})

export type UpdateVirtualGatewayOutput = z.infer<typeof UpdateVirtualGatewayOutputSchema>

export const UpdateVirtualNodeOutputSchema = z
  .object({
    virtualNode: z.intersection(
      VirtualNodeDataSchema,
      z.any().meta({ description: 'A full description of the virtual node that was updated.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateVirtualNodeOutput = z.infer<typeof UpdateVirtualNodeOutputSchema>

export const UpdateVirtualRouterOutputSchema = z
  .object({
    virtualRouter: z.intersection(
      VirtualRouterDataSchema,
      z.any().meta({ description: 'A full description of the virtual router that was updated.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateVirtualRouterOutput = z.infer<typeof UpdateVirtualRouterOutputSchema>

export const UpdateVirtualServiceOutputSchema = z
  .object({
    virtualService: z.intersection(
      VirtualServiceDataSchema,
      z.any().meta({ description: 'A full description of the virtual service that was updated.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateVirtualServiceOutput = z.infer<typeof UpdateVirtualServiceOutputSchema>

export const CreateGatewayRouteInputSchema = z.object({
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
    )
    .exactOptional(),
  gatewayRouteName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name to use for the gateway route.' }),
  ),
  spec: z.intersection(
    GatewayRouteSpecSchema,
    z.any().meta({ description: 'The gateway route specification to apply.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
    )
    .exactOptional(),
})

export type CreateGatewayRouteInput = z.infer<typeof CreateGatewayRouteInputSchema>

export const CreateMeshInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    meshName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name to use for the service mesh.' }),
    ),
    spec: z
      .intersection(
        MeshSpecSchema,
        z.any().meta({ description: 'The service mesh specification to apply.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateMeshInput = z.infer<typeof CreateMeshInputSchema>

export const CreateRouteInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    routeName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name to use for the route.' }),
    ),
    spec: z.intersection(
      RouteSpecSchema,
      z.any().meta({ description: 'The route specification to apply.' }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateRouteInput = z.infer<typeof CreateRouteInputSchema>

export const CreateVirtualGatewayInputSchema = z.object({
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
    )
    .exactOptional(),
  spec: z.intersection(
    VirtualGatewaySpecSchema,
    z.any().meta({ description: 'The virtual gateway specification to apply.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
    )
    .exactOptional(),
  virtualGatewayName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name to use for the virtual gateway.' }),
  ),
})

export type CreateVirtualGatewayInput = z.infer<typeof CreateVirtualGatewayInputSchema>

export const CreateVirtualNodeInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z.intersection(
      VirtualNodeSpecSchema,
      z.any().meta({ description: 'The virtual node specification to apply.' }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      )
      .exactOptional(),
    virtualNodeName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name to use for the virtual node.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateVirtualNodeInput = z.infer<typeof CreateVirtualNodeInputSchema>

export const CreateVirtualRouterInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z.intersection(
      VirtualRouterSpecSchema,
      z.any().meta({ description: 'The virtual router specification to apply.' }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      )
      .exactOptional(),
    virtualRouterName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name to use for the virtual router.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateVirtualRouterInput = z.infer<typeof CreateVirtualRouterInputSchema>

export const CreateVirtualServiceInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z.intersection(
      VirtualServiceSpecSchema,
      z.any().meta({ description: 'The virtual service specification to apply.' }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      )
      .exactOptional(),
    virtualServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name to use for the virtual service.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type CreateVirtualServiceInput = z.infer<typeof CreateVirtualServiceInputSchema>

export const DeleteGatewayRouteInputSchema = z.object({})

export type DeleteGatewayRouteInput = z.infer<typeof DeleteGatewayRouteInputSchema>

export const DeleteMeshInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteMeshInput = z.infer<typeof DeleteMeshInputSchema>

export const DeleteRouteInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteRouteInput = z.infer<typeof DeleteRouteInputSchema>

export const DeleteVirtualGatewayInputSchema = z.object({})

export type DeleteVirtualGatewayInput = z.infer<typeof DeleteVirtualGatewayInputSchema>

export const DeleteVirtualNodeInputSchema = z
  .object({})
  .meta({ description: 'Deletes a virtual node input.' })

export type DeleteVirtualNodeInput = z.infer<typeof DeleteVirtualNodeInputSchema>

export const DeleteVirtualRouterInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteVirtualRouterInput = z.infer<typeof DeleteVirtualRouterInputSchema>

export const DeleteVirtualServiceInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DeleteVirtualServiceInput = z.infer<typeof DeleteVirtualServiceInputSchema>

export const DescribeGatewayRouteInputSchema = z.object({})

export type DescribeGatewayRouteInput = z.infer<typeof DescribeGatewayRouteInputSchema>

export const DescribeMeshInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeMeshInput = z.infer<typeof DescribeMeshInputSchema>

export const DescribeRouteInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeRouteInput = z.infer<typeof DescribeRouteInputSchema>

export const DescribeVirtualGatewayInputSchema = z.object({})

export type DescribeVirtualGatewayInput = z.infer<typeof DescribeVirtualGatewayInputSchema>

export const DescribeVirtualNodeInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeVirtualNodeInput = z.infer<typeof DescribeVirtualNodeInputSchema>

export const DescribeVirtualRouterInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeVirtualRouterInput = z.infer<typeof DescribeVirtualRouterInputSchema>

export const DescribeVirtualServiceInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type DescribeVirtualServiceInput = z.infer<typeof DescribeVirtualServiceInputSchema>

export const ListGatewayRoutesLimitSchema = z.int().min(1).max(100)

export type ListGatewayRoutesLimit = z.infer<typeof ListGatewayRoutesLimitSchema>

export const ListGatewayRoutesInputSchema = z.object({})

export type ListGatewayRoutesInput = z.infer<typeof ListGatewayRoutesInputSchema>

export const ListMeshesLimitSchema = z.int().min(1).max(100)

export type ListMeshesLimit = z.infer<typeof ListMeshesLimitSchema>

export const ListMeshesInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListMeshesInput = z.infer<typeof ListMeshesInputSchema>

export const ListRoutesLimitSchema = z.int().min(1).max(100)

export type ListRoutesLimit = z.infer<typeof ListRoutesLimitSchema>

export const ListRoutesInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListRoutesInput = z.infer<typeof ListRoutesInputSchema>

export const TagsLimitSchema = z.int().min(1).max(50)

export type TagsLimit = z.infer<typeof TagsLimitSchema>

export const ListTagsForResourceInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const ListVirtualGatewaysLimitSchema = z.int().min(1).max(100)

export type ListVirtualGatewaysLimit = z.infer<typeof ListVirtualGatewaysLimitSchema>

export const ListVirtualGatewaysInputSchema = z.object({})

export type ListVirtualGatewaysInput = z.infer<typeof ListVirtualGatewaysInputSchema>

export const ListVirtualNodesLimitSchema = z.int().min(1).max(100)

export type ListVirtualNodesLimit = z.infer<typeof ListVirtualNodesLimitSchema>

export const ListVirtualNodesInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListVirtualNodesInput = z.infer<typeof ListVirtualNodesInputSchema>

export const ListVirtualRoutersLimitSchema = z.int().min(1).max(100)

export type ListVirtualRoutersLimit = z.infer<typeof ListVirtualRoutersLimitSchema>

export const ListVirtualRoutersInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListVirtualRoutersInput = z.infer<typeof ListVirtualRoutersInputSchema>

export const ListVirtualServicesLimitSchema = z.int().min(1).max(100)

export type ListVirtualServicesLimit = z.infer<typeof ListVirtualServicesLimitSchema>

export const ListVirtualServicesInputSchema = z
  .object({})
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type ListVirtualServicesInput = z.infer<typeof ListVirtualServicesInputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceInputSchema = z
  .object({
    tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = z
  .object({
    tagKeys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The keys of the tags to be removed.' }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateGatewayRouteInputSchema = z.object({
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
    )
    .exactOptional(),
  spec: z.intersection(
    GatewayRouteSpecSchema,
    z
      .any()
      .meta({
        description:
          'The new gateway route specification to apply. This overwrites the existing data.',
      }),
  ),
})

export type UpdateGatewayRouteInput = z.infer<typeof UpdateGatewayRouteInputSchema>

export const UpdateMeshInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z
      .intersection(
        MeshSpecSchema,
        z.any().meta({ description: 'The service mesh specification to apply.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateMeshInput = z.infer<typeof UpdateMeshInputSchema>

export const UpdateRouteInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z.intersection(
      RouteSpecSchema,
      z
        .any()
        .meta({
          description: 'The new route specification to apply. This overwrites the existing data.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateRouteInput = z.infer<typeof UpdateRouteInputSchema>

export const UpdateVirtualGatewayInputSchema = z.object({
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        }),
    )
    .exactOptional(),
  spec: z.intersection(
    VirtualGatewaySpecSchema,
    z
      .any()
      .meta({
        description:
          'The new virtual gateway specification to apply. This overwrites the existing data.',
      }),
  ),
})

export type UpdateVirtualGatewayInput = z.infer<typeof UpdateVirtualGatewayInputSchema>

export const UpdateVirtualNodeInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z.intersection(
      VirtualNodeSpecSchema,
      z
        .any()
        .meta({
          description:
            'The new virtual node specification to apply. This overwrites the existing data.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateVirtualNodeInput = z.infer<typeof UpdateVirtualNodeInputSchema>

export const UpdateVirtualRouterInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z.intersection(
      VirtualRouterSpecSchema,
      z
        .any()
        .meta({
          description:
            'The new virtual router specification to apply. This overwrites the existing data.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateVirtualRouterInput = z.infer<typeof UpdateVirtualRouterInputSchema>

export const UpdateVirtualServiceInputSchema = z
  .object({
    clientToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
      )
      .exactOptional(),
    spec: z.intersection(
      VirtualServiceSpecSchema,
      z
        .any()
        .meta({
          description:
            'The new virtual service specification to apply. This overwrites the existing data.',
        }),
    ),
  })
  .meta({ description: '<zonbook></zonbook><xhtml></xhtml>' })

export type UpdateVirtualServiceInput = z.infer<typeof UpdateVirtualServiceInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler =
  defineHandler({
    param: z.object({
      meshName: z.string().min(1).max(255),
      virtualGatewayName: z.string().min(1).max(255),
    }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      meshOwner: z.string().length(12).exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ListGatewayRoutesOutputSchema,
  })

export const putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler =
  defineHandler({
    param: z.object({
      meshName: z.string().min(1).max(255),
      virtualGatewayName: z.string().min(1).max(255),
    }),
    query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      clientToken: z
        .string()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        })
        .exactOptional(),
      gatewayRouteName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The name to use for the gateway route.' }),
      spec: z
        .object({
          grpcRoute: z
            .intersection(
              GrpcGatewayRouteSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that represents the specification of a gRPC gateway route.',
                }),
            )
            .exactOptional(),
          http2Route: z
            .intersection(
              HttpGatewayRouteSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that represents the specification of an HTTP/2 gateway route.',
                }),
            )
            .exactOptional(),
          httpRoute: z
            .intersection(
              HttpGatewayRouteSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that represents the specification of an HTTP gateway route.',
                }),
            )
            .exactOptional(),
          priority: z
            .intersection(
              GatewayRoutePrioritySchema,
              z.any().meta({ description: 'The ordering of the gateway routes spec.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'An object that represents a gateway route specification. Specify one gateway route type.',
        }),
      tags: z
        .array(TagRefSchema)
        .min(0)
        .max(50)
        .meta({
          description:
            'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        })
        .exactOptional(),
    }),
    response: CreateGatewayRouteOutputSchema,
  })

export const getV20190125MeshesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMeshesOutputSchema,
})

export const putV20190125MeshesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    meshName: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name to use for the service mesh.' }),
    spec: z
      .object({
        egressFilter: z
          .intersection(
            EgressFilterSchema,
            z.any().meta({ description: 'The egress filter rules for the service mesh.' }),
          )
          .exactOptional(),
        serviceDiscovery: MeshServiceDiscoverySchema.exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a service mesh.' })
      .exactOptional(),
    tags: z
      .array(TagRefSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      })
      .exactOptional(),
  }),
  response: CreateMeshOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualRouterName: z.string().min(1).max(255),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    meshOwner: z.string().length(12).exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRoutesOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualRouterName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    routeName: z.string().min(1).max(255).meta({ description: 'The name to use for the route.' }),
    spec: z
      .object({
        grpcRoute: z
          .intersection(
            GrpcRouteSchema,
            z
              .any()
              .meta({
                description: 'An object that represents the specification of a gRPC route.',
              }),
          )
          .exactOptional(),
        http2Route: z
          .intersection(
            HttpRouteSchema,
            z
              .any()
              .meta({
                description: 'An object that represents the specification of an HTTP/2 route.',
              }),
          )
          .exactOptional(),
        httpRoute: z
          .intersection(
            HttpRouteSchema,
            z
              .any()
              .meta({
                description: 'An object that represents the specification of an HTTP route.',
              }),
          )
          .exactOptional(),
        priority: z
          .intersection(
            RoutePrioritySchema,
            z
              .any()
              .meta({
                description:
                  'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
              }),
          )
          .exactOptional(),
        tcpRoute: z
          .intersection(
            TcpRouteSchema,
            z
              .any()
              .meta({ description: 'An object that represents the specification of a TCP route.' }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'An object that represents a route specification. Specify one route type.',
      }),
    tags: z
      .array(TagRefSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      })
      .exactOptional(),
  }),
  response: CreateRouteOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualGatewaysHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    meshOwner: z.string().length(12).exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVirtualGatewaysOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualGatewaysHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        backendDefaults: z
          .intersection(
            VirtualGatewayBackendDefaultsSchema,
            z
              .any()
              .meta({
                description: 'A reference to an object that represents the defaults for backends.',
              }),
          )
          .exactOptional(),
        listeners: z
          .intersection(
            VirtualGatewayListenersSchema,
            z
              .any()
              .meta({
                description:
                  'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
              }),
          )
          .exactOptional(),
        logging: VirtualGatewayLoggingSchema.exactOptional(),
      })
      .meta({
        description: 'An object that represents the specification of a service mesh resource.',
      }),
    tags: z
      .array(TagRefSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      })
      .exactOptional(),
    virtualGatewayName: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name to use for the virtual gateway.' }),
  }),
  response: CreateVirtualGatewayOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualNodesHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    meshOwner: z.string().length(12).exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVirtualNodesOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualNodesHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        backendDefaults: z
          .intersection(
            BackendDefaultsSchema,
            z
              .any()
              .meta({
                description: 'A reference to an object that represents the defaults for backends.',
              }),
          )
          .exactOptional(),
        backends: z
          .intersection(
            BackendsSchema,
            z
              .any()
              .meta({
                description:
                  'The backends that the virtual node is expected to send outbound traffic to.',
              }),
          )
          .exactOptional(),
        listeners: z
          .intersection(
            ListenersSchema,
            z
              .any()
              .meta({
                description:
                  'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
              }),
          )
          .exactOptional(),
        logging: z
          .intersection(
            LoggingSchema,
            z
              .any()
              .meta({
                description:
                  'The inbound and outbound access logging information for the virtual node.',
              }),
          )
          .exactOptional(),
        serviceDiscovery: z
          .intersection(
            ServiceDiscoverySchema,
            z
              .any()
              .meta({
                description:
                  'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a virtual node.' }),
    tags: z
      .array(TagRefSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      })
      .exactOptional(),
    virtualNodeName: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name to use for the virtual node.' }),
  }),
  response: CreateVirtualNodeOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRoutersHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    meshOwner: z.string().length(12).exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVirtualRoutersOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualRoutersHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        listeners: z
          .intersection(
            VirtualRouterListenersSchema,
            z
              .any()
              .meta({
                description:
                  'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a virtual router.' }),
    tags: z
      .array(TagRefSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      })
      .exactOptional(),
    virtualRouterName: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name to use for the virtual router.' }),
  }),
  response: CreateVirtualRouterOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualServicesHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    meshOwner: z.string().length(12).exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVirtualServicesOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualServicesHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        provider: z
          .intersection(
            VirtualServiceProviderSchema,
            z
              .any()
              .meta({
                description:
                  'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a virtual service.' }),
    tags: z
      .array(TagRefSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      })
      .exactOptional(),
    virtualServiceName: z
      .string()
      .meta({ description: 'The name to use for the virtual service.' }),
  }),
  response: CreateVirtualServiceOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler =
  defineHandler({
    param: z.object({
      gatewayRouteName: z.string().min(1).max(255),
      meshName: z.string().min(1).max(255),
      virtualGatewayName: z.string().min(1).max(255),
    }),
    query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DescribeGatewayRouteOutputSchema,
  })

export const putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler =
  defineHandler({
    param: z.object({
      gatewayRouteName: z.string().min(1).max(255),
      meshName: z.string().min(1).max(255),
      virtualGatewayName: z.string().min(1).max(255),
    }),
    query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      clientToken: z
        .string()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        })
        .exactOptional(),
      spec: z
        .object({
          grpcRoute: z
            .intersection(
              GrpcGatewayRouteSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that represents the specification of a gRPC gateway route.',
                }),
            )
            .exactOptional(),
          http2Route: z
            .intersection(
              HttpGatewayRouteSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that represents the specification of an HTTP/2 gateway route.',
                }),
            )
            .exactOptional(),
          httpRoute: z
            .intersection(
              HttpGatewayRouteSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that represents the specification of an HTTP gateway route.',
                }),
            )
            .exactOptional(),
          priority: z
            .intersection(
              GatewayRoutePrioritySchema,
              z.any().meta({ description: 'The ordering of the gateway routes spec.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'An object that represents a gateway route specification. Specify one gateway route type.',
        }),
    }),
    response: UpdateGatewayRouteOutputSchema,
  })

export const deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler =
  defineHandler({
    param: z.object({
      gatewayRouteName: z.string().min(1).max(255),
      meshName: z.string().min(1).max(255),
      virtualGatewayName: z.string().min(1).max(255),
    }),
    query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeleteGatewayRouteOutputSchema,
  })

export const getV20190125MeshesMeshNameHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeMeshOutputSchema,
})

export const putV20190125MeshesMeshNameHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        egressFilter: z
          .intersection(
            EgressFilterSchema,
            z.any().meta({ description: 'The egress filter rules for the service mesh.' }),
          )
          .exactOptional(),
        serviceDiscovery: MeshServiceDiscoverySchema.exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a service mesh.' })
      .exactOptional(),
  }),
  response: UpdateMeshOutputSchema,
})

export const deleteV20190125MeshesMeshNameHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMeshOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler =
  defineHandler({
    param: z.object({
      meshName: z.string().min(1).max(255),
      routeName: z.string().min(1).max(255),
      virtualRouterName: z.string().min(1).max(255),
    }),
    query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DescribeRouteOutputSchema,
  })

export const putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler =
  defineHandler({
    param: z.object({
      meshName: z.string().min(1).max(255),
      routeName: z.string().min(1).max(255),
      virtualRouterName: z.string().min(1).max(255),
    }),
    query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      clientToken: z
        .string()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        })
        .exactOptional(),
      spec: z
        .object({
          grpcRoute: z
            .intersection(
              GrpcRouteSchema,
              z
                .any()
                .meta({
                  description: 'An object that represents the specification of a gRPC route.',
                }),
            )
            .exactOptional(),
          http2Route: z
            .intersection(
              HttpRouteSchema,
              z
                .any()
                .meta({
                  description: 'An object that represents the specification of an HTTP/2 route.',
                }),
            )
            .exactOptional(),
          httpRoute: z
            .intersection(
              HttpRouteSchema,
              z
                .any()
                .meta({
                  description: 'An object that represents the specification of an HTTP route.',
                }),
            )
            .exactOptional(),
          priority: z
            .intersection(
              RoutePrioritySchema,
              z
                .any()
                .meta({
                  description:
                    'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                }),
            )
            .exactOptional(),
          tcpRoute: z
            .intersection(
              TcpRouteSchema,
              z
                .any()
                .meta({
                  description: 'An object that represents the specification of a TCP route.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'An object that represents a route specification. Specify one route type.',
        }),
    }),
    response: UpdateRouteOutputSchema,
  })

export const deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler =
  defineHandler({
    param: z.object({
      meshName: z.string().min(1).max(255),
      routeName: z.string().min(1).max(255),
      virtualRouterName: z.string().min(1).max(255),
    }),
    query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeleteRouteOutputSchema,
  })

export const getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualGatewayName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeVirtualGatewayOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualGatewayName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        backendDefaults: z
          .intersection(
            VirtualGatewayBackendDefaultsSchema,
            z
              .any()
              .meta({
                description: 'A reference to an object that represents the defaults for backends.',
              }),
          )
          .exactOptional(),
        listeners: z
          .intersection(
            VirtualGatewayListenersSchema,
            z
              .any()
              .meta({
                description:
                  'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
              }),
          )
          .exactOptional(),
        logging: VirtualGatewayLoggingSchema.exactOptional(),
      })
      .meta({
        description: 'An object that represents the specification of a service mesh resource.',
      }),
  }),
  response: UpdateVirtualGatewayOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualGatewayName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteVirtualGatewayOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualNodeName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeVirtualNodeOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualNodeName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        backendDefaults: z
          .intersection(
            BackendDefaultsSchema,
            z
              .any()
              .meta({
                description: 'A reference to an object that represents the defaults for backends.',
              }),
          )
          .exactOptional(),
        backends: z
          .intersection(
            BackendsSchema,
            z
              .any()
              .meta({
                description:
                  'The backends that the virtual node is expected to send outbound traffic to.',
              }),
          )
          .exactOptional(),
        listeners: z
          .intersection(
            ListenersSchema,
            z
              .any()
              .meta({
                description:
                  'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
              }),
          )
          .exactOptional(),
        logging: z
          .intersection(
            LoggingSchema,
            z
              .any()
              .meta({
                description:
                  'The inbound and outbound access logging information for the virtual node.',
              }),
          )
          .exactOptional(),
        serviceDiscovery: z
          .intersection(
            ServiceDiscoverySchema,
            z
              .any()
              .meta({
                description:
                  'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a virtual node.' }),
  }),
  response: UpdateVirtualNodeOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualNodeName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteVirtualNodeOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualRouterName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeVirtualRouterOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualRouterName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        listeners: z
          .intersection(
            VirtualRouterListenersSchema,
            z
              .any()
              .meta({
                description:
                  'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a virtual router.' }),
  }),
  response: UpdateVirtualRouterOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler = defineHandler({
  param: z.object({
    meshName: z.string().min(1).max(255),
    virtualRouterName: z.string().min(1).max(255),
  }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteVirtualRouterOutputSchema,
})

export const getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255), virtualServiceName: z.string() }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeVirtualServiceOutputSchema,
})

export const putV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255), virtualServiceName: z.string() }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      })
      .exactOptional(),
    spec: z
      .object({
        provider: z
          .intersection(
            VirtualServiceProviderSchema,
            z
              .any()
              .meta({
                description:
                  'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that represents the specification of a virtual service.' }),
  }),
  response: UpdateVirtualServiceOutputSchema,
})

export const deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler = defineHandler({
  param: z.object({ meshName: z.string().min(1).max(255), virtualServiceName: z.string() }),
  query: z.object({ meshOwner: z.string().length(12).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteVirtualServiceOutputSchema,
})

export const getV20190125TagsResourceArnHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    resourceArn: z.string(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceOutputSchema,
})

export const putV20190125TagResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .array(TagRefSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
  }),
  response: TagResourceOutputSchema,
})

export const putV20190125UntagResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tagKeys: z
      .array(TagKeySchema)
      .min(0)
      .max(50)
      .meta({ description: 'The keys of the tags to be removed.' }),
  }),
  response: UntagResourceOutputSchema,
})
