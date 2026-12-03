import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CloseTunnelResponseSchema = z.object({})

export type CloseTunnelResponse = z.infer<typeof CloseTunnelResponseSchema>

export const TunnelIdSchema = z.string().regex(/[a-zA-Z0-9_\-+=:]{1,128}/)

export type TunnelId = z.infer<typeof TunnelIdSchema>

export const DeleteFlagSchema = z.boolean()

export type DeleteFlag = z.infer<typeof DeleteFlagSchema>

export const CloseTunnelRequestSchema = z.object({
  tunnelId: z.intersection(
    TunnelIdSchema,
    z.any().meta({ description: 'The ID of the tunnel to close.' }),
  ),
  delete: z
    .intersection(
      DeleteFlagSchema,
      z
        .any()
        .meta({
          description:
            'When set to true, IoT Secure Tunneling deletes the tunnel data immediately.',
        }),
    )
    .exactOptional(),
})

export type CloseTunnelRequest = z.infer<typeof CloseTunnelRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const TunnelArnSchema = z.string().min(1).max(1600)

export type TunnelArn = z.infer<typeof TunnelArnSchema>

export const TunnelStatusSchema = z.enum(['OPEN', 'CLOSED'])

export type TunnelStatus = z.infer<typeof TunnelStatusSchema>

export const ConnectionStatusSchema = z.enum(['CONNECTED', 'DISCONNECTED'])

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const DateTypeSchema = z.iso.datetime({ offset: true })

export type DateType = z.infer<typeof DateTypeSchema>

export const ConnectionStateSchema = z
  .object({
    status: z
      .intersection(
        ConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The connection status of the tunnel. Valid values are <code>CONNECTED</code> and <code>DISCONNECTED</code>.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The last time the connection status was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The state of a connection.' })

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const DescriptionSchema = z.string().regex(/[^\p{C}]{1,2048}/u)

export type Description = z.infer<typeof DescriptionSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type ThingName = z.infer<typeof ThingNameSchema>

export const ServiceSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type Service = z.infer<typeof ServiceSchema>

export const ServiceListSchema = z.array(ServiceSchema).min(1)

export type ServiceList = z.infer<typeof ServiceListSchema>

export const DestinationConfigSchema = z
  .object({
    thingName: z
      .intersection(
        ThingNameSchema,
        z.any().meta({ description: 'The name of the IoT thing to which you want to connect.' }),
      )
      .exactOptional(),
    services: z.intersection(
      ServiceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of service names that identify the target application. The IoT client running on the destination device reads this value and uses it to look up a port or an IP address and a port. The IoT client instantiates the local proxy, which uses this information to connect to the destination application.',
        }),
    ),
  })
  .meta({ description: 'The destination configuration.' })

export type DestinationConfig = z.infer<typeof DestinationConfigSchema>

export const TimeoutInMinSchema = z.int().min(1).max(720)

export type TimeoutInMin = z.infer<typeof TimeoutInMinSchema>

export const TimeoutConfigSchema = z
  .object({
    maxLifetimeTimeoutMinutes: z
      .intersection(
        TimeoutInMinSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time (in minutes) a tunnel can remain open. If not specified, maxLifetimeTimeoutMinutes defaults to 720 minutes. Valid values are from 1 minute to 12 hours (720 minutes) ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Tunnel timeout configuration.' })

export type TimeoutConfig = z.infer<typeof TimeoutConfigSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({
    description:
      'An arbitary key/value pair used to add searchable metadata to secure tunnel resources.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const TunnelSchema = z
  .object({
    tunnelId: z
      .intersection(
        TunnelIdSchema,
        z.any().meta({ description: 'A unique alpha-numeric ID that identifies a tunnel.' }),
      )
      .exactOptional(),
    tunnelArn: z
      .intersection(
        TunnelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of a tunnel.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        TunnelStatusSchema,
        z.any().meta({ description: 'The status of a tunnel. Valid values are: Open and Closed.' }),
      )
      .exactOptional(),
    sourceConnectionState: z
      .intersection(
        ConnectionStateSchema,
        z.any().meta({ description: 'The connection state of the source application.' }),
      )
      .exactOptional(),
    destinationConnectionState: z
      .intersection(
        ConnectionStateSchema,
        z.any().meta({ description: 'The connection state of the destination application.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the tunnel.' }),
      )
      .exactOptional(),
    destinationConfig: z
      .intersection(
        DestinationConfigSchema,
        z
          .any()
          .meta({
            description:
              'The destination configuration that specifies the thing name of the destination device and a service name that the local proxy uses to connect to the destination application.',
          }),
      )
      .exactOptional(),
    timeoutConfig: z
      .intersection(
        TimeoutConfigSchema,
        z.any().meta({ description: 'Timeout configuration for the tunnel.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tag metadata associated with the secure tunnel.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The time when the tunnel was created.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The last time the tunnel was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A connection between a source computer and a destination device.' })

export type Tunnel = z.infer<typeof TunnelSchema>

export const DescribeTunnelResponseSchema = z.object({
  tunnel: z
    .intersection(TunnelSchema, z.any().meta({ description: 'The tunnel being described.' }))
    .exactOptional(),
})

export type DescribeTunnelResponse = z.infer<typeof DescribeTunnelResponseSchema>

export const DescribeTunnelRequestSchema = z.object({
  tunnelId: z.intersection(
    TunnelIdSchema,
    z.any().meta({ description: 'The tunnel to describe.' }),
  ),
})

export type DescribeTunnelRequest = z.infer<typeof DescribeTunnelRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags for the specified resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TunnelSummarySchema = z
  .object({
    tunnelId: z
      .intersection(
        TunnelIdSchema,
        z.any().meta({ description: 'The unique alpha-numeric identifier for the tunnel.' }),
      )
      .exactOptional(),
    tunnelArn: z
      .intersection(
        TunnelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the tunnel. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        TunnelStatusSchema,
        z.any().meta({ description: 'The status of a tunnel. Valid values are: Open and Closed.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the tunnel.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The time the tunnel was created.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The time the tunnel was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the tunnel.' })

export type TunnelSummary = z.infer<typeof TunnelSummarySchema>

export const TunnelSummaryListSchema = z.array(TunnelSummarySchema)

export type TunnelSummaryList = z.infer<typeof TunnelSummaryListSchema>

export const NextTokenSchema = z.string().regex(/[a-zA-Z0-9_=-]{1,4096}/)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListTunnelsResponseSchema = z.object({
  tunnelSummaries: z
    .intersection(
      TunnelSummaryListSchema,
      z
        .any()
        .meta({
          description: 'A short description of the tunnels in an Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListTunnelsResponse = z.infer<typeof ListTunnelsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListTunnelsRequestSchema = z.object({
  thingName: z
    .intersection(
      ThingNameSchema,
      z
        .any()
        .meta({ description: 'The name of the IoT thing associated with the destination device.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return at once.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'To retrieve the next set of results, the nextToken value from a previous response; otherwise null to receive the first set of results.',
        }),
    )
    .exactOptional(),
})

export type ListTunnelsRequest = z.infer<typeof ListTunnelsRequestSchema>

export const ClientAccessTokenSchema = z.string()

export type ClientAccessToken = z.infer<typeof ClientAccessTokenSchema>

export const OpenTunnelResponseSchema = z.object({
  tunnelId: z
    .intersection(
      TunnelIdSchema,
      z.any().meta({ description: 'A unique alpha-numeric tunnel ID.' }),
    )
    .exactOptional(),
  tunnelArn: z
    .intersection(
      TunnelArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name for the tunnel.' }),
    )
    .exactOptional(),
  sourceAccessToken: z
    .intersection(
      ClientAccessTokenSchema,
      z
        .any()
        .meta({
          description:
            'The access token the source local proxy uses to connect to IoT Secure Tunneling.',
        }),
    )
    .exactOptional(),
  destinationAccessToken: z
    .intersection(
      ClientAccessTokenSchema,
      z
        .any()
        .meta({
          description:
            'The access token the destination local proxy uses to connect to IoT Secure Tunneling.',
        }),
    )
    .exactOptional(),
})

export type OpenTunnelResponse = z.infer<typeof OpenTunnelResponseSchema>

export const OpenTunnelRequestSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A short text description of the tunnel. ' }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'A collection of tag metadata.' }))
    .exactOptional(),
  destinationConfig: z
    .intersection(
      DestinationConfigSchema,
      z.any().meta({ description: 'The destination configuration for the OpenTunnel request.' }),
    )
    .exactOptional(),
  timeoutConfig: z
    .intersection(
      TimeoutConfigSchema,
      z.any().meta({ description: 'Timeout configuration for a tunnel.' }),
    )
    .exactOptional(),
})

export type OpenTunnelRequest = z.infer<typeof OpenTunnelRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const RotateTunnelAccessTokenResponseSchema = z.object({
  tunnelArn: z
    .intersection(
      TunnelArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name for the tunnel.' }),
    )
    .exactOptional(),
  sourceAccessToken: z
    .intersection(
      ClientAccessTokenSchema,
      z
        .any()
        .meta({
          description:
            'The client access token that the source local proxy uses to connect to IoT Secure Tunneling.',
        }),
    )
    .exactOptional(),
  destinationAccessToken: z
    .intersection(
      ClientAccessTokenSchema,
      z
        .any()
        .meta({
          description:
            'The client access token that the destination local proxy uses to connect to IoT Secure Tunneling.',
        }),
    )
    .exactOptional(),
})

export type RotateTunnelAccessTokenResponse = z.infer<typeof RotateTunnelAccessTokenResponseSchema>

export const ClientModeSchema = z.enum(['SOURCE', 'DESTINATION', 'ALL'])

export type ClientMode = z.infer<typeof ClientModeSchema>

export const RotateTunnelAccessTokenRequestSchema = z.object({
  tunnelId: z.intersection(
    TunnelIdSchema,
    z.any().meta({ description: 'The tunnel for which you want to rotate the access tokens.' }),
  ),
  clientMode: z.intersection(
    ClientModeSchema,
    z
      .any()
      .meta({
        description:
          'The mode of the client that will use the client token, which can be either the source or destination, or both source and destination.',
      }),
  ),
  destinationConfig: DestinationConfigSchema.exactOptional(),
})

export type RotateTunnelAccessTokenRequest = z.infer<typeof RotateTunnelAccessTokenRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the resource.' }),
  ),
  tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags for the resource.' })),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of the tags to remove.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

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

export const postXAmzTargetIoTSecuredTunnelingCloseTunnelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IoTSecuredTunneling.CloseTunnel'),
  }),
  json: CloseTunnelRequestSchema,
  response: CloseTunnelResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingDescribeTunnelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IoTSecuredTunneling.DescribeTunnel'),
  }),
  json: DescribeTunnelRequestSchema,
  response: DescribeTunnelResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IoTSecuredTunneling.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingListTunnelsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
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
    'x-amz-target': z.literal('IoTSecuredTunneling.ListTunnels'),
  }),
  json: ListTunnelsRequestSchema,
  response: ListTunnelsResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingOpenTunnelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IoTSecuredTunneling.OpenTunnel'),
  }),
  json: OpenTunnelRequestSchema,
  response: OpenTunnelResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IoTSecuredTunneling.RotateTunnelAccessToken'),
  }),
  json: RotateTunnelAccessTokenRequestSchema,
  response: RotateTunnelAccessTokenResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IoTSecuredTunneling.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetIoTSecuredTunnelingUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IoTSecuredTunneling.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})
