import { Type, type Static } from 'typebox'

export const CloseTunnelResponseSchema = Type.Object({})

export type CloseTunnelResponse = Static<typeof CloseTunnelResponseSchema>

export const TunnelIdSchema = Type.String({ pattern: '[a-zA-Z0-9_\\-+=:]{1,128}' })

export type TunnelId = Static<typeof TunnelIdSchema>

export const DeleteFlagSchema = Type.Boolean()

export type DeleteFlag = Static<typeof DeleteFlagSchema>

export const CloseTunnelRequestSchema = Type.Object({
  tunnelId: Type.Intersect([
    TunnelIdSchema,
    Type.Any({ description: 'The ID of the tunnel to close.' }),
  ]),
  delete: Type.Optional(
    Type.Intersect([
      DeleteFlagSchema,
      Type.Any({
        description: 'When set to true, IoT Secure Tunneling deletes the tunnel data immediately.',
      }),
    ]),
  ),
})

export type CloseTunnelRequest = Static<typeof CloseTunnelRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const TunnelArnSchema = Type.String({ minLength: 1, maxLength: 1600 })

export type TunnelArn = Static<typeof TunnelArnSchema>

export const TunnelStatusSchema = Type.Union([Type.Literal('OPEN'), Type.Literal('CLOSED')])

export type TunnelStatus = Static<typeof TunnelStatusSchema>

export const ConnectionStatusSchema = Type.Union([
  Type.Literal('CONNECTED'),
  Type.Literal('DISCONNECTED'),
])

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const DateTypeSchema = Type.String({ format: 'date-time' })

export type DateType = Static<typeof DateTypeSchema>

export const ConnectionStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ConnectionStatusSchema,
        Type.Any({
          description:
            'The connection status of the tunnel. Valid values are <code>CONNECTED</code> and <code>DISCONNECTED</code>.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The last time the connection status was updated.' }),
      ]),
    ),
  },
  { description: 'The state of a connection.' },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const DescriptionSchema = Type.String({ pattern: '[^\\p{C}]{1,2048}' })

export type Description = Static<typeof DescriptionSchema>

export const ThingNameSchema = Type.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingName = Static<typeof ThingNameSchema>

export const ServiceSchema = Type.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type Service = Static<typeof ServiceSchema>

export const ServiceListSchema = Type.Array(ServiceSchema, { minItems: 1 })

export type ServiceList = Static<typeof ServiceListSchema>

export const DestinationConfigSchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({ description: 'The name of the IoT thing to which you want to connect.' }),
      ]),
    ),
    services: Type.Intersect([
      ServiceListSchema,
      Type.Any({
        description:
          'A list of service names that identify the target application. The IoT client running on the destination device reads this value and uses it to look up a port or an IP address and a port. The IoT client instantiates the local proxy, which uses this information to connect to the destination application.',
      }),
    ]),
  },
  { description: 'The destination configuration.' },
)

export type DestinationConfig = Static<typeof DestinationConfigSchema>

export const TimeoutInMinSchema = Type.Integer({ minimum: 1, maximum: 720 })

export type TimeoutInMin = Static<typeof TimeoutInMinSchema>

export const TimeoutConfigSchema = Type.Object(
  {
    maxLifetimeTimeoutMinutes: Type.Optional(
      Type.Intersect([
        TimeoutInMinSchema,
        Type.Any({
          description:
            'The maximum amount of time (in minutes) a tunnel can remain open. If not specified, maxLifetimeTimeoutMinutes defaults to 720 minutes. Valid values are from 1 minute to 12 hours (720 minutes) ',
        }),
      ]),
    ),
  },
  { description: 'Tunnel timeout configuration.' },
)

export type TimeoutConfig = Static<typeof TimeoutConfigSchema>

export const TagKeySchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
  },
  {
    description:
      'An arbitary key/value pair used to add searchable metadata to secure tunnel resources.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { minItems: 1, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const TunnelSchema = Type.Object(
  {
    tunnelId: Type.Optional(
      Type.Intersect([
        TunnelIdSchema,
        Type.Any({ description: 'A unique alpha-numeric ID that identifies a tunnel.' }),
      ]),
    ),
    tunnelArn: Type.Optional(
      Type.Intersect([
        TunnelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a tunnel.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TunnelStatusSchema,
        Type.Any({ description: 'The status of a tunnel. Valid values are: Open and Closed.' }),
      ]),
    ),
    sourceConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The connection state of the source application.' }),
      ]),
    ),
    destinationConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The connection state of the destination application.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the tunnel.' }),
      ]),
    ),
    destinationConfig: Type.Optional(
      Type.Intersect([
        DestinationConfigSchema,
        Type.Any({
          description:
            'The destination configuration that specifies the thing name of the destination device and a service name that the local proxy uses to connect to the destination application.',
        }),
      ]),
    ),
    timeoutConfig: Type.Optional(
      Type.Intersect([
        TimeoutConfigSchema,
        Type.Any({ description: 'Timeout configuration for the tunnel.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tag metadata associated with the secure tunnel.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The time when the tunnel was created.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The last time the tunnel was updated.' }),
      ]),
    ),
  },
  { description: 'A connection between a source computer and a destination device.' },
)

export type Tunnel = Static<typeof TunnelSchema>

export const DescribeTunnelResponseSchema = Type.Object({
  tunnel: Type.Optional(
    Type.Intersect([TunnelSchema, Type.Any({ description: 'The tunnel being described.' })]),
  ),
})

export type DescribeTunnelResponse = Static<typeof DescribeTunnelResponseSchema>

export const DescribeTunnelRequestSchema = Type.Object({
  tunnelId: Type.Intersect([TunnelIdSchema, Type.Any({ description: 'The tunnel to describe.' })]),
})

export type DescribeTunnelRequest = Static<typeof DescribeTunnelRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags for the specified resource.' }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({ minLength: 1, maxLength: 1011 })

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  resourceArn: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({ description: 'The resource ARN.' }),
  ]),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TunnelSummarySchema = Type.Object(
  {
    tunnelId: Type.Optional(
      Type.Intersect([
        TunnelIdSchema,
        Type.Any({ description: 'The unique alpha-numeric identifier for the tunnel.' }),
      ]),
    ),
    tunnelArn: Type.Optional(
      Type.Intersect([
        TunnelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the tunnel. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TunnelStatusSchema,
        Type.Any({ description: 'The status of a tunnel. Valid values are: Open and Closed.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the tunnel.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The time the tunnel was created.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The time the tunnel was last updated.' }),
      ]),
    ),
  },
  { description: 'Information about the tunnel.' },
)

export type TunnelSummary = Static<typeof TunnelSummarySchema>

export const TunnelSummaryListSchema = Type.Array(TunnelSummarySchema)

export type TunnelSummaryList = Static<typeof TunnelSummaryListSchema>

export const NextTokenSchema = Type.String({ pattern: '[a-zA-Z0-9_=-]{1,4096}' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListTunnelsResponseSchema = Type.Object({
  tunnelSummaries: Type.Optional(
    Type.Intersect([
      TunnelSummaryListSchema,
      Type.Any({
        description: 'A short description of the tunnels in an Amazon Web Services account.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token to use to get the next set of results, or null if there are no additional results.',
      }),
    ]),
  ),
})

export type ListTunnelsResponse = Static<typeof ListTunnelsResponseSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListTunnelsRequestSchema = Type.Object({
  thingName: Type.Optional(
    Type.Intersect([
      ThingNameSchema,
      Type.Any({
        description: 'The name of the IoT thing associated with the destination device.',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to return at once.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'To retrieve the next set of results, the nextToken value from a previous response; otherwise null to receive the first set of results.',
      }),
    ]),
  ),
})

export type ListTunnelsRequest = Static<typeof ListTunnelsRequestSchema>

export const ClientAccessTokenSchema = Type.String()

export type ClientAccessToken = Static<typeof ClientAccessTokenSchema>

export const OpenTunnelResponseSchema = Type.Object({
  tunnelId: Type.Optional(
    Type.Intersect([
      TunnelIdSchema,
      Type.Any({ description: 'A unique alpha-numeric tunnel ID.' }),
    ]),
  ),
  tunnelArn: Type.Optional(
    Type.Intersect([
      TunnelArnSchema,
      Type.Any({ description: 'The Amazon Resource Name for the tunnel.' }),
    ]),
  ),
  sourceAccessToken: Type.Optional(
    Type.Intersect([
      ClientAccessTokenSchema,
      Type.Any({
        description:
          'The access token the source local proxy uses to connect to IoT Secure Tunneling.',
      }),
    ]),
  ),
  destinationAccessToken: Type.Optional(
    Type.Intersect([
      ClientAccessTokenSchema,
      Type.Any({
        description:
          'The access token the destination local proxy uses to connect to IoT Secure Tunneling.',
      }),
    ]),
  ),
})

export type OpenTunnelResponse = Static<typeof OpenTunnelResponseSchema>

export const OpenTunnelRequestSchema = Type.Object({
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'A short text description of the tunnel. ' }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagListSchema, Type.Any({ description: 'A collection of tag metadata.' })]),
  ),
  destinationConfig: Type.Optional(
    Type.Intersect([
      DestinationConfigSchema,
      Type.Any({ description: 'The destination configuration for the OpenTunnel request.' }),
    ]),
  ),
  timeoutConfig: Type.Optional(
    Type.Intersect([
      TimeoutConfigSchema,
      Type.Any({ description: 'Timeout configuration for a tunnel.' }),
    ]),
  ),
})

export type OpenTunnelRequest = Static<typeof OpenTunnelRequestSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const RotateTunnelAccessTokenResponseSchema = Type.Object({
  tunnelArn: Type.Optional(
    Type.Intersect([
      TunnelArnSchema,
      Type.Any({ description: 'The Amazon Resource Name for the tunnel.' }),
    ]),
  ),
  sourceAccessToken: Type.Optional(
    Type.Intersect([
      ClientAccessTokenSchema,
      Type.Any({
        description:
          'The client access token that the source local proxy uses to connect to IoT Secure Tunneling.',
      }),
    ]),
  ),
  destinationAccessToken: Type.Optional(
    Type.Intersect([
      ClientAccessTokenSchema,
      Type.Any({
        description:
          'The client access token that the destination local proxy uses to connect to IoT Secure Tunneling.',
      }),
    ]),
  ),
})

export type RotateTunnelAccessTokenResponse = Static<typeof RotateTunnelAccessTokenResponseSchema>

export const ClientModeSchema = Type.Union([
  Type.Literal('SOURCE'),
  Type.Literal('DESTINATION'),
  Type.Literal('ALL'),
])

export type ClientMode = Static<typeof ClientModeSchema>

export const RotateTunnelAccessTokenRequestSchema = Type.Object({
  tunnelId: Type.Intersect([
    TunnelIdSchema,
    Type.Any({ description: 'The tunnel for which you want to rotate the access tokens.' }),
  ]),
  clientMode: Type.Intersect([
    ClientModeSchema,
    Type.Any({
      description:
        'The mode of the client that will use the client token, which can be either the source or destination, or both source and destination.',
    }),
  ]),
  destinationConfig: Type.Optional(DestinationConfigSchema),
})

export type RotateTunnelAccessTokenRequest = Static<typeof RotateTunnelAccessTokenRequestSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object({
  resourceArn: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({ description: 'The ARN of the resource.' }),
  ]),
  tags: Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the resource.' })]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object({
  resourceArn: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({ description: 'The resource ARN.' }),
  ]),
  tagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({ description: 'The keys of the tags to remove.' }),
  ]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
