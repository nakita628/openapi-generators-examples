import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ChannelArnSchema = z
  .string()
  .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
  .min(1)
  .max(128)

export type ChannelArn = z.infer<typeof ChannelArnSchema>

export const IsAuthorizedSchema = z.boolean()

export type IsAuthorized = z.infer<typeof IsAuthorizedSchema>

export const IngestEndpointSchema = z.string()

export type IngestEndpoint = z.infer<typeof IngestEndpointSchema>

export const InsecureIngestSchema = z.boolean()

export type InsecureIngest = z.infer<typeof InsecureIngestSchema>

export const ChannelLatencyModeSchema = z.enum(['NORMAL', 'LOW'])

export type ChannelLatencyMode = z.infer<typeof ChannelLatencyModeSchema>

export const ChannelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(128)

export type ChannelName = z.infer<typeof ChannelNameSchema>

export const PlaybackURLSchema = z.string()

export type PlaybackURL = z.infer<typeof PlaybackURLSchema>

export const ChannelRecordingConfigurationArnSchema = z
  .string()
  .regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
  .min(0)
  .max(128)

export type ChannelRecordingConfigurationArn = z.infer<
  typeof ChannelRecordingConfigurationArnSchema
>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const ChannelTypeSchema = z.enum(['BASIC', 'STANDARD'])

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const ChannelSchema = z
  .object({
    arn: z
      .intersection(ChannelArnSchema, z.any().meta({ description: 'Channel ARN.' }))
      .exactOptional(),
    authorized: z
      .intersection(
        IsAuthorizedSchema,
        z
          .any()
          .meta({
            description:
              'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
          }),
      )
      .exactOptional(),
    ingestEndpoint: z
      .intersection(
        IngestEndpointSchema,
        z
          .any()
          .meta({
            description:
              'Channel ingest endpoint, part of the definition of an ingest server, used when you set up streaming software.',
          }),
      )
      .exactOptional(),
    insecureIngest: z
      .intersection(
        InsecureIngestSchema,
        z
          .any()
          .meta({
            description:
              'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
          }),
      )
      .exactOptional(),
    latencyMode: z
      .intersection(
        ChannelLatencyModeSchema,
        z
          .any()
          .meta({
            description:
              'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(ChannelNameSchema, z.any().meta({ description: 'Channel name.' }))
      .exactOptional(),
    playbackUrl: z
      .intersection(PlaybackURLSchema, z.any().meta({ description: 'Channel playback URL.' }))
      .exactOptional(),
    recordingConfigurationArn: z
      .intersection(
        ChannelRecordingConfigurationArnSchema,
        z
          .any()
          .meta({
            description:
              'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ChannelTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object specifying a channel.' })

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelsSchema = z.array(ChannelSchema)

export type Channels = z.infer<typeof ChannelsSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
  .min(1)
  .max(128)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const BatchErrorSchema = z
  .object({
    arn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'Channel ARN.' }))
      .exactOptional(),
    code: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'Error code.' }))
      .exactOptional(),
    message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'Error message, determined by the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Error related to a specific channel, specified by its ARN.' })

export type BatchError = z.infer<typeof BatchErrorSchema>

export const BatchErrorsSchema = z.array(BatchErrorSchema)

export type BatchErrors = z.infer<typeof BatchErrorsSchema>

export const BatchGetChannelResponseSchema = z.object({
  channels: z.intersection(ChannelsSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  errors: z
    .intersection(
      BatchErrorsSchema,
      z
        .any()
        .meta({ description: 'Each error object is related to a specific ARN in the request.' }),
    )
    .exactOptional(),
})

export type BatchGetChannelResponse = z.infer<typeof BatchGetChannelResponseSchema>

export const StreamKeyArnSchema = z
  .string()
  .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
  .min(1)
  .max(128)

export type StreamKeyArn = z.infer<typeof StreamKeyArnSchema>

export const StreamKeyValueSchema = z.string()

export type StreamKeyValue = z.infer<typeof StreamKeyValueSchema>

export const StreamKeySchema = z
  .object({
    arn: z
      .intersection(StreamKeyArnSchema, z.any().meta({ description: 'Stream-key ARN.' }))
      .exactOptional(),
    channelArn: z
      .intersection(ChannelArnSchema, z.any().meta({ description: 'Channel ARN for the stream.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(StreamKeyValueSchema, z.any().meta({ description: 'Stream-key value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Object specifying a stream key.' })

export type StreamKey = z.infer<typeof StreamKeySchema>

export const StreamKeysSchema = z.array(StreamKeySchema)

export type StreamKeys = z.infer<typeof StreamKeysSchema>

export const BatchGetStreamKeyResponseSchema = z.object({
  errors: z.intersection(BatchErrorsSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  streamKeys: z
    .intersection(StreamKeysSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type BatchGetStreamKeyResponse = z.infer<typeof BatchGetStreamKeyResponseSchema>

export const CreateChannelResponseSchema = z.object({
  channel: z.intersection(ChannelSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  streamKey: z.intersection(StreamKeySchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type CreateChannelResponse = z.infer<typeof CreateChannelResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const PendingVerificationSchema = z.any()

export type PendingVerification = z.infer<typeof PendingVerificationSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const RecordingConfigurationArnSchema = z
  .string()
  .regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
  .min(0)
  .max(128)

export type RecordingConfigurationArn = z.infer<typeof RecordingConfigurationArnSchema>

export const S3DestinationBucketNameSchema = z
  .string()
  .regex(/^[a-z0-9-.]+$/)
  .min(3)
  .max(63)

export type S3DestinationBucketName = z.infer<typeof S3DestinationBucketNameSchema>

export const S3DestinationConfigurationSchema = z
  .object({
    bucketName: z.intersection(
      S3DestinationBucketNameSchema,
      z
        .any()
        .meta({ description: 'Location (S3 bucket name) where recorded videos will be stored.' }),
    ),
  })
  .meta({
    description:
      'A complex type that describes an S3 location where recorded videos will be stored.',
  })

export type S3DestinationConfiguration = z.infer<typeof S3DestinationConfigurationSchema>

export const DestinationConfigurationSchema = z
  .object({
    s3: z
      .intersection(
        S3DestinationConfigurationSchema,
        z
          .any()
          .meta({
            description: 'An S3 destination configuration where recorded videos will be stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
  })

export type DestinationConfiguration = z.infer<typeof DestinationConfigurationSchema>

export const RecordingConfigurationNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(128)

export type RecordingConfigurationName = z.infer<typeof RecordingConfigurationNameSchema>

export const RecordingReconnectWindowSecondsSchema = z.int().min(0).max(300)

export type RecordingReconnectWindowSeconds = z.infer<typeof RecordingReconnectWindowSecondsSchema>

export const RecordingConfigurationStateSchema = z.enum(['CREATING', 'CREATE_FAILED', 'ACTIVE'])

export type RecordingConfigurationState = z.infer<typeof RecordingConfigurationStateSchema>

export const RecordingModeSchema = z.enum(['DISABLED', 'INTERVAL'])

export type RecordingMode = z.infer<typeof RecordingModeSchema>

export const TargetIntervalSecondsSchema = z.int().min(1).max(60)

export type TargetIntervalSeconds = z.infer<typeof TargetIntervalSecondsSchema>

export const ThumbnailConfigurationSchema = z
  .object({
    recordingMode: z
      .intersection(
        RecordingModeSchema,
        z.any().meta({ description: 'Thumbnail recording mode. Default: <code>INTERVAL</code>.' }),
      )
      .exactOptional(),
    targetIntervalSeconds: z
      .intersection(
        TargetIntervalSecondsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a configuration of thumbnails for recorded video.' })

export type ThumbnailConfiguration = z.infer<typeof ThumbnailConfigurationSchema>

export const RecordingConfigurationSchema = z
  .object({
    arn: z.intersection(
      RecordingConfigurationArnSchema,
      z.any().meta({ description: 'Recording-configuration ARN.' }),
    ),
    destinationConfiguration: z.intersection(
      DestinationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about where recorded video will be stored.',
        }),
    ),
    name: z
      .intersection(
        RecordingConfigurationNameSchema,
        z
          .any()
          .meta({
            description: 'Recording-configuration name. The value does not need to be unique.',
          }),
      )
      .exactOptional(),
    recordingReconnectWindowSeconds: z
      .intersection(
        RecordingReconnectWindowSecondsSchema,
        z
          .any()
          .meta({
            description:
              'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
          }),
      )
      .exactOptional(),
    state: z.intersection(
      RecordingConfigurationStateSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
        }),
    ),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
    thumbnailConfiguration: z
      .intersection(
        ThumbnailConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a configuration to record a channel stream.' })

export type RecordingConfiguration = z.infer<typeof RecordingConfigurationSchema>

export const CreateRecordingConfigurationResponseSchema = z.object({
  recordingConfiguration: z
    .intersection(
      RecordingConfigurationSchema,
      z.any().meta({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
    )
    .exactOptional(),
})

export type CreateRecordingConfigurationResponse = z.infer<
  typeof CreateRecordingConfigurationResponseSchema
>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const CreateStreamKeyResponseSchema = z.object({
  streamKey: z
    .intersection(
      StreamKeySchema,
      z
        .any()
        .meta({ description: 'Stream key used to authenticate an RTMPS stream for ingestion.' }),
    )
    .exactOptional(),
})

export type CreateStreamKeyResponse = z.infer<typeof CreateStreamKeyResponseSchema>

export const DeletePlaybackKeyPairResponseSchema = z.object({})

export type DeletePlaybackKeyPairResponse = z.infer<typeof DeletePlaybackKeyPairResponseSchema>

export const GetChannelResponseSchema = z.object({
  channel: z.intersection(ChannelSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type GetChannelResponse = z.infer<typeof GetChannelResponseSchema>

export const PlaybackKeyPairArnSchema = z
  .string()
  .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
  .min(1)
  .max(128)

export type PlaybackKeyPairArn = z.infer<typeof PlaybackKeyPairArnSchema>

export const PlaybackKeyPairFingerprintSchema = z.string()

export type PlaybackKeyPairFingerprint = z.infer<typeof PlaybackKeyPairFingerprintSchema>

export const PlaybackKeyPairNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(128)

export type PlaybackKeyPairName = z.infer<typeof PlaybackKeyPairNameSchema>

export const PlaybackKeyPairSchema = z
  .object({
    arn: z
      .intersection(PlaybackKeyPairArnSchema, z.any().meta({ description: 'Key-pair ARN.' }))
      .exactOptional(),
    fingerprint: z
      .intersection(
        PlaybackKeyPairFingerprintSchema,
        z.any().meta({ description: 'Key-pair identifier.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        PlaybackKeyPairNameSchema,
        z
          .any()
          .meta({ description: 'Playback-key-pair name. The value does not need to be unique.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A key pair used to sign and validate a playback authorization token.' })

export type PlaybackKeyPair = z.infer<typeof PlaybackKeyPairSchema>

export const GetPlaybackKeyPairResponseSchema = z.object({
  keyPair: z
    .intersection(
      PlaybackKeyPairSchema,
      z.any().meta({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
    )
    .exactOptional(),
})

export type GetPlaybackKeyPairResponse = z.infer<typeof GetPlaybackKeyPairResponseSchema>

export const GetRecordingConfigurationResponseSchema = z.object({
  recordingConfiguration: z
    .intersection(
      RecordingConfigurationSchema,
      z.any().meta({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
    )
    .exactOptional(),
})

export type GetRecordingConfigurationResponse = z.infer<
  typeof GetRecordingConfigurationResponseSchema
>

export const StreamHealthSchema = z.enum(['HEALTHY', 'STARVING', 'UNKNOWN'])

export type StreamHealth = z.infer<typeof StreamHealthSchema>

export const StreamStartTimeSchema = z.iso.datetime({ offset: true })

export type StreamStartTime = z.infer<typeof StreamStartTimeSchema>

export const StreamStateSchema = z.enum(['LIVE', 'OFFLINE'])

export type StreamState = z.infer<typeof StreamStateSchema>

export const StreamIdSchema = z
  .string()
  .regex(/^st-[a-zA-Z0-9]+$/)
  .length(26)

export type StreamId = z.infer<typeof StreamIdSchema>

export const StreamViewerCountSchema = z.int()

export type StreamViewerCount = z.infer<typeof StreamViewerCountSchema>

export const StreamSchema = z
  .object({
    channelArn: z
      .intersection(ChannelArnSchema, z.any().meta({ description: 'Channel ARN for the stream.' }))
      .exactOptional(),
    health: z
      .intersection(StreamHealthSchema, z.any().meta({ description: 'The stream’s health.' }))
      .exactOptional(),
    playbackUrl: z
      .intersection(
        PlaybackURLSchema,
        z
          .any()
          .meta({
            description:
              'URL of the master playlist, required by the video player to play the HLS stream.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        StreamStartTimeSchema,
        z
          .any()
          .meta({
            description:
              'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        StreamStateSchema,
        z
          .any()
          .meta({
            description:
              'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
          }),
      )
      .exactOptional(),
    streamId: z
      .intersection(
        StreamIdSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for a live or previously live stream in the specified channel.',
          }),
      )
      .exactOptional(),
    viewerCount: z
      .intersection(
        StreamViewerCountSchema,
        z
          .any()
          .meta({
            description:
              'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a live video stream that has been ingested and distributed.' })

export type Stream = z.infer<typeof StreamSchema>

export const GetStreamResponseSchema = z.object({
  stream: z.intersection(StreamSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type GetStreamResponse = z.infer<typeof GetStreamResponseSchema>

export const ChannelNotBroadcastingSchema = z.any()

export type ChannelNotBroadcasting = z.infer<typeof ChannelNotBroadcastingSchema>

export const GetStreamKeyResponseSchema = z.object({
  streamKey: z
    .intersection(
      StreamKeySchema,
      z.any().meta({ description: '<zonbook></zonbook><xhtml></xhtml>' }),
    )
    .exactOptional(),
})

export type GetStreamKeyResponse = z.infer<typeof GetStreamKeyResponseSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const AudioConfigurationSchema = z
  .object({
    channels: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Number of audio channels.' }))
      .exactOptional(),
    codec: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Codec used for the audio encoding.' }),
      )
      .exactOptional(),
    sampleRate: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Number of audio samples recorded per second.' }),
      )
      .exactOptional(),
    targetBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The expected ingest bitrate (bits per second). This is configured in the encoder.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Object specifying a stream’s audio configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  })

export type AudioConfiguration = z.infer<typeof AudioConfigurationSchema>

export const VideoConfigurationSchema = z
  .object({
    avcLevel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the degree of required decoder performance for a profile. Normally this is set automatically by the encoder. For details, see the H.264 specification.',
          }),
      )
      .exactOptional(),
    avcProfile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates to the decoder the requirements for decoding the stream. For definitions of the valid values, see the H.264 specification.',
          }),
      )
      .exactOptional(),
    codec: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Codec used for the video encoding.' }),
      )
      .exactOptional(),
    encoder: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Software or hardware used to encode the video.' }),
      )
      .exactOptional(),
    targetBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The expected ingest bitrate (bits per second). This is configured in the encoder.',
          }),
      )
      .exactOptional(),
    targetFramerate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The expected ingest framerate. This is configured in the encoder.',
          }),
      )
      .exactOptional(),
    videoHeight: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Video-resolution height in pixels.' }),
      )
      .exactOptional(),
    videoWidth: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Video-resolution width in pixels.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Object specifying a stream’s video configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  })

export type VideoConfiguration = z.infer<typeof VideoConfigurationSchema>

export const IngestConfigurationSchema = z
  .object({
    audio: z
      .intersection(
        AudioConfigurationSchema,
        z.any().meta({ description: 'Encoder settings for audio.' }),
      )
      .exactOptional(),
    video: z
      .intersection(
        VideoConfigurationSchema,
        z.any().meta({ description: 'Encoder settings for video.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Object specifying the ingest configuration set up by the broadcaster, usually in an encoder.',
  })

export type IngestConfiguration = z.infer<typeof IngestConfigurationSchema>

export const StreamEventSchema = z
  .object({
    eventTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'Time when the event occurred. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Name that identifies the stream event within a <code>type</code>.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Logical group for certain events.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Object specifying a stream’s events. For a list of events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
  })

export type StreamEvent = z.infer<typeof StreamEventSchema>

export const StreamEventsSchema = z.array(StreamEventSchema).min(0).max(500)

export type StreamEvents = z.infer<typeof StreamEventsSchema>

export const StreamSessionSchema = z
  .object({
    channel: z
      .intersection(
        ChannelSchema,
        z.any().meta({ description: 'The properties of the channel at the time of going live.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
          }),
      )
      .exactOptional(),
    ingestConfiguration: z
      .intersection(
        IngestConfigurationSchema,
        z.any().meta({ description: 'The properties of the incoming RTMP stream for the stream.' }),
      )
      .exactOptional(),
    recordingConfiguration: z
      .intersection(
        RecordingConfigurationSchema,
        z.any().meta({ description: 'The properties of recording the live stream.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          }),
      )
      .exactOptional(),
    streamId: z
      .intersection(
        StreamIdSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for a live or previously live stream in the specified channel.',
          }),
      )
      .exactOptional(),
    truncatedEvents: z
      .intersection(
        StreamEventsSchema,
        z
          .any()
          .meta({
            description:
              'List of Amazon IVS events that the stream encountered. The list is sorted by most recent events and contains up to 500 events. For Amazon IVS events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Object that captures the Amazon IVS configuration that the customer provisioned, the ingest configurations that the broadcaster used, and the most recent Amazon IVS stream events it encountered.',
  })

export type StreamSession = z.infer<typeof StreamSessionSchema>

export const GetStreamSessionResponseSchema = z.object({
  streamSession: z
    .intersection(StreamSessionSchema, z.any().meta({ description: 'List of stream details.' }))
    .exactOptional(),
})

export type GetStreamSessionResponse = z.infer<typeof GetStreamSessionResponseSchema>

export const ImportPlaybackKeyPairResponseSchema = z.object({
  keyPair: z
    .intersection(PlaybackKeyPairSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type ImportPlaybackKeyPairResponse = z.infer<typeof ImportPlaybackKeyPairResponseSchema>

export const ChannelSummarySchema = z
  .object({
    arn: z
      .intersection(ChannelArnSchema, z.any().meta({ description: 'Channel ARN.' }))
      .exactOptional(),
    authorized: z
      .intersection(
        IsAuthorizedSchema,
        z
          .any()
          .meta({
            description:
              'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
          }),
      )
      .exactOptional(),
    insecureIngest: z
      .intersection(
        InsecureIngestSchema,
        z
          .any()
          .meta({
            description:
              'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
          }),
      )
      .exactOptional(),
    latencyMode: z
      .intersection(
        ChannelLatencyModeSchema,
        z
          .any()
          .meta({
            description:
              'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(ChannelNameSchema, z.any().meta({ description: 'Channel name.' }))
      .exactOptional(),
    recordingConfigurationArn: z
      .intersection(
        ChannelRecordingConfigurationArnSchema,
        z
          .any()
          .meta({
            description:
              'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a channel.' })

export type ChannelSummary = z.infer<typeof ChannelSummarySchema>

export const ChannelListSchema = z.array(ChannelSummarySchema)

export type ChannelList = z.infer<typeof ChannelListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+\/=_-]*$/)
  .min(0)
  .max(1024)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListChannelsResponseSchema = z.object({
  channels: z.intersection(
    ChannelListSchema,
    z.any().meta({ description: 'List of the matching channels.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more channels than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
    )
    .exactOptional(),
})

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const PlaybackKeyPairSummarySchema = z
  .object({
    arn: z
      .intersection(PlaybackKeyPairArnSchema, z.any().meta({ description: 'Key-pair ARN.' }))
      .exactOptional(),
    name: z
      .intersection(
        PlaybackKeyPairNameSchema,
        z
          .any()
          .meta({ description: 'Playback-key-pair name. The value does not need to be unique.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a playback key pair.' })

export type PlaybackKeyPairSummary = z.infer<typeof PlaybackKeyPairSummarySchema>

export const PlaybackKeyPairListSchema = z.array(PlaybackKeyPairSummarySchema)

export type PlaybackKeyPairList = z.infer<typeof PlaybackKeyPairListSchema>

export const ListPlaybackKeyPairsResponseSchema = z.object({
  keyPairs: z.intersection(
    PlaybackKeyPairListSchema,
    z.any().meta({ description: 'List of key pairs.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more key pairs than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
    )
    .exactOptional(),
})

export type ListPlaybackKeyPairsResponse = z.infer<typeof ListPlaybackKeyPairsResponseSchema>

export const RecordingConfigurationSummarySchema = z
  .object({
    arn: z.intersection(
      RecordingConfigurationArnSchema,
      z.any().meta({ description: 'Recording-configuration ARN.' }),
    ),
    destinationConfiguration: z.intersection(
      DestinationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about where recorded video will be stored.',
        }),
    ),
    name: z
      .intersection(
        RecordingConfigurationNameSchema,
        z
          .any()
          .meta({
            description: 'Recording-configuration name. The value does not need to be unique.',
          }),
      )
      .exactOptional(),
    state: z.intersection(
      RecordingConfigurationStateSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
        }),
    ),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a RecordingConfiguration.' })

export type RecordingConfigurationSummary = z.infer<typeof RecordingConfigurationSummarySchema>

export const RecordingConfigurationListSchema = z.array(RecordingConfigurationSummarySchema)

export type RecordingConfigurationList = z.infer<typeof RecordingConfigurationListSchema>

export const ListRecordingConfigurationsResponseSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more recording configurations than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
    )
    .exactOptional(),
  recordingConfigurations: z.intersection(
    RecordingConfigurationListSchema,
    z.any().meta({ description: 'List of the matching recording configurations.' }),
  ),
})

export type ListRecordingConfigurationsResponse = z.infer<
  typeof ListRecordingConfigurationsResponseSchema
>

export const StreamKeySummarySchema = z
  .object({
    arn: z
      .intersection(StreamKeyArnSchema, z.any().meta({ description: 'Stream-key ARN.' }))
      .exactOptional(),
    channelArn: z
      .intersection(ChannelArnSchema, z.any().meta({ description: 'Channel ARN for the stream.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a stream key.' })

export type StreamKeySummary = z.infer<typeof StreamKeySummarySchema>

export const StreamKeyListSchema = z.array(StreamKeySummarySchema)

export type StreamKeyList = z.infer<typeof StreamKeyListSchema>

export const ListStreamKeysResponseSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more stream keys than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
    )
    .exactOptional(),
  streamKeys: z.intersection(
    StreamKeyListSchema,
    z.any().meta({ description: 'List of stream keys.' }),
  ),
})

export type ListStreamKeysResponse = z.infer<typeof ListStreamKeysResponseSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const StreamSessionSummarySchema = z
  .object({
    endTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
          }),
      )
      .exactOptional(),
    hasErrorEvent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'If <code>true</code>, this stream encountered a quota breach or failure.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          }),
      )
      .exactOptional(),
    streamId: z
      .intersection(
        StreamIdSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for a live or previously live stream in the specified channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a stream session.' })

export type StreamSessionSummary = z.infer<typeof StreamSessionSummarySchema>

export const StreamSessionListSchema = z.array(StreamSessionSummarySchema)

export type StreamSessionList = z.infer<typeof StreamSessionListSchema>

export const ListStreamSessionsResponseSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
    )
    .exactOptional(),
  streamSessions: z.intersection(
    StreamSessionListSchema,
    z.any().meta({ description: 'List of stream sessions.' }),
  ),
})

export type ListStreamSessionsResponse = z.infer<typeof ListStreamSessionsResponseSchema>

export const StreamSummarySchema = z
  .object({
    channelArn: z
      .intersection(ChannelArnSchema, z.any().meta({ description: 'Channel ARN for the stream.' }))
      .exactOptional(),
    health: z
      .intersection(StreamHealthSchema, z.any().meta({ description: 'The stream’s health.' }))
      .exactOptional(),
    startTime: z
      .intersection(
        StreamStartTimeSchema,
        z
          .any()
          .meta({
            description:
              'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. ',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        StreamStateSchema,
        z
          .any()
          .meta({
            description:
              'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
          }),
      )
      .exactOptional(),
    streamId: z
      .intersection(
        StreamIdSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for a live or previously live stream in the specified channel.',
          }),
      )
      .exactOptional(),
    viewerCount: z
      .intersection(
        StreamViewerCountSchema,
        z
          .any()
          .meta({
            description:
              'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a stream.' })

export type StreamSummary = z.infer<typeof StreamSummarySchema>

export const StreamListSchema = z.array(StreamSummarySchema)

export type StreamList = z.infer<typeof StreamListSchema>

export const ListStreamsResponseSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        }),
    )
    .exactOptional(),
  streams: z.intersection(StreamListSchema, z.any().meta({ description: 'List of streams.' })),
})

export type ListStreamsResponse = z.infer<typeof ListStreamsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'Tags attached to the resource. Array of maps, each of the form <code>string:string (key:value)</code>.',
      }),
  ),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const StopStreamResponseSchema = z.object({})

export type StopStreamResponse = z.infer<typeof StopStreamResponseSchema>

export const StreamUnavailableSchema = z.any()

export type StreamUnavailable = z.infer<typeof StreamUnavailableSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateChannelResponseSchema = z.object({ channel: ChannelSchema.exactOptional() })

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const ChannelArnListSchema = z.array(ChannelArnSchema).min(1).max(50)

export type ChannelArnList = z.infer<typeof ChannelArnListSchema>

export const BatchGetChannelRequestSchema = z.object({
  arns: z.intersection(
    ChannelArnListSchema,
    z.any().meta({ description: 'Array of ARNs, one per channel.' }),
  ),
})

export type BatchGetChannelRequest = z.infer<typeof BatchGetChannelRequestSchema>

export const StreamKeyArnListSchema = z.array(StreamKeyArnSchema).min(1).max(50)

export type StreamKeyArnList = z.infer<typeof StreamKeyArnListSchema>

export const BatchGetStreamKeyRequestSchema = z.object({
  arns: z.intersection(
    StreamKeyArnListSchema,
    z.any().meta({ description: 'Array of ARNs, one per stream key.' }),
  ),
})

export type BatchGetStreamKeyRequest = z.infer<typeof BatchGetStreamKeyRequestSchema>

export const CreateChannelRequestSchema = z.object({
  authorized: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
        }),
    )
    .exactOptional(),
  insecureIngest: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        }),
    )
    .exactOptional(),
  latencyMode: z
    .intersection(
      ChannelLatencyModeSchema,
      z
        .any()
        .meta({
          description:
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(ChannelNameSchema, z.any().meta({ description: 'Channel name.' }))
    .exactOptional(),
  recordingConfigurationArn: z
    .intersection(
      ChannelRecordingConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
    )
    .exactOptional(),
  type: z
    .intersection(
      ChannelTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateChannelRequest = z.infer<typeof CreateChannelRequestSchema>

export const CreateRecordingConfigurationRequestSchema = z.object({
  destinationConfiguration: z.intersection(
    DestinationConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'A complex type that contains a destination configuration for where recorded video will be stored.',
      }),
  ),
  name: z
    .intersection(
      RecordingConfigurationNameSchema,
      z
        .any()
        .meta({
          description: 'Recording-configuration name. The value does not need to be unique.',
        }),
    )
    .exactOptional(),
  recordingReconnectWindowSeconds: z
    .intersection(
      RecordingReconnectWindowSecondsSchema,
      z
        .any()
        .meta({
          description:
            'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
    )
    .exactOptional(),
  thumbnailConfiguration: z
    .intersection(
      ThumbnailConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
        }),
    )
    .exactOptional(),
})

export type CreateRecordingConfigurationRequest = z.infer<
  typeof CreateRecordingConfigurationRequestSchema
>

export const CreateStreamKeyRequestSchema = z.object({
  channelArn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'ARN of the channel for which to create the stream key.' }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
    )
    .exactOptional(),
})

export type CreateStreamKeyRequest = z.infer<typeof CreateStreamKeyRequestSchema>

export const DeleteChannelRequestSchema = z.object({
  arn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'ARN of the channel to be deleted.' }),
  ),
})

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const DeletePlaybackKeyPairRequestSchema = z.object({
  arn: z.intersection(
    PlaybackKeyPairArnSchema,
    z.any().meta({ description: 'ARN of the key pair to be deleted.' }),
  ),
})

export type DeletePlaybackKeyPairRequest = z.infer<typeof DeletePlaybackKeyPairRequestSchema>

export const DeleteRecordingConfigurationRequestSchema = z.object({
  arn: z.intersection(
    RecordingConfigurationArnSchema,
    z.any().meta({ description: 'ARN of the recording configuration to be deleted.' }),
  ),
})

export type DeleteRecordingConfigurationRequest = z.infer<
  typeof DeleteRecordingConfigurationRequestSchema
>

export const DeleteStreamKeyRequestSchema = z.object({
  arn: z.intersection(
    StreamKeyArnSchema,
    z.any().meta({ description: 'ARN of the stream key to be deleted.' }),
  ),
})

export type DeleteStreamKeyRequest = z.infer<typeof DeleteStreamKeyRequestSchema>

export const GetChannelRequestSchema = z.object({
  arn: z.intersection(
    ChannelArnSchema,
    z
      .any()
      .meta({ description: 'ARN of the channel for which the configuration is to be retrieved.' }),
  ),
})

export type GetChannelRequest = z.infer<typeof GetChannelRequestSchema>

export const GetPlaybackKeyPairRequestSchema = z.object({
  arn: z.intersection(
    PlaybackKeyPairArnSchema,
    z.any().meta({ description: 'ARN of the key pair to be returned.' }),
  ),
})

export type GetPlaybackKeyPairRequest = z.infer<typeof GetPlaybackKeyPairRequestSchema>

export const GetRecordingConfigurationRequestSchema = z.object({
  arn: z.intersection(
    RecordingConfigurationArnSchema,
    z.any().meta({ description: 'ARN of the recording configuration to be retrieved.' }),
  ),
})

export type GetRecordingConfigurationRequest = z.infer<
  typeof GetRecordingConfigurationRequestSchema
>

export const GetStreamKeyRequestSchema = z.object({
  arn: z.intersection(
    StreamKeyArnSchema,
    z.any().meta({ description: 'ARN for the stream key to be retrieved.' }),
  ),
})

export type GetStreamKeyRequest = z.infer<typeof GetStreamKeyRequestSchema>

export const GetStreamRequestSchema = z.object({
  channelArn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'Channel ARN for stream to be accessed.' }),
  ),
})

export type GetStreamRequest = z.infer<typeof GetStreamRequestSchema>

export const GetStreamSessionRequestSchema = z.object({
  channelArn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'ARN of the channel resource' }),
  ),
  streamId: z
    .intersection(
      StreamIdSchema,
      z
        .any()
        .meta({
          description:
            'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
        }),
    )
    .exactOptional(),
})

export type GetStreamSessionRequest = z.infer<typeof GetStreamSessionRequestSchema>

export const PlaybackPublicKeyMaterialSchema = z.string()

export type PlaybackPublicKeyMaterial = z.infer<typeof PlaybackPublicKeyMaterialSchema>

export const ImportPlaybackKeyPairRequestSchema = z.object({
  name: z
    .intersection(
      PlaybackKeyPairNameSchema,
      z
        .any()
        .meta({ description: 'Playback-key-pair name. The value does not need to be unique.' }),
    )
    .exactOptional(),
  publicKeyMaterial: z.intersection(
    PlaybackPublicKeyMaterialSchema,
    z.any().meta({ description: 'The public portion of a customer-generated key pair.' }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
    )
    .exactOptional(),
})

export type ImportPlaybackKeyPairRequest = z.infer<typeof ImportPlaybackKeyPairRequestSchema>

export const MaxChannelResultsSchema = z.int().min(1).max(100)

export type MaxChannelResults = z.infer<typeof MaxChannelResultsSchema>

export const ListChannelsRequestSchema = z.object({
  filterByName: z
    .intersection(
      ChannelNameSchema,
      z.any().meta({ description: 'Filters the channel list to match the specified name.' }),
    )
    .exactOptional(),
  filterByRecordingConfigurationArn: z
    .intersection(
      ChannelRecordingConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'Filters the channel list to match the specified recording-configuration ARN.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxChannelResultsSchema,
      z.any().meta({ description: 'Maximum number of channels to return. Default: 100.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
    )
    .exactOptional(),
})

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const MaxPlaybackKeyPairResultsSchema = z.int().min(1).max(100)

export type MaxPlaybackKeyPairResults = z.infer<typeof MaxPlaybackKeyPairResultsSchema>

export const ListPlaybackKeyPairsRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxPlaybackKeyPairResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
    )
    .exactOptional(),
})

export type ListPlaybackKeyPairsRequest = z.infer<typeof ListPlaybackKeyPairsRequestSchema>

export const MaxRecordingConfigurationResultsSchema = z.int().min(1).max(100)

export type MaxRecordingConfigurationResults = z.infer<
  typeof MaxRecordingConfigurationResultsSchema
>

export const ListRecordingConfigurationsRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxRecordingConfigurationResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
    )
    .exactOptional(),
})

export type ListRecordingConfigurationsRequest = z.infer<
  typeof ListRecordingConfigurationsRequestSchema
>

export const MaxStreamKeyResultsSchema = z.int().min(1).max(50)

export type MaxStreamKeyResults = z.infer<typeof MaxStreamKeyResultsSchema>

export const ListStreamKeysRequestSchema = z.object({
  channelArn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'Channel ARN used to filter the list.' }),
  ),
  maxResults: z
    .intersection(
      MaxStreamKeyResultsSchema,
      z.any().meta({ description: 'Maximum number of streamKeys to return. Default: 1.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The first stream key to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
    )
    .exactOptional(),
})

export type ListStreamKeysRequest = z.infer<typeof ListStreamKeysRequestSchema>

export const MaxStreamResultsSchema = z.int().min(1).max(100)

export type MaxStreamResults = z.infer<typeof MaxStreamResultsSchema>

export const ListStreamSessionsRequestSchema = z.object({
  channelArn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'Channel ARN used to filter the list.' }),
  ),
  maxResults: z
    .intersection(
      MaxStreamResultsSchema,
      z.any().meta({ description: 'Maximum number of streams to return. Default: 100.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
    )
    .exactOptional(),
})

export type ListStreamSessionsRequest = z.infer<typeof ListStreamSessionsRequestSchema>

export const StreamFiltersSchema = z
  .object({
    health: z
      .intersection(StreamHealthSchema, z.any().meta({ description: 'The stream’s health.' }))
      .exactOptional(),
  })
  .meta({ description: 'Object specifying the stream attribute on which to filter.' })

export type StreamFilters = z.infer<typeof StreamFiltersSchema>

export const ListStreamsRequestSchema = z.object({
  filterBy: z
    .intersection(
      StreamFiltersSchema,
      z.any().meta({ description: 'Filters the stream list to match the specified criterion.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxStreamResultsSchema,
      z.any().meta({ description: 'Maximum number of streams to return. Default: 100.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        }),
    )
    .exactOptional(),
})

export type ListStreamsRequest = z.infer<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StreamMetadataSchema = z.string().min(1)

export type StreamMetadata = z.infer<typeof StreamMetadataSchema>

export const PutMetadataRequestSchema = z.object({
  channelArn: z.intersection(
    ChannelArnSchema,
    z
      .any()
      .meta({
        description:
          'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
      }),
  ),
  metadata: z.intersection(
    StreamMetadataSchema,
    z.any().meta({ description: 'Metadata to insert into the stream. Maximum: 1 KB per request.' }),
  ),
})

export type PutMetadataRequest = z.infer<typeof PutMetadataRequestSchema>

export const StopStreamRequestSchema = z.object({
  channelArn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'ARN of the channel for which the stream is to be stopped.' }),
  ),
})

export type StopStreamRequest = z.infer<typeof StopStreamRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = z.object({
  arn: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'ARN of the channel to be updated.' }),
  ),
  authorized: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Whether the channel is private (enabled for playback authorization).',
        }),
    )
    .exactOptional(),
  insecureIngest: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        }),
    )
    .exactOptional(),
  latencyMode: z
    .intersection(
      ChannelLatencyModeSchema,
      z
        .any()
        .meta({
          description:
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(ChannelNameSchema, z.any().meta({ description: 'Channel name.' }))
    .exactOptional(),
  recordingConfigurationArn: z
    .intersection(
      ChannelRecordingConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
        }),
    )
    .exactOptional(),
  type: z
    .intersection(
      ChannelTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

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

export const postBatchGetChannelHandler = defineHandler({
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
    arns: z
      .array(ChannelArnSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Array of ARNs, one per channel.' }),
  }),
  response: BatchGetChannelResponseSchema,
})

export const postBatchGetStreamKeyHandler = defineHandler({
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
    arns: z
      .array(StreamKeyArnSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Array of ARNs, one per stream key.' }),
  }),
  response: BatchGetStreamKeyResponseSchema,
})

export const postCreateChannelHandler = defineHandler({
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
    authorized: z
      .boolean()
      .meta({
        description:
          'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
      })
      .exactOptional(),
    insecureIngest: z
      .boolean()
      .meta({
        description:
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      })
      .exactOptional(),
    latencyMode: z
      .enum(['NORMAL', 'LOW'])
      .meta({
        description:
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9-_]*$/)
      .min(0)
      .max(128)
      .meta({ description: 'Channel name.' })
      .exactOptional(),
    recordingConfigurationArn: z
      .string()
      .regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
      .min(0)
      .max(128)
      .meta({
        description:
          'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      .exactOptional(),
    type: z
      .enum(['BASIC', 'STANDARD'])
      .meta({
        description:
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: CreateChannelResponseSchema,
})

export const postCreateRecordingConfigurationHandler = defineHandler({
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
    destinationConfiguration: z
      .object({
        s3: z
          .intersection(
            S3DestinationConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'An S3 destination configuration where recorded videos will be stored.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
      }),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9-_]*$/)
      .min(0)
      .max(128)
      .meta({ description: 'Recording-configuration name. The value does not need to be unique.' })
      .exactOptional(),
    recordingReconnectWindowSeconds: z
      .int()
      .min(0)
      .max(300)
      .meta({
        description:
          'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      .exactOptional(),
    thumbnailConfiguration: z
      .object({
        recordingMode: z
          .intersection(
            RecordingModeSchema,
            z
              .any()
              .meta({ description: 'Thumbnail recording mode. Default: <code>INTERVAL</code>.' }),
          )
          .exactOptional(),
        targetIntervalSeconds: z
          .intersection(
            TargetIntervalSecondsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'An object representing a configuration of thumbnails for recorded video.',
      })
      .exactOptional(),
  }),
  response: CreateRecordingConfigurationResponseSchema,
})

export const postCreateStreamKeyHandler = defineHandler({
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
    channelArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the channel for which to create the stream key.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      .exactOptional(),
  }),
  response: CreateStreamKeyResponseSchema,
})

export const postDeleteChannelHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the channel to be deleted.' }),
  }),
})

export const postDeletePlaybackKeyPairHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the key pair to be deleted.' }),
  }),
  response: DeletePlaybackKeyPairResponseSchema,
})

export const postDeleteRecordingConfigurationHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
      .min(0)
      .max(128)
      .meta({ description: 'ARN of the recording configuration to be deleted.' }),
  }),
})

export const postDeleteStreamKeyHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the stream key to be deleted.' }),
  }),
})

export const postGetChannelHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the channel for which the configuration is to be retrieved.' }),
  }),
  response: GetChannelResponseSchema,
})

export const postGetPlaybackKeyPairHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the key pair to be returned.' }),
  }),
  response: GetPlaybackKeyPairResponseSchema,
})

export const postGetRecordingConfigurationHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
      .min(0)
      .max(128)
      .meta({ description: 'ARN of the recording configuration to be retrieved.' }),
  }),
  response: GetRecordingConfigurationResponseSchema,
})

export const postGetStreamHandler = defineHandler({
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
    channelArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'Channel ARN for stream to be accessed.' }),
  }),
  response: GetStreamResponseSchema,
})

export const postGetStreamKeyHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN for the stream key to be retrieved.' }),
  }),
  response: GetStreamKeyResponseSchema,
})

export const postGetStreamSessionHandler = defineHandler({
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
    channelArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the channel resource' }),
    streamId: z
      .string()
      .regex(/^st-[a-zA-Z0-9]+$/)
      .length(26)
      .meta({
        description:
          'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
      })
      .exactOptional(),
  }),
  response: GetStreamSessionResponseSchema,
})

export const postImportPlaybackKeyPairHandler = defineHandler({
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
    name: z
      .string()
      .regex(/^[a-zA-Z0-9-_]*$/)
      .min(0)
      .max(128)
      .meta({ description: 'Playback-key-pair name. The value does not need to be unique.' })
      .exactOptional(),
    publicKeyMaterial: z
      .string()
      .meta({ description: 'The public portion of a customer-generated key pair.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      .exactOptional(),
  }),
  response: ImportPlaybackKeyPairResponseSchema,
})

export const postListChannelsHandler = defineHandler({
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
  }),
  json: z.object({
    filterByName: z
      .string()
      .regex(/^[a-zA-Z0-9-_]*$/)
      .min(0)
      .max(128)
      .meta({ description: 'Filters the channel list to match the specified name.' })
      .exactOptional(),
    filterByRecordingConfigurationArn: z
      .string()
      .regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
      .min(0)
      .max(128)
      .meta({
        description: 'Filters the channel list to match the specified recording-configuration ARN.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of channels to return. Default: 100.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=_-]*$/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      .exactOptional(),
  }),
  response: ListChannelsResponseSchema,
})

export const postListPlaybackKeyPairsHandler = defineHandler({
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
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=_-]*$/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      .exactOptional(),
  }),
  response: ListPlaybackKeyPairsResponseSchema,
})

export const postListRecordingConfigurationsHandler = defineHandler({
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
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=_-]*$/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      .exactOptional(),
  }),
  response: ListRecordingConfigurationsResponseSchema,
})

export const postListStreamKeysHandler = defineHandler({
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
  }),
  json: z.object({
    channelArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'Channel ARN used to filter the list.' }),
    maxResults: z
      .int()
      .min(1)
      .max(50)
      .meta({ description: 'Maximum number of streamKeys to return. Default: 1.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=_-]*$/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'The first stream key to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      .exactOptional(),
  }),
  response: ListStreamKeysResponseSchema,
})

export const postListStreamSessionsHandler = defineHandler({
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
  }),
  json: z.object({
    channelArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'Channel ARN used to filter the list.' }),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of streams to return. Default: 100.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=_-]*$/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      .exactOptional(),
  }),
  response: ListStreamSessionsResponseSchema,
})

export const postListStreamsHandler = defineHandler({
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
  }),
  json: z.object({
    filterBy: z
      .object({
        health: z
          .intersection(StreamHealthSchema, z.any().meta({ description: 'The stream’s health.' }))
          .exactOptional(),
      })
      .meta({ description: 'Object specifying the stream attribute on which to filter.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of streams to return. Default: 100.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=_-]*$/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      .exactOptional(),
  }),
  response: ListStreamsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128),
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
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(50),
    ),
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
  response: UntagResourceResponseSchema,
})

export const postPutMetadataHandler = defineHandler({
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
    channelArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({
        description:
          'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
      }),
    metadata: z
      .string()
      .min(1)
      .meta({ description: 'Metadata to insert into the stream. Maximum: 1 KB per request.' }),
  }),
})

export const postStopStreamHandler = defineHandler({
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
    channelArn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the channel for which the stream is to be stopped.' }),
  }),
  response: StopStreamResponseSchema,
})

export const postUpdateChannelHandler = defineHandler({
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
    arn: z
      .string()
      .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'ARN of the channel to be updated.' }),
    authorized: z
      .boolean()
      .meta({ description: 'Whether the channel is private (enabled for playback authorization).' })
      .exactOptional(),
    insecureIngest: z
      .boolean()
      .meta({
        description:
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      })
      .exactOptional(),
    latencyMode: z
      .enum(['NORMAL', 'LOW'])
      .meta({
        description:
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9-_]*$/)
      .min(0)
      .max(128)
      .meta({ description: 'Channel name.' })
      .exactOptional(),
    recordingConfigurationArn: z
      .string()
      .regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
      .min(0)
      .max(128)
      .meta({
        description:
          'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
      })
      .exactOptional(),
    type: z
      .enum(['BASIC', 'STANDARD'])
      .meta({
        description:
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: UpdateChannelResponseSchema,
})
