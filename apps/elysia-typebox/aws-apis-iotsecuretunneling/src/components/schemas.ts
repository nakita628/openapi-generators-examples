import { t } from 'elysia'

export const CloseTunnelResponseSchema = t.Object({})

export const TunnelIdSchema = t.String({ pattern: '[a-zA-Z0-9_\\-+=:]{1,128}' })

export const DeleteFlagSchema = t.Boolean()

export const CloseTunnelRequestSchema = t.Object(
  {
    tunnelId: t.Intersect([TunnelIdSchema, t.Unknown()]),
    delete: t.Optional(t.Intersect([DeleteFlagSchema, t.Unknown()])),
  },
  { title: 'CloseTunnelRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const TunnelArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const TunnelStatusSchema = t.UnionEnum(['OPEN', 'CLOSED'], { default: undefined })

export const ConnectionStatusSchema = t.UnionEnum(['CONNECTED', 'DISCONNECTED'], {
  default: undefined,
})

export const DateTypeSchema = t.Date()

export const ConnectionStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'The state of a connection.' },
)

export const DescriptionSchema = t.String({ pattern: '[^\\p{C}]{1,2048}' })

export const ThingNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const ServiceSchema = t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 })

export const ServiceListSchema = t.Array(ServiceSchema, { minItems: 1 })

export const DestinationConfigSchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    services: t.Intersect([ServiceListSchema, t.Unknown()]),
  },
  { description: 'The destination configuration.' },
)

export const TimeoutInMinSchema = t.Integer({ minimum: 1, maximum: 720 })

export const TimeoutConfigSchema = t.Object(
  { maxLifetimeTimeoutMinutes: t.Optional(t.Intersect([TimeoutInMinSchema, t.Unknown()])) },
  { description: 'Tunnel timeout configuration.' },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'An arbitary key/value pair used to add searchable metadata to secure tunnel resources.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const TunnelSchema = t.Object(
  {
    tunnelId: t.Optional(t.Intersect([TunnelIdSchema, t.Unknown()])),
    tunnelArn: t.Optional(t.Intersect([TunnelArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TunnelStatusSchema, t.Unknown()])),
    sourceConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
    destinationConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    destinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
    timeoutConfig: t.Optional(t.Intersect([TimeoutConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'A connection between a source computer and a destination device.' },
)

export const DescribeTunnelResponseSchema = t.Object({
  tunnel: t.Optional(t.Intersect([TunnelSchema, t.Unknown()])),
})

export const DescribeTunnelRequestSchema = t.Object(
  { tunnelId: t.Intersect([TunnelIdSchema, t.Unknown()]) },
  { title: 'DescribeTunnelRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TunnelSummarySchema = t.Object(
  {
    tunnelId: t.Optional(t.Intersect([TunnelIdSchema, t.Unknown()])),
    tunnelArn: t.Optional(t.Intersect([TunnelArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TunnelStatusSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Information about the tunnel.' },
)

export const TunnelSummaryListSchema = t.Array(TunnelSummarySchema)

export const NextTokenSchema = t.String({ pattern: '[a-zA-Z0-9_=-]{1,4096}' })

export const ListTunnelsResponseSchema = t.Object({
  tunnelSummaries: t.Optional(t.Intersect([TunnelSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListTunnelsRequestSchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTunnelsRequest' },
)

export const ClientAccessTokenSchema = t.String()

export const OpenTunnelResponseSchema = t.Object({
  tunnelId: t.Optional(t.Intersect([TunnelIdSchema, t.Unknown()])),
  tunnelArn: t.Optional(t.Intersect([TunnelArnSchema, t.Unknown()])),
  sourceAccessToken: t.Optional(t.Intersect([ClientAccessTokenSchema, t.Unknown()])),
  destinationAccessToken: t.Optional(t.Intersect([ClientAccessTokenSchema, t.Unknown()])),
})

export const OpenTunnelRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    destinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
    timeoutConfig: t.Optional(t.Intersect([TimeoutConfigSchema, t.Unknown()])),
  },
  { title: 'OpenTunnelRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const RotateTunnelAccessTokenResponseSchema = t.Object({
  tunnelArn: t.Optional(t.Intersect([TunnelArnSchema, t.Unknown()])),
  sourceAccessToken: t.Optional(t.Intersect([ClientAccessTokenSchema, t.Unknown()])),
  destinationAccessToken: t.Optional(t.Intersect([ClientAccessTokenSchema, t.Unknown()])),
})

export const ClientModeSchema = t.UnionEnum(['SOURCE', 'DESTINATION', 'ALL'], {
  default: undefined,
})

export const RotateTunnelAccessTokenRequestSchema = t.Object(
  {
    tunnelId: t.Intersect([TunnelIdSchema, t.Unknown()]),
    clientMode: t.Intersect([ClientModeSchema, t.Unknown()]),
    destinationConfig: t.Optional(DestinationConfigSchema),
  },
  { title: 'RotateTunnelAccessTokenRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)
