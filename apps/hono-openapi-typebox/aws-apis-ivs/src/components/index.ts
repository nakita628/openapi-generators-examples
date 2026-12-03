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

export const ChannelArnSchema = Type.String({
  ref: 'ChannelArn',
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type ChannelArn = Static<typeof ChannelArnSchema>

export const IsAuthorizedSchema = Type.Boolean({ ref: 'IsAuthorized' })

export type IsAuthorized = Static<typeof IsAuthorizedSchema>

export const IngestEndpointSchema = Type.String({ ref: 'IngestEndpoint' })

export type IngestEndpoint = Static<typeof IngestEndpointSchema>

export const InsecureIngestSchema = Type.Boolean({ ref: 'InsecureIngest' })

export type InsecureIngest = Static<typeof InsecureIngestSchema>

export const ChannelLatencyModeSchema = Type.Union([Type.Literal('NORMAL'), Type.Literal('LOW')], {
  ref: 'ChannelLatencyMode',
})

export type ChannelLatencyMode = Static<typeof ChannelLatencyModeSchema>

export const ChannelNameSchema = Type.String({
  ref: 'ChannelName',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 128,
})

export type ChannelName = Static<typeof ChannelNameSchema>

export const PlaybackURLSchema = Type.String({ ref: 'PlaybackURL' })

export type PlaybackURL = Static<typeof PlaybackURLSchema>

export const ChannelRecordingConfigurationArnSchema = Type.String({
  ref: 'ChannelRecordingConfigurationArn',
  pattern: '^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
  minLength: 0,
  maxLength: 128,
})

export type ChannelRecordingConfigurationArn = Static<typeof ChannelRecordingConfigurationArnSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'Tags',
  minProperties: 0,
  maxProperties: 50,
})

export type Tags = Static<typeof TagsSchema>

export const ChannelTypeSchema = Type.Union([Type.Literal('BASIC'), Type.Literal('STANDARD')], {
  ref: 'ChannelType',
})

export type ChannelType = Static<typeof ChannelTypeSchema>

export const ChannelSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([ChannelArnSchema, Type.Any({ description: 'Channel ARN.' })]),
    ),
    authorized: Type.Optional(
      Type.Intersect([
        IsAuthorizedSchema,
        Type.Any({
          description:
            'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
        }),
      ]),
    ),
    ingestEndpoint: Type.Optional(
      Type.Intersect([
        IngestEndpointSchema,
        Type.Any({
          description:
            'Channel ingest endpoint, part of the definition of an ingest server, used when you set up streaming software.',
        }),
      ]),
    ),
    insecureIngest: Type.Optional(
      Type.Intersect([
        InsecureIngestSchema,
        Type.Any({
          description:
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        }),
      ]),
    ),
    latencyMode: Type.Optional(
      Type.Intersect([
        ChannelLatencyModeSchema,
        Type.Any({
          description:
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'Channel name.' })]),
    ),
    playbackUrl: Type.Optional(
      Type.Intersect([PlaybackURLSchema, Type.Any({ description: 'Channel playback URL.' })]),
    ),
    recordingConfigurationArn: Type.Optional(
      Type.Intersect([
        ChannelRecordingConfigurationArnSchema,
        Type.Any({
          description:
            'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Channel', description: 'Object specifying a channel.' },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelsSchema = Type.Array(ChannelSchema, { ref: 'Channels' })

export type Channels = Static<typeof ChannelsSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ErrorCodeSchema = Type.String({ ref: 'errorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'errorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const BatchErrorSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'Channel ARN.' })]),
    ),
    code: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'Error code.' })]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'Error message, determined by the application.' }),
      ]),
    ),
  },
  { ref: 'BatchError', description: 'Error related to a specific channel, specified by its ARN.' },
)

export type BatchError = Static<typeof BatchErrorSchema>

export const BatchErrorsSchema = Type.Array(BatchErrorSchema, { ref: 'BatchErrors' })

export type BatchErrors = Static<typeof BatchErrorsSchema>

export const BatchGetChannelResponseSchema = Type.Object(
  {
    channels: Type.Optional(Type.Intersect([ChannelsSchema, Type.Any({ description: '<p/>' })])),
    errors: Type.Optional(
      Type.Intersect([
        BatchErrorsSchema,
        Type.Any({ description: 'Each error object is related to a specific ARN in the request.' }),
      ]),
    ),
  },
  { ref: 'BatchGetChannelResponse' },
)

export type BatchGetChannelResponse = Static<typeof BatchGetChannelResponseSchema>

export const StreamKeyArnSchema = Type.String({
  ref: 'StreamKeyArn',
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type StreamKeyArn = Static<typeof StreamKeyArnSchema>

export const StreamKeyValueSchema = Type.String({ ref: 'StreamKeyValue' })

export type StreamKeyValue = Static<typeof StreamKeyValueSchema>

export const StreamKeySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([StreamKeyArnSchema, Type.Any({ description: 'Stream-key ARN.' })]),
    ),
    channelArn: Type.Optional(
      Type.Intersect([ChannelArnSchema, Type.Any({ description: 'Channel ARN for the stream.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([StreamKeyValueSchema, Type.Any({ description: 'Stream-key value.' })]),
    ),
  },
  { ref: 'StreamKey', description: 'Object specifying a stream key.' },
)

export type StreamKey = Static<typeof StreamKeySchema>

export const StreamKeysSchema = Type.Array(StreamKeySchema, { ref: 'StreamKeys' })

export type StreamKeys = Static<typeof StreamKeysSchema>

export const BatchGetStreamKeyResponseSchema = Type.Object(
  {
    errors: Type.Optional(Type.Intersect([BatchErrorsSchema, Type.Any({ description: '<p/>' })])),
    streamKeys: Type.Optional(
      Type.Intersect([StreamKeysSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'BatchGetStreamKeyResponse' },
)

export type BatchGetStreamKeyResponse = Static<typeof BatchGetStreamKeyResponseSchema>

export const CreateChannelResponseSchema = Type.Object(
  {
    channel: Type.Optional(Type.Intersect([ChannelSchema, Type.Any({ description: '<p/>' })])),
    streamKey: Type.Optional(Type.Intersect([StreamKeySchema, Type.Any({ description: '<p/>' })])),
  },
  { ref: 'CreateChannelResponse' },
)

export type CreateChannelResponse = Static<typeof CreateChannelResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const PendingVerificationSchema = Type.Any({ ref: 'PendingVerification' })

export type PendingVerification = Static<typeof PendingVerificationSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const RecordingConfigurationArnSchema = Type.String({
  ref: 'RecordingConfigurationArn',
  pattern: '^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
  minLength: 0,
  maxLength: 128,
})

export type RecordingConfigurationArn = Static<typeof RecordingConfigurationArnSchema>

export const S3DestinationBucketNameSchema = Type.String({
  ref: 'S3DestinationBucketName',
  pattern: '^[a-z0-9-.]+$',
  minLength: 3,
  maxLength: 63,
})

export type S3DestinationBucketName = Static<typeof S3DestinationBucketNameSchema>

export const S3DestinationConfigurationSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      S3DestinationBucketNameSchema,
      Type.Any({ description: 'Location (S3 bucket name) where recorded videos will be stored.' }),
    ]),
  },
  {
    ref: 'S3DestinationConfiguration',
    description:
      'A complex type that describes an S3 location where recorded videos will be stored.',
  },
)

export type S3DestinationConfiguration = Static<typeof S3DestinationConfigurationSchema>

export const DestinationConfigurationSchema = Type.Object(
  {
    s3: Type.Optional(
      Type.Intersect([
        S3DestinationConfigurationSchema,
        Type.Any({
          description: 'An S3 destination configuration where recorded videos will be stored.',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationConfiguration',
    description:
      'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
  },
)

export type DestinationConfiguration = Static<typeof DestinationConfigurationSchema>

export const RecordingConfigurationNameSchema = Type.String({
  ref: 'RecordingConfigurationName',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 128,
})

export type RecordingConfigurationName = Static<typeof RecordingConfigurationNameSchema>

export const RecordingReconnectWindowSecondsSchema = Type.Integer({
  ref: 'RecordingReconnectWindowSeconds',
  minimum: 0,
  maximum: 300,
})

export type RecordingReconnectWindowSeconds = Static<typeof RecordingReconnectWindowSecondsSchema>

export const RecordingConfigurationStateSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('CREATE_FAILED'), Type.Literal('ACTIVE')],
  { ref: 'RecordingConfigurationState' },
)

export type RecordingConfigurationState = Static<typeof RecordingConfigurationStateSchema>

export const RecordingModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('INTERVAL')],
  { ref: 'RecordingMode' },
)

export type RecordingMode = Static<typeof RecordingModeSchema>

export const TargetIntervalSecondsSchema = Type.Integer({
  ref: 'TargetIntervalSeconds',
  minimum: 1,
  maximum: 60,
})

export type TargetIntervalSeconds = Static<typeof TargetIntervalSecondsSchema>

export const ThumbnailConfigurationSchema = Type.Object(
  {
    recordingMode: Type.Optional(
      Type.Intersect([
        RecordingModeSchema,
        Type.Any({ description: 'Thumbnail recording mode. Default: <code>INTERVAL</code>.' }),
      ]),
    ),
    targetIntervalSeconds: Type.Optional(
      Type.Intersect([
        TargetIntervalSecondsSchema,
        Type.Any({
          description:
            '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ThumbnailConfiguration',
    description: 'An object representing a configuration of thumbnails for recorded video.',
  },
)

export type ThumbnailConfiguration = Static<typeof ThumbnailConfigurationSchema>

export const RecordingConfigurationSchema = Type.Object(
  {
    arn: Type.Intersect([
      RecordingConfigurationArnSchema,
      Type.Any({ description: 'Recording-configuration ARN.' }),
    ]),
    destinationConfiguration: Type.Intersect([
      DestinationConfigurationSchema,
      Type.Any({
        description:
          'A complex type that contains information about where recorded video will be stored.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        RecordingConfigurationNameSchema,
        Type.Any({
          description: 'Recording-configuration name. The value does not need to be unique.',
        }),
      ]),
    ),
    recordingReconnectWindowSeconds: Type.Optional(
      Type.Intersect([
        RecordingReconnectWindowSecondsSchema,
        Type.Any({
          description:
            'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
        }),
      ]),
    ),
    state: Type.Intersect([
      RecordingConfigurationStateSchema,
      Type.Any({
        description:
          'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
    thumbnailConfiguration: Type.Optional(
      Type.Intersect([
        ThumbnailConfigurationSchema,
        Type.Any({
          description:
            'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecordingConfiguration',
    description: 'An object representing a configuration to record a channel stream.',
  },
)

export type RecordingConfiguration = Static<typeof RecordingConfigurationSchema>

export const CreateRecordingConfigurationResponseSchema = Type.Object(
  {
    recordingConfiguration: Type.Optional(
      Type.Intersect([
        RecordingConfigurationSchema,
        Type.Any({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
      ]),
    ),
  },
  { ref: 'CreateRecordingConfigurationResponse' },
)

export type CreateRecordingConfigurationResponse = Static<
  typeof CreateRecordingConfigurationResponseSchema
>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const CreateStreamKeyResponseSchema = Type.Object(
  {
    streamKey: Type.Optional(
      Type.Intersect([
        StreamKeySchema,
        Type.Any({ description: 'Stream key used to authenticate an RTMPS stream for ingestion.' }),
      ]),
    ),
  },
  { ref: 'CreateStreamKeyResponse' },
)

export type CreateStreamKeyResponse = Static<typeof CreateStreamKeyResponseSchema>

export const DeletePlaybackKeyPairResponseSchema = Type.Object(
  {},
  { ref: 'DeletePlaybackKeyPairResponse' },
)

export type DeletePlaybackKeyPairResponse = Static<typeof DeletePlaybackKeyPairResponseSchema>

export const GetChannelResponseSchema = Type.Object(
  { channel: Type.Optional(Type.Intersect([ChannelSchema, Type.Any({ description: '<p/>' })])) },
  { ref: 'GetChannelResponse' },
)

export type GetChannelResponse = Static<typeof GetChannelResponseSchema>

export const PlaybackKeyPairArnSchema = Type.String({
  ref: 'PlaybackKeyPairArn',
  pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type PlaybackKeyPairArn = Static<typeof PlaybackKeyPairArnSchema>

export const PlaybackKeyPairFingerprintSchema = Type.String({ ref: 'PlaybackKeyPairFingerprint' })

export type PlaybackKeyPairFingerprint = Static<typeof PlaybackKeyPairFingerprintSchema>

export const PlaybackKeyPairNameSchema = Type.String({
  ref: 'PlaybackKeyPairName',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 128,
})

export type PlaybackKeyPairName = Static<typeof PlaybackKeyPairNameSchema>

export const PlaybackKeyPairSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([PlaybackKeyPairArnSchema, Type.Any({ description: 'Key-pair ARN.' })]),
    ),
    fingerprint: Type.Optional(
      Type.Intersect([
        PlaybackKeyPairFingerprintSchema,
        Type.Any({ description: 'Key-pair identifier.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        PlaybackKeyPairNameSchema,
        Type.Any({ description: 'Playback-key-pair name. The value does not need to be unique.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
  },
  {
    ref: 'PlaybackKeyPair',
    description: 'A key pair used to sign and validate a playback authorization token.',
  },
)

export type PlaybackKeyPair = Static<typeof PlaybackKeyPairSchema>

export const GetPlaybackKeyPairResponseSchema = Type.Object(
  {
    keyPair: Type.Optional(
      Type.Intersect([
        PlaybackKeyPairSchema,
        Type.Any({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
      ]),
    ),
  },
  { ref: 'GetPlaybackKeyPairResponse' },
)

export type GetPlaybackKeyPairResponse = Static<typeof GetPlaybackKeyPairResponseSchema>

export const GetRecordingConfigurationResponseSchema = Type.Object(
  {
    recordingConfiguration: Type.Optional(
      Type.Intersect([
        RecordingConfigurationSchema,
        Type.Any({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
      ]),
    ),
  },
  { ref: 'GetRecordingConfigurationResponse' },
)

export type GetRecordingConfigurationResponse = Static<
  typeof GetRecordingConfigurationResponseSchema
>

export const StreamHealthSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('STARVING'), Type.Literal('UNKNOWN')],
  { ref: 'StreamHealth' },
)

export type StreamHealth = Static<typeof StreamHealthSchema>

export const StreamStartTimeSchema = Type.String({ ref: 'StreamStartTime', format: 'date-time' })

export type StreamStartTime = Static<typeof StreamStartTimeSchema>

export const StreamStateSchema = Type.Union([Type.Literal('LIVE'), Type.Literal('OFFLINE')], {
  ref: 'StreamState',
})

export type StreamState = Static<typeof StreamStateSchema>

export const StreamIdSchema = Type.String({
  ref: 'StreamId',
  pattern: '^st-[a-zA-Z0-9]+$',
  minLength: 26,
  maxLength: 26,
})

export type StreamId = Static<typeof StreamIdSchema>

export const StreamViewerCountSchema = Type.Integer({ ref: 'StreamViewerCount' })

export type StreamViewerCount = Static<typeof StreamViewerCountSchema>

export const StreamSchema = Type.Object(
  {
    channelArn: Type.Optional(
      Type.Intersect([ChannelArnSchema, Type.Any({ description: 'Channel ARN for the stream.' })]),
    ),
    health: Type.Optional(
      Type.Intersect([StreamHealthSchema, Type.Any({ description: 'The stream’s health.' })]),
    ),
    playbackUrl: Type.Optional(
      Type.Intersect([
        PlaybackURLSchema,
        Type.Any({
          description:
            'URL of the master playlist, required by the video player to play the HLS stream.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        StreamStartTimeSchema,
        Type.Any({
          description:
            'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        StreamStateSchema,
        Type.Any({
          description:
            'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
        }),
      ]),
    ),
    streamId: Type.Optional(
      Type.Intersect([
        StreamIdSchema,
        Type.Any({
          description:
            'Unique identifier for a live or previously live stream in the specified channel.',
        }),
      ]),
    ),
    viewerCount: Type.Optional(
      Type.Intersect([
        StreamViewerCountSchema,
        Type.Any({
          description:
            'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
        }),
      ]),
    ),
  },
  {
    ref: 'Stream',
    description: 'Specifies a live video stream that has been ingested and distributed.',
  },
)

export type Stream = Static<typeof StreamSchema>

export const GetStreamResponseSchema = Type.Object(
  { stream: Type.Optional(Type.Intersect([StreamSchema, Type.Any({ description: '<p/>' })])) },
  { ref: 'GetStreamResponse' },
)

export type GetStreamResponse = Static<typeof GetStreamResponseSchema>

export const ChannelNotBroadcastingSchema = Type.Any({ ref: 'ChannelNotBroadcasting' })

export type ChannelNotBroadcasting = Static<typeof ChannelNotBroadcastingSchema>

export const GetStreamKeyResponseSchema = Type.Object(
  {
    streamKey: Type.Optional(
      Type.Intersect([
        StreamKeySchema,
        Type.Any({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
      ]),
    ),
  },
  { ref: 'GetStreamKeyResponse' },
)

export type GetStreamKeyResponse = Static<typeof GetStreamKeyResponseSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AudioConfigurationSchema = Type.Object(
  {
    channels: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Number of audio channels.' })]),
    ),
    codec: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Codec used for the audio encoding.' }),
      ]),
    ),
    sampleRate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Number of audio samples recorded per second.' }),
      ]),
    ),
    targetBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The expected ingest bitrate (bits per second). This is configured in the encoder.',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioConfiguration',
    description:
      'Object specifying a stream’s audio configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  },
)

export type AudioConfiguration = Static<typeof AudioConfigurationSchema>

export const VideoConfigurationSchema = Type.Object(
  {
    avcLevel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates the degree of required decoder performance for a profile. Normally this is set automatically by the encoder. For details, see the H.264 specification.',
        }),
      ]),
    ),
    avcProfile: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates to the decoder the requirements for decoding the stream. For definitions of the valid values, see the H.264 specification.',
        }),
      ]),
    ),
    codec: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Codec used for the video encoding.' }),
      ]),
    ),
    encoder: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Software or hardware used to encode the video.' }),
      ]),
    ),
    targetBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The expected ingest bitrate (bits per second). This is configured in the encoder.',
        }),
      ]),
    ),
    targetFramerate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The expected ingest framerate. This is configured in the encoder.',
        }),
      ]),
    ),
    videoHeight: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Video-resolution height in pixels.' }),
      ]),
    ),
    videoWidth: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Video-resolution width in pixels.' }),
      ]),
    ),
  },
  {
    ref: 'VideoConfiguration',
    description:
      'Object specifying a stream’s video configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  },
)

export type VideoConfiguration = Static<typeof VideoConfigurationSchema>

export const IngestConfigurationSchema = Type.Object(
  {
    audio: Type.Optional(
      Type.Intersect([
        AudioConfigurationSchema,
        Type.Any({ description: 'Encoder settings for audio.' }),
      ]),
    ),
    video: Type.Optional(
      Type.Intersect([
        VideoConfigurationSchema,
        Type.Any({ description: 'Encoder settings for video.' }),
      ]),
    ),
  },
  {
    ref: 'IngestConfiguration',
    description:
      'Object specifying the ingest configuration set up by the broadcaster, usually in an encoder.',
  },
)

export type IngestConfiguration = Static<typeof IngestConfigurationSchema>

export const StreamEventSchema = Type.Object(
  {
    eventTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'Time when the event occurred. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Name that identifies the stream event within a <code>type</code>.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Logical group for certain events.' }),
      ]),
    ),
  },
  {
    ref: 'StreamEvent',
    description:
      'Object specifying a stream’s events. For a list of events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
  },
)

export type StreamEvent = Static<typeof StreamEventSchema>

export const StreamEventsSchema = Type.Array(StreamEventSchema, {
  ref: 'StreamEvents',
  minItems: 0,
  maxItems: 500,
})

export type StreamEvents = Static<typeof StreamEventsSchema>

export const StreamSessionSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Intersect([
        ChannelSchema,
        Type.Any({ description: 'The properties of the channel at the time of going live.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
        }),
      ]),
    ),
    ingestConfiguration: Type.Optional(
      Type.Intersect([
        IngestConfigurationSchema,
        Type.Any({ description: 'The properties of the incoming RTMP stream for the stream.' }),
      ]),
    ),
    recordingConfiguration: Type.Optional(
      Type.Intersect([
        RecordingConfigurationSchema,
        Type.Any({ description: 'The properties of recording the live stream.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
        }),
      ]),
    ),
    streamId: Type.Optional(
      Type.Intersect([
        StreamIdSchema,
        Type.Any({
          description:
            'Unique identifier for a live or previously live stream in the specified channel.',
        }),
      ]),
    ),
    truncatedEvents: Type.Optional(
      Type.Intersect([
        StreamEventsSchema,
        Type.Any({
          description:
            'List of Amazon IVS events that the stream encountered. The list is sorted by most recent events and contains up to 500 events. For Amazon IVS events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamSession',
    description:
      'Object that captures the Amazon IVS configuration that the customer provisioned, the ingest configurations that the broadcaster used, and the most recent Amazon IVS stream events it encountered.',
  },
)

export type StreamSession = Static<typeof StreamSessionSchema>

export const GetStreamSessionResponseSchema = Type.Object(
  {
    streamSession: Type.Optional(
      Type.Intersect([StreamSessionSchema, Type.Any({ description: 'List of stream details.' })]),
    ),
  },
  { ref: 'GetStreamSessionResponse' },
)

export type GetStreamSessionResponse = Static<typeof GetStreamSessionResponseSchema>

export const ImportPlaybackKeyPairResponseSchema = Type.Object(
  {
    keyPair: Type.Optional(
      Type.Intersect([PlaybackKeyPairSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'ImportPlaybackKeyPairResponse' },
)

export type ImportPlaybackKeyPairResponse = Static<typeof ImportPlaybackKeyPairResponseSchema>

export const ChannelSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([ChannelArnSchema, Type.Any({ description: 'Channel ARN.' })]),
    ),
    authorized: Type.Optional(
      Type.Intersect([
        IsAuthorizedSchema,
        Type.Any({
          description:
            'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
        }),
      ]),
    ),
    insecureIngest: Type.Optional(
      Type.Intersect([
        InsecureIngestSchema,
        Type.Any({
          description:
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        }),
      ]),
    ),
    latencyMode: Type.Optional(
      Type.Intersect([
        ChannelLatencyModeSchema,
        Type.Any({
          description:
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'Channel name.' })]),
    ),
    recordingConfigurationArn: Type.Optional(
      Type.Intersect([
        ChannelRecordingConfigurationArnSchema,
        Type.Any({
          description:
            'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
  },
  { ref: 'ChannelSummary', description: 'Summary information about a channel.' },
)

export type ChannelSummary = Static<typeof ChannelSummarySchema>

export const ChannelListSchema = Type.Array(ChannelSummarySchema, { ref: 'ChannelList' })

export type ChannelList = Static<typeof ChannelListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^[a-zA-Z0-9+/=_-]*$',
  minLength: 0,
  maxLength: 1024,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    channels: Type.Intersect([
      ChannelListSchema,
      Type.Any({ description: 'List of the matching channels.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If there are more channels than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelsResponse' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const PlaybackKeyPairSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([PlaybackKeyPairArnSchema, Type.Any({ description: 'Key-pair ARN.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        PlaybackKeyPairNameSchema,
        Type.Any({ description: 'Playback-key-pair name. The value does not need to be unique.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
  },
  { ref: 'PlaybackKeyPairSummary', description: 'Summary information about a playback key pair.' },
)

export type PlaybackKeyPairSummary = Static<typeof PlaybackKeyPairSummarySchema>

export const PlaybackKeyPairListSchema = Type.Array(PlaybackKeyPairSummarySchema, {
  ref: 'PlaybackKeyPairList',
})

export type PlaybackKeyPairList = Static<typeof PlaybackKeyPairListSchema>

export const ListPlaybackKeyPairsResponseSchema = Type.Object(
  {
    keyPairs: Type.Intersect([
      PlaybackKeyPairListSchema,
      Type.Any({ description: 'List of key pairs.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If there are more key pairs than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
      ]),
    ),
  },
  { ref: 'ListPlaybackKeyPairsResponse' },
)

export type ListPlaybackKeyPairsResponse = Static<typeof ListPlaybackKeyPairsResponseSchema>

export const RecordingConfigurationSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      RecordingConfigurationArnSchema,
      Type.Any({ description: 'Recording-configuration ARN.' }),
    ]),
    destinationConfiguration: Type.Intersect([
      DestinationConfigurationSchema,
      Type.Any({
        description:
          'A complex type that contains information about where recorded video will be stored.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        RecordingConfigurationNameSchema,
        Type.Any({
          description: 'Recording-configuration name. The value does not need to be unique.',
        }),
      ]),
    ),
    state: Type.Intersect([
      RecordingConfigurationStateSchema,
      Type.Any({
        description:
          'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecordingConfigurationSummary',
    description: 'Summary information about a RecordingConfiguration.',
  },
)

export type RecordingConfigurationSummary = Static<typeof RecordingConfigurationSummarySchema>

export const RecordingConfigurationListSchema = Type.Array(RecordingConfigurationSummarySchema, {
  ref: 'RecordingConfigurationList',
})

export type RecordingConfigurationList = Static<typeof RecordingConfigurationListSchema>

export const ListRecordingConfigurationsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If there are more recording configurations than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
      ]),
    ),
    recordingConfigurations: Type.Intersect([
      RecordingConfigurationListSchema,
      Type.Any({ description: 'List of the matching recording configurations.' }),
    ]),
  },
  { ref: 'ListRecordingConfigurationsResponse' },
)

export type ListRecordingConfigurationsResponse = Static<
  typeof ListRecordingConfigurationsResponseSchema
>

export const StreamKeySummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([StreamKeyArnSchema, Type.Any({ description: 'Stream-key ARN.' })]),
    ),
    channelArn: Type.Optional(
      Type.Intersect([ChannelArnSchema, Type.Any({ description: 'Channel ARN for the stream.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
  },
  { ref: 'StreamKeySummary', description: 'Summary information about a stream key.' },
)

export type StreamKeySummary = Static<typeof StreamKeySummarySchema>

export const StreamKeyListSchema = Type.Array(StreamKeySummarySchema, { ref: 'StreamKeyList' })

export type StreamKeyList = Static<typeof StreamKeyListSchema>

export const ListStreamKeysResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If there are more stream keys than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
      ]),
    ),
    streamKeys: Type.Intersect([
      StreamKeyListSchema,
      Type.Any({ description: 'List of stream keys.' }),
    ]),
  },
  { ref: 'ListStreamKeysResponse' },
)

export type ListStreamKeysResponse = Static<typeof ListStreamKeysResponseSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const StreamSessionSummarySchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
        }),
      ]),
    ),
    hasErrorEvent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'If <code>true</code>, this stream encountered a quota breach or failure.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
        }),
      ]),
    ),
    streamId: Type.Optional(
      Type.Intersect([
        StreamIdSchema,
        Type.Any({
          description:
            'Unique identifier for a live or previously live stream in the specified channel.',
        }),
      ]),
    ),
  },
  { ref: 'StreamSessionSummary', description: 'Summary information about a stream session.' },
)

export type StreamSessionSummary = Static<typeof StreamSessionSummarySchema>

export const StreamSessionListSchema = Type.Array(StreamSessionSummarySchema, {
  ref: 'StreamSessionList',
})

export type StreamSessionList = Static<typeof StreamSessionListSchema>

export const ListStreamSessionsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
      ]),
    ),
    streamSessions: Type.Intersect([
      StreamSessionListSchema,
      Type.Any({ description: 'List of stream sessions.' }),
    ]),
  },
  { ref: 'ListStreamSessionsResponse' },
)

export type ListStreamSessionsResponse = Static<typeof ListStreamSessionsResponseSchema>

export const StreamSummarySchema = Type.Object(
  {
    channelArn: Type.Optional(
      Type.Intersect([ChannelArnSchema, Type.Any({ description: 'Channel ARN for the stream.' })]),
    ),
    health: Type.Optional(
      Type.Intersect([StreamHealthSchema, Type.Any({ description: 'The stream’s health.' })]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        StreamStartTimeSchema,
        Type.Any({
          description:
            'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. ',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        StreamStateSchema,
        Type.Any({
          description:
            'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
        }),
      ]),
    ),
    streamId: Type.Optional(
      Type.Intersect([
        StreamIdSchema,
        Type.Any({
          description:
            'Unique identifier for a live or previously live stream in the specified channel.',
        }),
      ]),
    ),
    viewerCount: Type.Optional(
      Type.Intersect([
        StreamViewerCountSchema,
        Type.Any({
          description:
            'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
        }),
      ]),
    ),
  },
  { ref: 'StreamSummary', description: 'Summary information about a stream.' },
)

export type StreamSummary = Static<typeof StreamSummarySchema>

export const StreamListSchema = Type.Array(StreamSummarySchema, { ref: 'StreamList' })

export type StreamList = Static<typeof StreamListSchema>

export const ListStreamsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
      ]),
    ),
    streams: Type.Intersect([StreamListSchema, Type.Any({ description: 'List of streams.' })]),
  },
  { ref: 'ListStreamsResponse' },
)

export type ListStreamsResponse = Static<typeof ListStreamsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'Tags attached to the resource. Array of maps, each of the form <code>string:string (key:value)</code>.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const StopStreamResponseSchema = Type.Object({}, { ref: 'StopStreamResponse' })

export type StopStreamResponse = Static<typeof StopStreamResponseSchema>

export const StreamUnavailableSchema = Type.Any({ ref: 'StreamUnavailable' })

export type StreamUnavailable = Static<typeof StreamUnavailableSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateChannelResponseSchema = Type.Object(
  { channel: Type.Optional(ChannelSchema) },
  { ref: 'UpdateChannelResponse' },
)

export type UpdateChannelResponse = Static<typeof UpdateChannelResponseSchema>

export const ChannelArnListSchema = Type.Array(ChannelArnSchema, {
  ref: 'ChannelArnList',
  minItems: 1,
  maxItems: 50,
})

export type ChannelArnList = Static<typeof ChannelArnListSchema>

export const BatchGetChannelRequestSchema = Type.Object(
  {
    arns: Type.Intersect([
      ChannelArnListSchema,
      Type.Any({ description: 'Array of ARNs, one per channel.' }),
    ]),
  },
  { ref: 'BatchGetChannelRequest' },
)

export type BatchGetChannelRequest = Static<typeof BatchGetChannelRequestSchema>

export const StreamKeyArnListSchema = Type.Array(StreamKeyArnSchema, {
  ref: 'StreamKeyArnList',
  minItems: 1,
  maxItems: 50,
})

export type StreamKeyArnList = Static<typeof StreamKeyArnListSchema>

export const BatchGetStreamKeyRequestSchema = Type.Object(
  {
    arns: Type.Intersect([
      StreamKeyArnListSchema,
      Type.Any({ description: 'Array of ARNs, one per stream key.' }),
    ]),
  },
  { ref: 'BatchGetStreamKeyRequest' },
)

export type BatchGetStreamKeyRequest = Static<typeof BatchGetStreamKeyRequestSchema>

export const CreateChannelRequestSchema = Type.Object(
  {
    authorized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
        }),
      ]),
    ),
    insecureIngest: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        }),
      ]),
    ),
    latencyMode: Type.Optional(
      Type.Intersect([
        ChannelLatencyModeSchema,
        Type.Any({
          description:
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'Channel name.' })]),
    ),
    recordingConfigurationArn: Type.Optional(
      Type.Intersect([
        ChannelRecordingConfigurationArnSchema,
        Type.Any({
          description:
            'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateChannelRequest' },
)

export type CreateChannelRequest = Static<typeof CreateChannelRequestSchema>

export const CreateRecordingConfigurationRequestSchema = Type.Object(
  {
    destinationConfiguration: Type.Intersect([
      DestinationConfigurationSchema,
      Type.Any({
        description:
          'A complex type that contains a destination configuration for where recorded video will be stored.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        RecordingConfigurationNameSchema,
        Type.Any({
          description: 'Recording-configuration name. The value does not need to be unique.',
        }),
      ]),
    ),
    recordingReconnectWindowSeconds: Type.Optional(
      Type.Intersect([
        RecordingReconnectWindowSecondsSchema,
        Type.Any({
          description:
            'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
    thumbnailConfiguration: Type.Optional(
      Type.Intersect([
        ThumbnailConfigurationSchema,
        Type.Any({
          description:
            'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRecordingConfigurationRequest' },
)

export type CreateRecordingConfigurationRequest = Static<
  typeof CreateRecordingConfigurationRequestSchema
>

export const CreateStreamKeyRequestSchema = Type.Object(
  {
    channelArn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'ARN of the channel for which to create the stream key.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStreamKeyRequest' },
)

export type CreateStreamKeyRequest = Static<typeof CreateStreamKeyRequestSchema>

export const DeleteChannelRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'ARN of the channel to be deleted.' }),
    ]),
  },
  { ref: 'DeleteChannelRequest' },
)

export type DeleteChannelRequest = Static<typeof DeleteChannelRequestSchema>

export const DeletePlaybackKeyPairRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      PlaybackKeyPairArnSchema,
      Type.Any({ description: 'ARN of the key pair to be deleted.' }),
    ]),
  },
  { ref: 'DeletePlaybackKeyPairRequest' },
)

export type DeletePlaybackKeyPairRequest = Static<typeof DeletePlaybackKeyPairRequestSchema>

export const DeleteRecordingConfigurationRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      RecordingConfigurationArnSchema,
      Type.Any({ description: 'ARN of the recording configuration to be deleted.' }),
    ]),
  },
  { ref: 'DeleteRecordingConfigurationRequest' },
)

export type DeleteRecordingConfigurationRequest = Static<
  typeof DeleteRecordingConfigurationRequestSchema
>

export const DeleteStreamKeyRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      StreamKeyArnSchema,
      Type.Any({ description: 'ARN of the stream key to be deleted.' }),
    ]),
  },
  { ref: 'DeleteStreamKeyRequest' },
)

export type DeleteStreamKeyRequest = Static<typeof DeleteStreamKeyRequestSchema>

export const GetChannelRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({
        description: 'ARN of the channel for which the configuration is to be retrieved.',
      }),
    ]),
  },
  { ref: 'GetChannelRequest' },
)

export type GetChannelRequest = Static<typeof GetChannelRequestSchema>

export const GetPlaybackKeyPairRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      PlaybackKeyPairArnSchema,
      Type.Any({ description: 'ARN of the key pair to be returned.' }),
    ]),
  },
  { ref: 'GetPlaybackKeyPairRequest' },
)

export type GetPlaybackKeyPairRequest = Static<typeof GetPlaybackKeyPairRequestSchema>

export const GetRecordingConfigurationRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      RecordingConfigurationArnSchema,
      Type.Any({ description: 'ARN of the recording configuration to be retrieved.' }),
    ]),
  },
  { ref: 'GetRecordingConfigurationRequest' },
)

export type GetRecordingConfigurationRequest = Static<typeof GetRecordingConfigurationRequestSchema>

export const GetStreamKeyRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      StreamKeyArnSchema,
      Type.Any({ description: 'ARN for the stream key to be retrieved.' }),
    ]),
  },
  { ref: 'GetStreamKeyRequest' },
)

export type GetStreamKeyRequest = Static<typeof GetStreamKeyRequestSchema>

export const GetStreamRequestSchema = Type.Object(
  {
    channelArn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'Channel ARN for stream to be accessed.' }),
    ]),
  },
  { ref: 'GetStreamRequest' },
)

export type GetStreamRequest = Static<typeof GetStreamRequestSchema>

export const GetStreamSessionRequestSchema = Type.Object(
  {
    channelArn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'ARN of the channel resource' }),
    ]),
    streamId: Type.Optional(
      Type.Intersect([
        StreamIdSchema,
        Type.Any({
          description:
            'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
        }),
      ]),
    ),
  },
  { ref: 'GetStreamSessionRequest' },
)

export type GetStreamSessionRequest = Static<typeof GetStreamSessionRequestSchema>

export const PlaybackPublicKeyMaterialSchema = Type.String({ ref: 'PlaybackPublicKeyMaterial' })

export type PlaybackPublicKeyMaterial = Static<typeof PlaybackPublicKeyMaterialSchema>

export const ImportPlaybackKeyPairRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        PlaybackKeyPairNameSchema,
        Type.Any({ description: 'Playback-key-pair name. The value does not need to be unique.' }),
      ]),
    ),
    publicKeyMaterial: Type.Intersect([
      PlaybackPublicKeyMaterialSchema,
      Type.Any({ description: 'The public portion of a customer-generated key pair.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ]),
    ),
  },
  { ref: 'ImportPlaybackKeyPairRequest' },
)

export type ImportPlaybackKeyPairRequest = Static<typeof ImportPlaybackKeyPairRequestSchema>

export const MaxChannelResultsSchema = Type.Integer({
  ref: 'MaxChannelResults',
  minimum: 1,
  maximum: 100,
})

export type MaxChannelResults = Static<typeof MaxChannelResultsSchema>

export const ListChannelsRequestSchema = Type.Object(
  {
    filterByName: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({ description: 'Filters the channel list to match the specified name.' }),
      ]),
    ),
    filterByRecordingConfigurationArn: Type.Optional(
      Type.Intersect([
        ChannelRecordingConfigurationArnSchema,
        Type.Any({
          description:
            'Filters the channel list to match the specified recording-configuration ARN.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxChannelResultsSchema,
        Type.Any({ description: 'Maximum number of channels to return. Default: 100.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelsRequest' },
)

export type ListChannelsRequest = Static<typeof ListChannelsRequestSchema>

export const MaxPlaybackKeyPairResultsSchema = Type.Integer({
  ref: 'MaxPlaybackKeyPairResults',
  minimum: 1,
  maximum: 100,
})

export type MaxPlaybackKeyPairResults = Static<typeof MaxPlaybackKeyPairResultsSchema>

export const ListPlaybackKeyPairsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPlaybackKeyPairResultsSchema,
        Type.Any({
          description:
            'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ]),
    ),
  },
  { ref: 'ListPlaybackKeyPairsRequest' },
)

export type ListPlaybackKeyPairsRequest = Static<typeof ListPlaybackKeyPairsRequestSchema>

export const MaxRecordingConfigurationResultsSchema = Type.Integer({
  ref: 'MaxRecordingConfigurationResults',
  minimum: 1,
  maximum: 100,
})

export type MaxRecordingConfigurationResults = Static<typeof MaxRecordingConfigurationResultsSchema>

export const ListRecordingConfigurationsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxRecordingConfigurationResultsSchema,
        Type.Any({
          description:
            'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecordingConfigurationsRequest' },
)

export type ListRecordingConfigurationsRequest = Static<
  typeof ListRecordingConfigurationsRequestSchema
>

export const MaxStreamKeyResultsSchema = Type.Integer({
  ref: 'MaxStreamKeyResults',
  minimum: 1,
  maximum: 50,
})

export type MaxStreamKeyResults = Static<typeof MaxStreamKeyResultsSchema>

export const ListStreamKeysRequestSchema = Type.Object(
  {
    channelArn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'Channel ARN used to filter the list.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxStreamKeyResultsSchema,
        Type.Any({ description: 'Maximum number of streamKeys to return. Default: 1.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The first stream key to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ]),
    ),
  },
  { ref: 'ListStreamKeysRequest' },
)

export type ListStreamKeysRequest = Static<typeof ListStreamKeysRequestSchema>

export const MaxStreamResultsSchema = Type.Integer({
  ref: 'MaxStreamResults',
  minimum: 1,
  maximum: 100,
})

export type MaxStreamResults = Static<typeof MaxStreamResultsSchema>

export const ListStreamSessionsRequestSchema = Type.Object(
  {
    channelArn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'Channel ARN used to filter the list.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxStreamResultsSchema,
        Type.Any({ description: 'Maximum number of streams to return. Default: 100.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ]),
    ),
  },
  { ref: 'ListStreamSessionsRequest' },
)

export type ListStreamSessionsRequest = Static<typeof ListStreamSessionsRequestSchema>

export const StreamFiltersSchema = Type.Object(
  {
    health: Type.Optional(
      Type.Intersect([StreamHealthSchema, Type.Any({ description: 'The stream’s health.' })]),
    ),
  },
  {
    ref: 'StreamFilters',
    description: 'Object specifying the stream attribute on which to filter.',
  },
)

export type StreamFilters = Static<typeof StreamFiltersSchema>

export const ListStreamsRequestSchema = Type.Object(
  {
    filterBy: Type.Optional(
      Type.Intersect([
        StreamFiltersSchema,
        Type.Any({ description: 'Filters the stream list to match the specified criterion.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxStreamResultsSchema,
        Type.Any({ description: 'Maximum number of streams to return. Default: 100.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
      ]),
    ),
  },
  { ref: 'ListStreamsRequest' },
)

export type ListStreamsRequest = Static<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StreamMetadataSchema = Type.String({ ref: 'StreamMetadata', minLength: 1 })

export type StreamMetadata = Static<typeof StreamMetadataSchema>

export const PutMetadataRequestSchema = Type.Object(
  {
    channelArn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({
        description:
          'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
      }),
    ]),
    metadata: Type.Intersect([
      StreamMetadataSchema,
      Type.Any({ description: 'Metadata to insert into the stream. Maximum: 1 KB per request.' }),
    ]),
  },
  { ref: 'PutMetadataRequest' },
)

export type PutMetadataRequest = Static<typeof PutMetadataRequestSchema>

export const StopStreamRequestSchema = Type.Object(
  {
    channelArn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'ARN of the channel for which the stream is to be stopped.' }),
    ]),
  },
  { ref: 'StopStreamRequest' },
)

export type StopStreamRequest = Static<typeof StopStreamRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'ARN of the channel to be updated.' }),
    ]),
    authorized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the channel is private (enabled for playback authorization).',
        }),
      ]),
    ),
    insecureIngest: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        }),
      ]),
    ),
    latencyMode: Type.Optional(
      Type.Intersect([
        ChannelLatencyModeSchema,
        Type.Any({
          description:
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'Channel name.' })]),
    ),
    recordingConfigurationArn: Type.Optional(
      Type.Intersect([
        ChannelRecordingConfigurationArnSchema,
        Type.Any({
          description:
            'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateChannelRequest' },
)

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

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
