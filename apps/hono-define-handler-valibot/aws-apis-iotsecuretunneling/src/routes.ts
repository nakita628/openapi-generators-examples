import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CloseTunnelResponseSchema = v.partial(v.object({}))

export type CloseTunnelResponse = v.InferOutput<typeof CloseTunnelResponseSchema>

export const TunnelIdSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-+=:]{1,128}/))

export type TunnelId = v.InferOutput<typeof TunnelIdSchema>

export const DeleteFlagSchema = v.boolean()

export type DeleteFlag = v.InferOutput<typeof DeleteFlagSchema>

export const CloseTunnelRequestSchema = v.object({
  tunnelId: v.intersect([
    TunnelIdSchema,
    v.pipe(v.any(), v.description('The ID of the tunnel to close.')),
  ]),
  delete: v.optional(
    v.intersect([
      DeleteFlagSchema,
      v.pipe(
        v.any(),
        v.description(
          'When set to true, IoT Secure Tunneling deletes the tunnel data immediately.',
        ),
      ),
    ]),
  ),
})

export type CloseTunnelRequest = v.InferOutput<typeof CloseTunnelRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const TunnelArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type TunnelArn = v.InferOutput<typeof TunnelArnSchema>

export const TunnelStatusSchema = v.picklist(['OPEN', 'CLOSED'])

export type TunnelStatus = v.InferOutput<typeof TunnelStatusSchema>

export const ConnectionStatusSchema = v.picklist(['CONNECTED', 'DISCONNECTED'])

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const DateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateType = v.InferOutput<typeof DateTypeSchema>

export const ConnectionStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The connection status of the tunnel. Valid values are <code>CONNECTED</code> and <code>DISCONNECTED</code>.',
          ),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The last time the connection status was updated.')),
      ]),
    }),
  ),
  v.description('The state of a connection.'),
)

export type ConnectionState = v.InferOutput<typeof ConnectionStateSchema>

export const DescriptionSchema = v.pipe(v.string(), v.regex(/[^\p{C}]{1,2048}/u))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ThingNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingName = v.InferOutput<typeof ThingNameSchema>

export const ServiceSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceListSchema = v.pipe(v.array(ServiceSchema), v.minLength(1))

export type ServiceList = v.InferOutput<typeof ServiceListSchema>

export const DestinationConfigSchema = v.pipe(
  v.object({
    thingName: v.optional(
      v.intersect([
        ThingNameSchema,
        v.pipe(v.any(), v.description('The name of the IoT thing to which you want to connect.')),
      ]),
    ),
    services: v.intersect([
      ServiceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of service names that identify the target application. The IoT client running on the destination device reads this value and uses it to look up a port or an IP address and a port. The IoT client instantiates the local proxy, which uses this information to connect to the destination application.',
        ),
      ),
    ]),
  }),
  v.description('The destination configuration.'),
)

export type DestinationConfig = v.InferOutput<typeof DestinationConfigSchema>

export const TimeoutInMinSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(720))

export type TimeoutInMin = v.InferOutput<typeof TimeoutInMinSchema>

export const TimeoutConfigSchema = v.pipe(
  v.partial(
    v.object({
      maxLifetimeTimeoutMinutes: v.intersect([
        TimeoutInMinSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of time (in minutes) a tunnel can remain open. If not specified, maxLifetimeTimeoutMinutes defaults to 720 minutes. Valid values are from 1 minute to 12 hours (720 minutes) ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Tunnel timeout configuration.'),
)

export type TimeoutConfig = v.InferOutput<typeof TimeoutConfigSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
  }),
  v.description(
    'An arbitary key/value pair used to add searchable metadata to secure tunnel resources.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const TunnelSchema = v.pipe(
  v.partial(
    v.object({
      tunnelId: v.intersect([
        TunnelIdSchema,
        v.pipe(v.any(), v.description('A unique alpha-numeric ID that identifies a tunnel.')),
      ]),
      tunnelArn: v.intersect([
        TunnelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a tunnel.')),
      ]),
      status: v.intersect([
        TunnelStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of a tunnel. Valid values are: Open and Closed.'),
        ),
      ]),
      sourceConnectionState: v.intersect([
        ConnectionStateSchema,
        v.pipe(v.any(), v.description('The connection state of the source application.')),
      ]),
      destinationConnectionState: v.intersect([
        ConnectionStateSchema,
        v.pipe(v.any(), v.description('The connection state of the destination application.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the tunnel.')),
      ]),
      destinationConfig: v.intersect([
        DestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination configuration that specifies the thing name of the destination device and a service name that the local proxy uses to connect to the destination application.',
          ),
        ),
      ]),
      timeoutConfig: v.intersect([
        TimeoutConfigSchema,
        v.pipe(v.any(), v.description('Timeout configuration for the tunnel.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tag metadata associated with the secure tunnel.')),
      ]),
      createdAt: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The time when the tunnel was created.')),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The last time the tunnel was updated.')),
      ]),
    }),
  ),
  v.description('A connection between a source computer and a destination device.'),
)

export type Tunnel = v.InferOutput<typeof TunnelSchema>

export const DescribeTunnelResponseSchema = v.partial(
  v.object({
    tunnel: v.intersect([
      TunnelSchema,
      v.pipe(v.any(), v.description('The tunnel being described.')),
    ]),
  }),
)

export type DescribeTunnelResponse = v.InferOutput<typeof DescribeTunnelResponseSchema>

export const DescribeTunnelRequestSchema = v.object({
  tunnelId: v.intersect([
    TunnelIdSchema,
    v.pipe(v.any(), v.description('The tunnel to describe.')),
  ]),
})

export type DescribeTunnelRequest = v.InferOutput<typeof DescribeTunnelRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags for the specified resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The resource ARN.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TunnelSummarySchema = v.pipe(
  v.partial(
    v.object({
      tunnelId: v.intersect([
        TunnelIdSchema,
        v.pipe(v.any(), v.description('The unique alpha-numeric identifier for the tunnel.')),
      ]),
      tunnelArn: v.intersect([
        TunnelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the tunnel. ')),
      ]),
      status: v.intersect([
        TunnelStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of a tunnel. Valid values are: Open and Closed.'),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the tunnel.')),
      ]),
      createdAt: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The time the tunnel was created.')),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The time the tunnel was last updated.')),
      ]),
    }),
  ),
  v.description('Information about the tunnel.'),
)

export type TunnelSummary = v.InferOutput<typeof TunnelSummarySchema>

export const TunnelSummaryListSchema = v.array(TunnelSummarySchema)

export type TunnelSummaryList = v.InferOutput<typeof TunnelSummaryListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_=-]{1,4096}/))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListTunnelsResponseSchema = v.partial(
  v.object({
    tunnelSummaries: v.intersect([
      TunnelSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('A short description of the tunnels in an Amazon Web Services account.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListTunnelsResponse = v.InferOutput<typeof ListTunnelsResponseSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListTunnelsRequestSchema = v.partial(
  v.object({
    thingName: v.intersect([
      ThingNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IoT thing associated with the destination device.'),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return at once.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'To retrieve the next set of results, the nextToken value from a previous response; otherwise null to receive the first set of results.',
        ),
      ),
    ]),
  }),
)

export type ListTunnelsRequest = v.InferOutput<typeof ListTunnelsRequestSchema>

export const ClientAccessTokenSchema = v.string()

export type ClientAccessToken = v.InferOutput<typeof ClientAccessTokenSchema>

export const OpenTunnelResponseSchema = v.partial(
  v.object({
    tunnelId: v.intersect([
      TunnelIdSchema,
      v.pipe(v.any(), v.description('A unique alpha-numeric tunnel ID.')),
    ]),
    tunnelArn: v.intersect([
      TunnelArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name for the tunnel.')),
    ]),
    sourceAccessToken: v.intersect([
      ClientAccessTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The access token the source local proxy uses to connect to IoT Secure Tunneling.',
        ),
      ),
    ]),
    destinationAccessToken: v.intersect([
      ClientAccessTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The access token the destination local proxy uses to connect to IoT Secure Tunneling.',
        ),
      ),
    ]),
  }),
)

export type OpenTunnelResponse = v.InferOutput<typeof OpenTunnelResponseSchema>

export const OpenTunnelRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A short text description of the tunnel. ')),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of tag metadata.')),
    ]),
    destinationConfig: v.intersect([
      DestinationConfigSchema,
      v.pipe(v.any(), v.description('The destination configuration for the OpenTunnel request.')),
    ]),
    timeoutConfig: v.intersect([
      TimeoutConfigSchema,
      v.pipe(v.any(), v.description('Timeout configuration for a tunnel.')),
    ]),
  }),
)

export type OpenTunnelRequest = v.InferOutput<typeof OpenTunnelRequestSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const RotateTunnelAccessTokenResponseSchema = v.partial(
  v.object({
    tunnelArn: v.intersect([
      TunnelArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name for the tunnel.')),
    ]),
    sourceAccessToken: v.intersect([
      ClientAccessTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The client access token that the source local proxy uses to connect to IoT Secure Tunneling.',
        ),
      ),
    ]),
    destinationAccessToken: v.intersect([
      ClientAccessTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The client access token that the destination local proxy uses to connect to IoT Secure Tunneling.',
        ),
      ),
    ]),
  }),
)

export type RotateTunnelAccessTokenResponse = v.InferOutput<
  typeof RotateTunnelAccessTokenResponseSchema
>

export const ClientModeSchema = v.picklist(['SOURCE', 'DESTINATION', 'ALL'])

export type ClientMode = v.InferOutput<typeof ClientModeSchema>

export const RotateTunnelAccessTokenRequestSchema = v.object({
  tunnelId: v.intersect([
    TunnelIdSchema,
    v.pipe(v.any(), v.description('The tunnel for which you want to rotate the access tokens.')),
  ]),
  clientMode: v.intersect([
    ClientModeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The mode of the client that will use the client token, which can be either the source or destination, or both source and destination.',
      ),
    ),
  ]),
  destinationConfig: v.optional(DestinationConfigSchema),
})

export type RotateTunnelAccessTokenRequest = v.InferOutput<
  typeof RotateTunnelAccessTokenRequestSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The ARN of the resource.')),
  ]),
  tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The resource ARN.')),
  ]),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The keys of the tags to remove.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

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

export const postXAmzTargetIoTSecuredTunnelingCloseTunnelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.CloseTunnel'),
  }),
  json: CloseTunnelRequestSchema,
  response: CloseTunnelResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingDescribeTunnelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.DescribeTunnel'),
  }),
  json: DescribeTunnelRequestSchema,
  response: DescribeTunnelResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingListTunnelsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.ListTunnels'),
  }),
  json: ListTunnelsRequestSchema,
  response: ListTunnelsResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingOpenTunnelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.OpenTunnel'),
  }),
  json: OpenTunnelRequestSchema,
  response: OpenTunnelResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.RotateTunnelAccessToken'),
  }),
  json: RotateTunnelAccessTokenRequestSchema,
  response: RotateTunnelAccessTokenResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IoTSecuredTunneling.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})
