import { t } from 'elysia'

export const ChannelArnSchema = t.String({
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export const IsAuthorizedSchema = t.Boolean()

export const IngestEndpointSchema = t.String()

export const InsecureIngestSchema = t.Boolean()

export const ChannelLatencyModeSchema = t.UnionEnum(['NORMAL', 'LOW'], { default: undefined })

export const ChannelNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 128,
})

export const PlaybackURLSchema = t.String()

export const ChannelRecordingConfigurationArnSchema = t.String({
  pattern: '^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
  minLength: 0,
  maxLength: 128,
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagsSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const ChannelTypeSchema = t.UnionEnum(['BASIC', 'STANDARD'], { default: undefined })

export const ChannelSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    authorized: t.Optional(t.Intersect([IsAuthorizedSchema, t.Unknown()])),
    ingestEndpoint: t.Optional(t.Intersect([IngestEndpointSchema, t.Unknown()])),
    insecureIngest: t.Optional(t.Intersect([InsecureIngestSchema, t.Unknown()])),
    latencyMode: t.Optional(t.Intersect([ChannelLatencyModeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    playbackUrl: t.Optional(t.Intersect([PlaybackURLSchema, t.Unknown()])),
    recordingConfigurationArn: t.Optional(
      t.Intersect([ChannelRecordingConfigurationArnSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
  },
  { description: 'Object specifying a channel.' },
)

export const ChannelsSchema = t.Array(ChannelSchema)

export const ResourceArnSchema = t.String({
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const BatchErrorSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Error related to a specific channel, specified by its ARN.' },
)

export const BatchErrorsSchema = t.Array(BatchErrorSchema)

export const BatchGetChannelResponseSchema = t.Object({
  channels: t.Optional(t.Intersect([ChannelsSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([BatchErrorsSchema, t.Unknown()])),
})

export const StreamKeyArnSchema = t.String({
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export const StreamKeyValueSchema = t.String()

export const StreamKeySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StreamKeyArnSchema, t.Unknown()])),
    channelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StreamKeyValueSchema, t.Unknown()])),
  },
  { description: 'Object specifying a stream key.' },
)

export const StreamKeysSchema = t.Array(StreamKeySchema)

export const BatchGetStreamKeyResponseSchema = t.Object({
  errors: t.Optional(t.Intersect([BatchErrorsSchema, t.Unknown()])),
  streamKeys: t.Optional(t.Intersect([StreamKeysSchema, t.Unknown()])),
})

export const CreateChannelResponseSchema = t.Object({
  channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
  streamKey: t.Optional(t.Intersect([StreamKeySchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const PendingVerificationSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const RecordingConfigurationArnSchema = t.String({
  pattern: '^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
  minLength: 0,
  maxLength: 128,
})

export const S3DestinationBucketNameSchema = t.String({
  pattern: '^[a-z0-9-.]+$',
  minLength: 3,
  maxLength: 63,
})

export const S3DestinationConfigurationSchema = t.Object(
  { bucketName: t.Intersect([S3DestinationBucketNameSchema, t.Unknown()]) },
  {
    description:
      'A complex type that describes an S3 location where recorded videos will be stored.',
  },
)

export const DestinationConfigurationSchema = t.Object(
  { s3: t.Optional(t.Intersect([S3DestinationConfigurationSchema, t.Unknown()])) },
  {
    description:
      'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
  },
)

export const RecordingConfigurationNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 128,
})

export const RecordingReconnectWindowSecondsSchema = t.Integer({ minimum: 0, maximum: 300 })

export const RecordingConfigurationStateSchema = t.UnionEnum(
  ['CREATING', 'CREATE_FAILED', 'ACTIVE'],
  { default: undefined },
)

export const RecordingModeSchema = t.UnionEnum(['DISABLED', 'INTERVAL'], { default: undefined })

export const TargetIntervalSecondsSchema = t.Integer({ minimum: 1, maximum: 60 })

export const ThumbnailConfigurationSchema = t.Object(
  {
    recordingMode: t.Optional(t.Intersect([RecordingModeSchema, t.Unknown()])),
    targetIntervalSeconds: t.Optional(t.Intersect([TargetIntervalSecondsSchema, t.Unknown()])),
  },
  { description: 'An object representing a configuration of thumbnails for recorded video.' },
)

export const RecordingConfigurationSchema = t.Object(
  {
    arn: t.Intersect([RecordingConfigurationArnSchema, t.Unknown()]),
    destinationConfiguration: t.Intersect([DestinationConfigurationSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([RecordingConfigurationNameSchema, t.Unknown()])),
    recordingReconnectWindowSeconds: t.Optional(
      t.Intersect([RecordingReconnectWindowSecondsSchema, t.Unknown()]),
    ),
    state: t.Intersect([RecordingConfigurationStateSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    thumbnailConfiguration: t.Optional(t.Intersect([ThumbnailConfigurationSchema, t.Unknown()])),
  },
  { description: 'An object representing a configuration to record a channel stream.' },
)

export const CreateRecordingConfigurationResponseSchema = t.Object({
  recordingConfiguration: t.Optional(t.Intersect([RecordingConfigurationSchema, t.Unknown()])),
})

export const InternalServerExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const CreateStreamKeyResponseSchema = t.Object({
  streamKey: t.Optional(t.Intersect([StreamKeySchema, t.Unknown()])),
})

export const DeletePlaybackKeyPairResponseSchema = t.Object({})

export const GetChannelResponseSchema = t.Object({
  channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
})

export const PlaybackKeyPairArnSchema = t.String({
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export const PlaybackKeyPairFingerprintSchema = t.String()

export const PlaybackKeyPairNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 128,
})

export const PlaybackKeyPairSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([PlaybackKeyPairArnSchema, t.Unknown()])),
    fingerprint: t.Optional(t.Intersect([PlaybackKeyPairFingerprintSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([PlaybackKeyPairNameSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'A key pair used to sign and validate a playback authorization token.' },
)

export const GetPlaybackKeyPairResponseSchema = t.Object({
  keyPair: t.Optional(t.Intersect([PlaybackKeyPairSchema, t.Unknown()])),
})

export const GetRecordingConfigurationResponseSchema = t.Object({
  recordingConfiguration: t.Optional(t.Intersect([RecordingConfigurationSchema, t.Unknown()])),
})

export const StreamHealthSchema = t.UnionEnum(['HEALTHY', 'STARVING', 'UNKNOWN'], {
  default: undefined,
})

export const StreamStartTimeSchema = t.Date()

export const StreamStateSchema = t.UnionEnum(['LIVE', 'OFFLINE'], { default: undefined })

export const StreamIdSchema = t.String({
  pattern: '^st-[a-zA-Z0-9]+$',
  minLength: 26,
  maxLength: 26,
})

export const StreamViewerCountSchema = t.Integer({ maximum: 9007199254740991 })

export const StreamSchema = t.Object(
  {
    channelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    health: t.Optional(t.Intersect([StreamHealthSchema, t.Unknown()])),
    playbackUrl: t.Optional(t.Intersect([PlaybackURLSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([StreamStartTimeSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StreamStateSchema, t.Unknown()])),
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
    viewerCount: t.Optional(t.Intersect([StreamViewerCountSchema, t.Unknown()])),
  },
  { description: 'Specifies a live video stream that has been ingested and distributed.' },
)

export const GetStreamResponseSchema = t.Object({
  stream: t.Optional(t.Intersect([StreamSchema, t.Unknown()])),
})

export const ChannelNotBroadcastingSchema = t.Unknown()

export const GetStreamKeyResponseSchema = t.Object({
  streamKey: t.Optional(t.Intersect([StreamKeySchema, t.Unknown()])),
})

export const TimeSchema = t.Date()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const StringSchema = t.String()

export const AudioConfigurationSchema = t.Object(
  {
    channels: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    codec: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sampleRate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    targetBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Object specifying a stream’s audio configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  },
)

export const VideoConfigurationSchema = t.Object(
  {
    avcLevel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    avcProfile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    codec: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    encoder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    targetFramerate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    videoHeight: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    videoWidth: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Object specifying a stream’s video configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  },
)

export const IngestConfigurationSchema = t.Object(
  {
    audio: t.Optional(t.Intersect([AudioConfigurationSchema, t.Unknown()])),
    video: t.Optional(t.Intersect([VideoConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Object specifying the ingest configuration set up by the broadcaster, usually in an encoder.',
  },
)

export const StreamEventSchema = t.Object(
  {
    eventTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Object specifying a stream’s events. For a list of events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
  },
)

export const StreamEventsSchema = t.Array(StreamEventSchema, { minItems: 0, maxItems: 500 })

export const StreamSessionSchema = t.Object(
  {
    channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    ingestConfiguration: t.Optional(t.Intersect([IngestConfigurationSchema, t.Unknown()])),
    recordingConfiguration: t.Optional(t.Intersect([RecordingConfigurationSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
    truncatedEvents: t.Optional(t.Intersect([StreamEventsSchema, t.Unknown()])),
  },
  {
    description:
      'Object that captures the Amazon IVS configuration that the customer provisioned, the ingest configurations that the broadcaster used, and the most recent Amazon IVS stream events it encountered.',
  },
)

export const GetStreamSessionResponseSchema = t.Object({
  streamSession: t.Optional(t.Intersect([StreamSessionSchema, t.Unknown()])),
})

export const ImportPlaybackKeyPairResponseSchema = t.Object({
  keyPair: t.Optional(t.Intersect([PlaybackKeyPairSchema, t.Unknown()])),
})

export const ChannelSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    authorized: t.Optional(t.Intersect([IsAuthorizedSchema, t.Unknown()])),
    insecureIngest: t.Optional(t.Intersect([InsecureIngestSchema, t.Unknown()])),
    latencyMode: t.Optional(t.Intersect([ChannelLatencyModeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    recordingConfigurationArn: t.Optional(
      t.Intersect([ChannelRecordingConfigurationArnSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Summary information about a channel.' },
)

export const ChannelListSchema = t.Array(ChannelSummarySchema)

export const PaginationTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9+/=_-]*$',
  minLength: 0,
  maxLength: 1024,
})

export const ListChannelsResponseSchema = t.Object({
  channels: t.Intersect([ChannelListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const PlaybackKeyPairSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([PlaybackKeyPairArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([PlaybackKeyPairNameSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Summary information about a playback key pair.' },
)

export const PlaybackKeyPairListSchema = t.Array(PlaybackKeyPairSummarySchema)

export const ListPlaybackKeyPairsResponseSchema = t.Object({
  keyPairs: t.Intersect([PlaybackKeyPairListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const RecordingConfigurationSummarySchema = t.Object(
  {
    arn: t.Intersect([RecordingConfigurationArnSchema, t.Unknown()]),
    destinationConfiguration: t.Intersect([DestinationConfigurationSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([RecordingConfigurationNameSchema, t.Unknown()])),
    state: t.Intersect([RecordingConfigurationStateSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Summary information about a RecordingConfiguration.' },
)

export const RecordingConfigurationListSchema = t.Array(RecordingConfigurationSummarySchema)

export const ListRecordingConfigurationsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  recordingConfigurations: t.Intersect([RecordingConfigurationListSchema, t.Unknown()]),
})

export const StreamKeySummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StreamKeyArnSchema, t.Unknown()])),
    channelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Summary information about a stream key.' },
)

export const StreamKeyListSchema = t.Array(StreamKeySummarySchema)

export const ListStreamKeysResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  streamKeys: t.Intersect([StreamKeyListSchema, t.Unknown()]),
})

export const BooleanSchema = t.Boolean()

export const StreamSessionSummarySchema = t.Object(
  {
    endTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    hasErrorEvent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
  },
  { description: 'Summary information about a stream session.' },
)

export const StreamSessionListSchema = t.Array(StreamSessionSummarySchema)

export const ListStreamSessionsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  streamSessions: t.Intersect([StreamSessionListSchema, t.Unknown()]),
})

export const StreamSummarySchema = t.Object(
  {
    channelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    health: t.Optional(t.Intersect([StreamHealthSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([StreamStartTimeSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StreamStateSchema, t.Unknown()])),
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
    viewerCount: t.Optional(t.Intersect([StreamViewerCountSchema, t.Unknown()])),
  },
  { description: 'Summary information about a stream.' },
)

export const StreamListSchema = t.Array(StreamSummarySchema)

export const ListStreamsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  streams: t.Intersect([StreamListSchema, t.Unknown()]),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Intersect([TagsSchema, t.Unknown()]),
})

export const ThrottlingExceptionSchema = t.Unknown()

export const StopStreamResponseSchema = t.Object({})

export const StreamUnavailableSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateChannelResponseSchema = t.Object({ channel: t.Optional(ChannelSchema) })

export const ChannelArnListSchema = t.Array(ChannelArnSchema, { minItems: 1, maxItems: 50 })

export const BatchGetChannelRequestSchema = t.Object(
  { arns: t.Intersect([ChannelArnListSchema, t.Unknown()]) },
  { title: 'BatchGetChannelRequest' },
)

export const StreamKeyArnListSchema = t.Array(StreamKeyArnSchema, { minItems: 1, maxItems: 50 })

export const BatchGetStreamKeyRequestSchema = t.Object(
  { arns: t.Intersect([StreamKeyArnListSchema, t.Unknown()]) },
  { title: 'BatchGetStreamKeyRequest' },
)

export const CreateChannelRequestSchema = t.Object(
  {
    authorized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    insecureIngest: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    latencyMode: t.Optional(t.Intersect([ChannelLatencyModeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    recordingConfigurationArn: t.Optional(
      t.Intersect([ChannelRecordingConfigurationArnSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
  },
  { title: 'CreateChannelRequest' },
)

export const CreateRecordingConfigurationRequestSchema = t.Object(
  {
    destinationConfiguration: t.Intersect([DestinationConfigurationSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([RecordingConfigurationNameSchema, t.Unknown()])),
    recordingReconnectWindowSeconds: t.Optional(
      t.Intersect([RecordingReconnectWindowSecondsSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    thumbnailConfiguration: t.Optional(t.Intersect([ThumbnailConfigurationSchema, t.Unknown()])),
  },
  { title: 'CreateRecordingConfigurationRequest' },
)

export const CreateStreamKeyRequestSchema = t.Object(
  {
    channelArn: t.Intersect([ChannelArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateStreamKeyRequest' },
)

export const DeleteChannelRequestSchema = t.Object(
  { arn: t.Intersect([ChannelArnSchema, t.Unknown()]) },
  { title: 'DeleteChannelRequest' },
)

export const DeletePlaybackKeyPairRequestSchema = t.Object(
  { arn: t.Intersect([PlaybackKeyPairArnSchema, t.Unknown()]) },
  { title: 'DeletePlaybackKeyPairRequest' },
)

export const DeleteRecordingConfigurationRequestSchema = t.Object(
  { arn: t.Intersect([RecordingConfigurationArnSchema, t.Unknown()]) },
  { title: 'DeleteRecordingConfigurationRequest' },
)

export const DeleteStreamKeyRequestSchema = t.Object(
  { arn: t.Intersect([StreamKeyArnSchema, t.Unknown()]) },
  { title: 'DeleteStreamKeyRequest' },
)

export const GetChannelRequestSchema = t.Object(
  { arn: t.Intersect([ChannelArnSchema, t.Unknown()]) },
  { title: 'GetChannelRequest' },
)

export const GetPlaybackKeyPairRequestSchema = t.Object(
  { arn: t.Intersect([PlaybackKeyPairArnSchema, t.Unknown()]) },
  { title: 'GetPlaybackKeyPairRequest' },
)

export const GetRecordingConfigurationRequestSchema = t.Object(
  { arn: t.Intersect([RecordingConfigurationArnSchema, t.Unknown()]) },
  { title: 'GetRecordingConfigurationRequest' },
)

export const GetStreamKeyRequestSchema = t.Object(
  { arn: t.Intersect([StreamKeyArnSchema, t.Unknown()]) },
  { title: 'GetStreamKeyRequest' },
)

export const GetStreamRequestSchema = t.Object(
  { channelArn: t.Intersect([ChannelArnSchema, t.Unknown()]) },
  { title: 'GetStreamRequest' },
)

export const GetStreamSessionRequestSchema = t.Object(
  {
    channelArn: t.Intersect([ChannelArnSchema, t.Unknown()]),
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
  },
  { title: 'GetStreamSessionRequest' },
)

export const PlaybackPublicKeyMaterialSchema = t.String()

export const ImportPlaybackKeyPairRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([PlaybackKeyPairNameSchema, t.Unknown()])),
    publicKeyMaterial: t.Intersect([PlaybackPublicKeyMaterialSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'ImportPlaybackKeyPairRequest' },
)

export const MaxChannelResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListChannelsRequestSchema = t.Object(
  {
    filterByName: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    filterByRecordingConfigurationArn: t.Optional(
      t.Intersect([ChannelRecordingConfigurationArnSchema, t.Unknown()]),
    ),
    maxResults: t.Optional(t.Intersect([MaxChannelResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListChannelsRequest' },
)

export const MaxPlaybackKeyPairResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListPlaybackKeyPairsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxPlaybackKeyPairResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListPlaybackKeyPairsRequest' },
)

export const MaxRecordingConfigurationResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListRecordingConfigurationsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxRecordingConfigurationResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListRecordingConfigurationsRequest' },
)

export const MaxStreamKeyResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListStreamKeysRequestSchema = t.Object(
  {
    channelArn: t.Intersect([ChannelArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxStreamKeyResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListStreamKeysRequest' },
)

export const MaxStreamResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListStreamSessionsRequestSchema = t.Object(
  {
    channelArn: t.Intersect([ChannelArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxStreamResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListStreamSessionsRequest' },
)

export const StreamFiltersSchema = t.Object(
  { health: t.Optional(t.Intersect([StreamHealthSchema, t.Unknown()])) },
  { description: 'Object specifying the stream attribute on which to filter.' },
)

export const ListStreamsRequestSchema = t.Object(
  {
    filterBy: t.Optional(t.Intersect([StreamFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxStreamResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListStreamsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const StreamMetadataSchema = t.String({ minLength: 1 })

export const PutMetadataRequestSchema = t.Object(
  {
    channelArn: t.Intersect([ChannelArnSchema, t.Unknown()]),
    metadata: t.Intersect([StreamMetadataSchema, t.Unknown()]),
  },
  { title: 'PutMetadataRequest' },
)

export const StopStreamRequestSchema = t.Object(
  { channelArn: t.Intersect([ChannelArnSchema, t.Unknown()]) },
  { title: 'StopStreamRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateChannelRequestSchema = t.Object(
  {
    arn: t.Intersect([ChannelArnSchema, t.Unknown()]),
    authorized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    insecureIngest: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    latencyMode: t.Optional(t.Intersect([ChannelLatencyModeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    recordingConfigurationArn: t.Optional(
      t.Intersect([ChannelRecordingConfigurationArnSchema, t.Unknown()]),
    ),
    type: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateChannelRequest' },
)
