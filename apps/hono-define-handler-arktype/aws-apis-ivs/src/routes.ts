import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ChannelArnSchema = type('string')
  .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ChannelArn = typeof ChannelArnSchema.infer

export const IsAuthorizedSchema = type('boolean')

export type IsAuthorized = typeof IsAuthorizedSchema.infer

export const IngestEndpointSchema = type('string')

export type IngestEndpoint = typeof IngestEndpointSchema.infer

export const InsecureIngestSchema = type('boolean')

export type InsecureIngest = typeof InsecureIngestSchema.infer

export const ChannelLatencyModeSchema = type("'NORMAL' | 'LOW'")

export type ChannelLatencyMode = typeof ChannelLatencyModeSchema.infer

export const ChannelNameSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ChannelName = typeof ChannelNameSchema.infer

export const PlaybackURLSchema = type('string')

export type PlaybackURL = typeof PlaybackURLSchema.infer

export const ChannelRecordingConfigurationArnSchema = type('string')
  .and(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ChannelRecordingConfigurationArn = typeof ChannelRecordingConfigurationArnSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const ChannelTypeSchema = type("'BASIC' | 'STANDARD'")

export type ChannelType = typeof ChannelTypeSchema.infer

export const ChannelSchema = type({
  'arn?': type(ChannelArnSchema).and(type('unknown').describe('Channel ARN.')),
  'authorized?': type(IsAuthorizedSchema).and(
    type('unknown').describe(
      'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
    ),
  ),
  'ingestEndpoint?': type(IngestEndpointSchema).and(
    type('unknown').describe(
      'Channel ingest endpoint, part of the definition of an ingest server, used when you set up streaming software.',
    ),
  ),
  'insecureIngest?': type(InsecureIngestSchema).and(
    type('unknown').describe(
      'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
    ),
  ),
  'latencyMode?': type(ChannelLatencyModeSchema).and(
    type('unknown').describe(
      'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
    ),
  ),
  'name?': type(ChannelNameSchema).and(type('unknown').describe('Channel name.')),
  'playbackUrl?': type(PlaybackURLSchema).and(type('unknown').describe('Channel playback URL.')),
  'recordingConfigurationArn?': type(ChannelRecordingConfigurationArnSchema).and(
    type('unknown').describe(
      'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
  'type?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
    ),
  ),
}).describe('Object specifying a channel.')

export type Channel = typeof ChannelSchema.infer

export const ChannelsSchema = type(ChannelSchema).array()

export type Channels = typeof ChannelsSchema.infer

export const ResourceArnSchema = type('string')
  .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const BatchErrorSchema = type({
  'arn?': type(ResourceArnSchema).and(type('unknown').describe('Channel ARN.')),
  'code?': type(ErrorCodeSchema).and(type('unknown').describe('Error code.')),
  'message?': type(ErrorMessageSchema).and(
    type('unknown').describe('Error message, determined by the application.'),
  ),
}).describe('Error related to a specific channel, specified by its ARN.')

export type BatchError = typeof BatchErrorSchema.infer

export const BatchErrorsSchema = type(BatchErrorSchema).array()

export type BatchErrors = typeof BatchErrorsSchema.infer

export const BatchGetChannelResponseSchema = type({
  'channels?': type(ChannelsSchema).and(type('unknown').describe('<p/>')),
  'errors?': type(BatchErrorsSchema).and(
    type('unknown').describe('Each error object is related to a specific ARN in the request.'),
  ),
})

export type BatchGetChannelResponse = typeof BatchGetChannelResponseSchema.infer

export const StreamKeyArnSchema = type('string')
  .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StreamKeyArn = typeof StreamKeyArnSchema.infer

export const StreamKeyValueSchema = type('string')

export type StreamKeyValue = typeof StreamKeyValueSchema.infer

export const StreamKeySchema = type({
  'arn?': type(StreamKeyArnSchema).and(type('unknown').describe('Stream-key ARN.')),
  'channelArn?': type(ChannelArnSchema).and(
    type('unknown').describe('Channel ARN for the stream.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
  'value?': type(StreamKeyValueSchema).and(type('unknown').describe('Stream-key value.')),
}).describe('Object specifying a stream key.')

export type StreamKey = typeof StreamKeySchema.infer

export const StreamKeysSchema = type(StreamKeySchema).array()

export type StreamKeys = typeof StreamKeysSchema.infer

export const BatchGetStreamKeyResponseSchema = type({
  'errors?': type(BatchErrorsSchema).and(type('unknown').describe('<p/>')),
  'streamKeys?': type(StreamKeysSchema).and(type('unknown').describe('<p/>')),
})

export type BatchGetStreamKeyResponse = typeof BatchGetStreamKeyResponseSchema.infer

export const CreateChannelResponseSchema = type({
  'channel?': type(ChannelSchema).and(type('unknown').describe('<p/>')),
  'streamKey?': type(StreamKeySchema).and(type('unknown').describe('<p/>')),
})

export type CreateChannelResponse = typeof CreateChannelResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const PendingVerificationSchema = type('unknown')

export type PendingVerification = typeof PendingVerificationSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const RecordingConfigurationArnSchema = type('string')
  .and(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RecordingConfigurationArn = typeof RecordingConfigurationArnSchema.infer

export const S3DestinationBucketNameSchema = type('string')
  .and(/^[a-z0-9-.]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3DestinationBucketName = typeof S3DestinationBucketNameSchema.infer

export const S3DestinationConfigurationSchema = type({
  bucketName: type(S3DestinationBucketNameSchema).and(
    type('unknown').describe('Location (S3 bucket name) where recorded videos will be stored.'),
  ),
}).describe('A complex type that describes an S3 location where recorded videos will be stored.')

export type S3DestinationConfiguration = typeof S3DestinationConfigurationSchema.infer

export const DestinationConfigurationSchema = type({
  's3?': type(S3DestinationConfigurationSchema).and(
    type('unknown').describe(
      'An S3 destination configuration where recorded videos will be stored.',
    ),
  ),
}).describe(
  'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
)

export type DestinationConfiguration = typeof DestinationConfigurationSchema.infer

export const RecordingConfigurationNameSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RecordingConfigurationName = typeof RecordingConfigurationNameSchema.infer

export const RecordingReconnectWindowSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 300',
)

export type RecordingReconnectWindowSeconds = typeof RecordingReconnectWindowSecondsSchema.infer

export const RecordingConfigurationStateSchema = type("'CREATING' | 'CREATE_FAILED' | 'ACTIVE'")

export type RecordingConfigurationState = typeof RecordingConfigurationStateSchema.infer

export const RecordingModeSchema = type("'DISABLED' | 'INTERVAL'")

export type RecordingMode = typeof RecordingModeSchema.infer

export const TargetIntervalSecondsSchema = type('number.integer >= 1 & number.integer <= 60')

export type TargetIntervalSeconds = typeof TargetIntervalSecondsSchema.infer

export const ThumbnailConfigurationSchema = type({
  'recordingMode?': type(RecordingModeSchema).and(
    type('unknown').describe('Thumbnail recording mode. Default: <code>INTERVAL</code>.'),
  ),
  'targetIntervalSeconds?': type(TargetIntervalSecondsSchema).and(
    type('unknown').describe(
      '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
    ),
  ),
}).describe('An object representing a configuration of thumbnails for recorded video.')

export type ThumbnailConfiguration = typeof ThumbnailConfigurationSchema.infer

export const RecordingConfigurationSchema = type({
  arn: type(RecordingConfigurationArnSchema).and(
    type('unknown').describe('Recording-configuration ARN.'),
  ),
  destinationConfiguration: type(DestinationConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains information about where recorded video will be stored.',
    ),
  ),
  'name?': type(RecordingConfigurationNameSchema).and(
    type('unknown').describe('Recording-configuration name. The value does not need to be unique.'),
  ),
  'recordingReconnectWindowSeconds?': type(RecordingReconnectWindowSecondsSchema).and(
    type('unknown').describe(
      'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
    ),
  ),
  state: type(RecordingConfigurationStateSchema).and(
    type('unknown').describe(
      'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
  'thumbnailConfiguration?': type(ThumbnailConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
    ),
  ),
}).describe('An object representing a configuration to record a channel stream.')

export type RecordingConfiguration = typeof RecordingConfigurationSchema.infer

export const CreateRecordingConfigurationResponseSchema = type({
  'recordingConfiguration?': type(RecordingConfigurationSchema).and(
    type('unknown').describe('<zonbook></zonbook><xhtml></xhtml>'),
  ),
})

export type CreateRecordingConfigurationResponse =
  typeof CreateRecordingConfigurationResponseSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const CreateStreamKeyResponseSchema = type({
  'streamKey?': type(StreamKeySchema).and(
    type('unknown').describe('Stream key used to authenticate an RTMPS stream for ingestion.'),
  ),
})

export type CreateStreamKeyResponse = typeof CreateStreamKeyResponseSchema.infer

export const DeletePlaybackKeyPairResponseSchema = type({})

export type DeletePlaybackKeyPairResponse = typeof DeletePlaybackKeyPairResponseSchema.infer

export const GetChannelResponseSchema = type({
  'channel?': type(ChannelSchema).and(type('unknown').describe('<p/>')),
})

export type GetChannelResponse = typeof GetChannelResponseSchema.infer

export const PlaybackKeyPairArnSchema = type('string')
  .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PlaybackKeyPairArn = typeof PlaybackKeyPairArnSchema.infer

export const PlaybackKeyPairFingerprintSchema = type('string')

export type PlaybackKeyPairFingerprint = typeof PlaybackKeyPairFingerprintSchema.infer

export const PlaybackKeyPairNameSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PlaybackKeyPairName = typeof PlaybackKeyPairNameSchema.infer

export const PlaybackKeyPairSchema = type({
  'arn?': type(PlaybackKeyPairArnSchema).and(type('unknown').describe('Key-pair ARN.')),
  'fingerprint?': type(PlaybackKeyPairFingerprintSchema).and(
    type('unknown').describe('Key-pair identifier.'),
  ),
  'name?': type(PlaybackKeyPairNameSchema).and(
    type('unknown').describe('Playback-key-pair name. The value does not need to be unique.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
}).describe('A key pair used to sign and validate a playback authorization token.')

export type PlaybackKeyPair = typeof PlaybackKeyPairSchema.infer

export const GetPlaybackKeyPairResponseSchema = type({
  'keyPair?': type(PlaybackKeyPairSchema).and(
    type('unknown').describe('<zonbook></zonbook><xhtml></xhtml>'),
  ),
})

export type GetPlaybackKeyPairResponse = typeof GetPlaybackKeyPairResponseSchema.infer

export const GetRecordingConfigurationResponseSchema = type({
  'recordingConfiguration?': type(RecordingConfigurationSchema).and(
    type('unknown').describe('<zonbook></zonbook><xhtml></xhtml>'),
  ),
})

export type GetRecordingConfigurationResponse = typeof GetRecordingConfigurationResponseSchema.infer

export const StreamHealthSchema = type("'HEALTHY' | 'STARVING' | 'UNKNOWN'")

export type StreamHealth = typeof StreamHealthSchema.infer

export const StreamStartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StreamStartTime = typeof StreamStartTimeSchema.infer

export const StreamStateSchema = type("'LIVE' | 'OFFLINE'")

export type StreamState = typeof StreamStateSchema.infer

export const StreamIdSchema = type('string')
  .and(/^st-[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))

export type StreamId = typeof StreamIdSchema.infer

export const StreamViewerCountSchema = type('number.integer')

export type StreamViewerCount = typeof StreamViewerCountSchema.infer

export const StreamSchema = type({
  'channelArn?': type(ChannelArnSchema).and(
    type('unknown').describe('Channel ARN for the stream.'),
  ),
  'health?': type(StreamHealthSchema).and(type('unknown').describe('The stream’s health.')),
  'playbackUrl?': type(PlaybackURLSchema).and(
    type('unknown').describe(
      'URL of the master playlist, required by the video player to play the HLS stream.',
    ),
  ),
  'startTime?': type(StreamStartTimeSchema).and(
    type('unknown').describe(
      'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
    ),
  ),
  'state?': type(StreamStateSchema).and(
    type('unknown').describe(
      'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
    ),
  ),
  'streamId?': type(StreamIdSchema).and(
    type('unknown').describe(
      'Unique identifier for a live or previously live stream in the specified channel.',
    ),
  ),
  'viewerCount?': type(StreamViewerCountSchema).and(
    type('unknown').describe(
      'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
    ),
  ),
}).describe('Specifies a live video stream that has been ingested and distributed.')

export type Stream = typeof StreamSchema.infer

export const GetStreamResponseSchema = type({
  'stream?': type(StreamSchema).and(type('unknown').describe('<p/>')),
})

export type GetStreamResponse = typeof GetStreamResponseSchema.infer

export const ChannelNotBroadcastingSchema = type('unknown')

export type ChannelNotBroadcasting = typeof ChannelNotBroadcastingSchema.infer

export const GetStreamKeyResponseSchema = type({
  'streamKey?': type(StreamKeySchema).and(
    type('unknown').describe('<zonbook></zonbook><xhtml></xhtml>'),
  ),
})

export type GetStreamKeyResponse = typeof GetStreamKeyResponseSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AudioConfigurationSchema = type({
  'channels?': type(IntegerSchema).and(type('unknown').describe('Number of audio channels.')),
  'codec?': type(StringSchema).and(type('unknown').describe('Codec used for the audio encoding.')),
  'sampleRate?': type(IntegerSchema).and(
    type('unknown').describe('Number of audio samples recorded per second.'),
  ),
  'targetBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The expected ingest bitrate (bits per second). This is configured in the encoder.',
    ),
  ),
}).describe(
  'Object specifying a stream’s audio configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
)

export type AudioConfiguration = typeof AudioConfigurationSchema.infer

export const VideoConfigurationSchema = type({
  'avcLevel?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the degree of required decoder performance for a profile. Normally this is set automatically by the encoder. For details, see the H.264 specification.',
    ),
  ),
  'avcProfile?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates to the decoder the requirements for decoding the stream. For definitions of the valid values, see the H.264 specification.',
    ),
  ),
  'codec?': type(StringSchema).and(type('unknown').describe('Codec used for the video encoding.')),
  'encoder?': type(StringSchema).and(
    type('unknown').describe('Software or hardware used to encode the video.'),
  ),
  'targetBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The expected ingest bitrate (bits per second). This is configured in the encoder.',
    ),
  ),
  'targetFramerate?': type(IntegerSchema).and(
    type('unknown').describe('The expected ingest framerate. This is configured in the encoder.'),
  ),
  'videoHeight?': type(IntegerSchema).and(
    type('unknown').describe('Video-resolution height in pixels.'),
  ),
  'videoWidth?': type(IntegerSchema).and(
    type('unknown').describe('Video-resolution width in pixels.'),
  ),
}).describe(
  'Object specifying a stream’s video configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
)

export type VideoConfiguration = typeof VideoConfigurationSchema.infer

export const IngestConfigurationSchema = type({
  'audio?': type(AudioConfigurationSchema).and(
    type('unknown').describe('Encoder settings for audio.'),
  ),
  'video?': type(VideoConfigurationSchema).and(
    type('unknown').describe('Encoder settings for video.'),
  ),
}).describe(
  'Object specifying the ingest configuration set up by the broadcaster, usually in an encoder.',
)

export type IngestConfiguration = typeof IngestConfigurationSchema.infer

export const StreamEventSchema = type({
  'eventTime?': type(TimeSchema).and(
    type('unknown').describe(
      'Time when the event occurred. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('Name that identifies the stream event within a <code>type</code>.'),
  ),
  'type?': type(StringSchema).and(type('unknown').describe('Logical group for certain events.')),
}).describe(
  'Object specifying a stream’s events. For a list of events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
)

export type StreamEvent = typeof StreamEventSchema.infer

export const StreamEventsSchema = type(type(StreamEventSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type StreamEvents = typeof StreamEventsSchema.infer

export const StreamSessionSchema = type({
  'channel?': type(ChannelSchema).and(
    type('unknown').describe('The properties of the channel at the time of going live.'),
  ),
  'endTime?': type(TimeSchema).and(
    type('unknown').describe(
      'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
    ),
  ),
  'ingestConfiguration?': type(IngestConfigurationSchema).and(
    type('unknown').describe('The properties of the incoming RTMP stream for the stream.'),
  ),
  'recordingConfiguration?': type(RecordingConfigurationSchema).and(
    type('unknown').describe('The properties of recording the live stream.'),
  ),
  'startTime?': type(TimeSchema).and(
    type('unknown').describe(
      'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
    ),
  ),
  'streamId?': type(StreamIdSchema).and(
    type('unknown').describe(
      'Unique identifier for a live or previously live stream in the specified channel.',
    ),
  ),
  'truncatedEvents?': type(StreamEventsSchema).and(
    type('unknown').describe(
      'List of Amazon IVS events that the stream encountered. The list is sorted by most recent events and contains up to 500 events. For Amazon IVS events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
    ),
  ),
}).describe(
  'Object that captures the Amazon IVS configuration that the customer provisioned, the ingest configurations that the broadcaster used, and the most recent Amazon IVS stream events it encountered.',
)

export type StreamSession = typeof StreamSessionSchema.infer

export const GetStreamSessionResponseSchema = type({
  'streamSession?': type(StreamSessionSchema).and(
    type('unknown').describe('List of stream details.'),
  ),
})

export type GetStreamSessionResponse = typeof GetStreamSessionResponseSchema.infer

export const ImportPlaybackKeyPairResponseSchema = type({
  'keyPair?': type(PlaybackKeyPairSchema).and(type('unknown').describe('<p/>')),
})

export type ImportPlaybackKeyPairResponse = typeof ImportPlaybackKeyPairResponseSchema.infer

export const ChannelSummarySchema = type({
  'arn?': type(ChannelArnSchema).and(type('unknown').describe('Channel ARN.')),
  'authorized?': type(IsAuthorizedSchema).and(
    type('unknown').describe(
      'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
    ),
  ),
  'insecureIngest?': type(InsecureIngestSchema).and(
    type('unknown').describe(
      'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
    ),
  ),
  'latencyMode?': type(ChannelLatencyModeSchema).and(
    type('unknown').describe(
      'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
    ),
  ),
  'name?': type(ChannelNameSchema).and(type('unknown').describe('Channel name.')),
  'recordingConfigurationArn?': type(ChannelRecordingConfigurationArnSchema).and(
    type('unknown').describe(
      'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
}).describe('Summary information about a channel.')

export type ChannelSummary = typeof ChannelSummarySchema.infer

export const ChannelListSchema = type(ChannelSummarySchema).array()

export type ChannelList = typeof ChannelListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[a-zA-Z0-9+\/=_-]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListChannelsResponseSchema = type({
  channels: type(ChannelListSchema).and(type('unknown').describe('List of the matching channels.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more channels than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
    ),
  ),
})

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const PlaybackKeyPairSummarySchema = type({
  'arn?': type(PlaybackKeyPairArnSchema).and(type('unknown').describe('Key-pair ARN.')),
  'name?': type(PlaybackKeyPairNameSchema).and(
    type('unknown').describe('Playback-key-pair name. The value does not need to be unique.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
}).describe('Summary information about a playback key pair.')

export type PlaybackKeyPairSummary = typeof PlaybackKeyPairSummarySchema.infer

export const PlaybackKeyPairListSchema = type(PlaybackKeyPairSummarySchema).array()

export type PlaybackKeyPairList = typeof PlaybackKeyPairListSchema.infer

export const ListPlaybackKeyPairsResponseSchema = type({
  keyPairs: type(PlaybackKeyPairListSchema).and(type('unknown').describe('List of key pairs.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more key pairs than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
    ),
  ),
})

export type ListPlaybackKeyPairsResponse = typeof ListPlaybackKeyPairsResponseSchema.infer

export const RecordingConfigurationSummarySchema = type({
  arn: type(RecordingConfigurationArnSchema).and(
    type('unknown').describe('Recording-configuration ARN.'),
  ),
  destinationConfiguration: type(DestinationConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains information about where recorded video will be stored.',
    ),
  ),
  'name?': type(RecordingConfigurationNameSchema).and(
    type('unknown').describe('Recording-configuration name. The value does not need to be unique.'),
  ),
  state: type(RecordingConfigurationStateSchema).and(
    type('unknown').describe(
      'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
}).describe('Summary information about a RecordingConfiguration.')

export type RecordingConfigurationSummary = typeof RecordingConfigurationSummarySchema.infer

export const RecordingConfigurationListSchema = type(RecordingConfigurationSummarySchema).array()

export type RecordingConfigurationList = typeof RecordingConfigurationListSchema.infer

export const ListRecordingConfigurationsResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more recording configurations than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
    ),
  ),
  recordingConfigurations: type(RecordingConfigurationListSchema).and(
    type('unknown').describe('List of the matching recording configurations.'),
  ),
})

export type ListRecordingConfigurationsResponse =
  typeof ListRecordingConfigurationsResponseSchema.infer

export const StreamKeySummarySchema = type({
  'arn?': type(StreamKeyArnSchema).and(type('unknown').describe('Stream-key ARN.')),
  'channelArn?': type(ChannelArnSchema).and(
    type('unknown').describe('Channel ARN for the stream.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
}).describe('Summary information about a stream key.')

export type StreamKeySummary = typeof StreamKeySummarySchema.infer

export const StreamKeyListSchema = type(StreamKeySummarySchema).array()

export type StreamKeyList = typeof StreamKeyListSchema.infer

export const ListStreamKeysResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more stream keys than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
    ),
  ),
  streamKeys: type(StreamKeyListSchema).and(type('unknown').describe('List of stream keys.')),
})

export type ListStreamKeysResponse = typeof ListStreamKeysResponseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const StreamSessionSummarySchema = type({
  'endTime?': type(TimeSchema).and(
    type('unknown').describe(
      'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
    ),
  ),
  'hasErrorEvent?': type(BooleanSchema).and(
    type('unknown').describe(
      'If <code>true</code>, this stream encountered a quota breach or failure.',
    ),
  ),
  'startTime?': type(TimeSchema).and(
    type('unknown').describe(
      'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
    ),
  ),
  'streamId?': type(StreamIdSchema).and(
    type('unknown').describe(
      'Unique identifier for a live or previously live stream in the specified channel.',
    ),
  ),
}).describe('Summary information about a stream session.')

export type StreamSessionSummary = typeof StreamSessionSummarySchema.infer

export const StreamSessionListSchema = type(StreamSessionSummarySchema).array()

export type StreamSessionList = typeof StreamSessionListSchema.infer

export const ListStreamSessionsResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
    ),
  ),
  streamSessions: type(StreamSessionListSchema).and(
    type('unknown').describe('List of stream sessions.'),
  ),
})

export type ListStreamSessionsResponse = typeof ListStreamSessionsResponseSchema.infer

export const StreamSummarySchema = type({
  'channelArn?': type(ChannelArnSchema).and(
    type('unknown').describe('Channel ARN for the stream.'),
  ),
  'health?': type(StreamHealthSchema).and(type('unknown').describe('The stream’s health.')),
  'startTime?': type(StreamStartTimeSchema).and(
    type('unknown').describe(
      'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. ',
    ),
  ),
  'state?': type(StreamStateSchema).and(
    type('unknown').describe(
      'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
    ),
  ),
  'streamId?': type(StreamIdSchema).and(
    type('unknown').describe(
      'Unique identifier for a live or previously live stream in the specified channel.',
    ),
  ),
  'viewerCount?': type(StreamViewerCountSchema).and(
    type('unknown').describe(
      'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
    ),
  ),
}).describe('Summary information about a stream.')

export type StreamSummary = typeof StreamSummarySchema.infer

export const StreamListSchema = type(StreamSummarySchema).array()

export type StreamList = typeof StreamListSchema.infer

export const ListStreamsResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
    ),
  ),
  streams: type(StreamListSchema).and(type('unknown').describe('List of streams.')),
})

export type ListStreamsResponse = typeof ListStreamsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  tags: type(TagsSchema).and(
    type('unknown').describe(
      'Tags attached to the resource. Array of maps, each of the form <code>string:string (key:value)</code>.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const StopStreamResponseSchema = type({})

export type StopStreamResponse = typeof StopStreamResponseSchema.infer

export const StreamUnavailableSchema = type('unknown')

export type StreamUnavailable = typeof StreamUnavailableSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateChannelResponseSchema = type({ 'channel?': ChannelSchema })

export type UpdateChannelResponse = typeof UpdateChannelResponseSchema.infer

export const ChannelArnListSchema = type(type(ChannelArnSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type ChannelArnList = typeof ChannelArnListSchema.infer

export const BatchGetChannelRequestSchema = type({
  arns: type(ChannelArnListSchema).and(type('unknown').describe('Array of ARNs, one per channel.')),
})

export type BatchGetChannelRequest = typeof BatchGetChannelRequestSchema.infer

export const StreamKeyArnListSchema = type(type(StreamKeyArnSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type StreamKeyArnList = typeof StreamKeyArnListSchema.infer

export const BatchGetStreamKeyRequestSchema = type({
  arns: type(StreamKeyArnListSchema).and(
    type('unknown').describe('Array of ARNs, one per stream key.'),
  ),
})

export type BatchGetStreamKeyRequest = typeof BatchGetStreamKeyRequestSchema.infer

export const CreateChannelRequestSchema = type({
  'authorized?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
    ),
  ),
  'insecureIngest?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
    ),
  ),
  'latencyMode?': type(ChannelLatencyModeSchema).and(
    type('unknown').describe(
      'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
    ),
  ),
  'name?': type(ChannelNameSchema).and(type('unknown').describe('Channel name.')),
  'recordingConfigurationArn?': type(ChannelRecordingConfigurationArnSchema).and(
    type('unknown').describe(
      'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
  'type?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
    ),
  ),
})

export type CreateChannelRequest = typeof CreateChannelRequestSchema.infer

export const CreateRecordingConfigurationRequestSchema = type({
  destinationConfiguration: type(DestinationConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains a destination configuration for where recorded video will be stored.',
    ),
  ),
  'name?': type(RecordingConfigurationNameSchema).and(
    type('unknown').describe('Recording-configuration name. The value does not need to be unique.'),
  ),
  'recordingReconnectWindowSeconds?': type(RecordingReconnectWindowSecondsSchema).and(
    type('unknown').describe(
      'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
  'thumbnailConfiguration?': type(ThumbnailConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
    ),
  ),
})

export type CreateRecordingConfigurationRequest =
  typeof CreateRecordingConfigurationRequestSchema.infer

export const CreateStreamKeyRequestSchema = type({
  channelArn: type(ChannelArnSchema).and(
    type('unknown').describe('ARN of the channel for which to create the stream key.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
})

export type CreateStreamKeyRequest = typeof CreateStreamKeyRequestSchema.infer

export const DeleteChannelRequestSchema = type({
  arn: type(ChannelArnSchema).and(type('unknown').describe('ARN of the channel to be deleted.')),
})

export type DeleteChannelRequest = typeof DeleteChannelRequestSchema.infer

export const DeletePlaybackKeyPairRequestSchema = type({
  arn: type(PlaybackKeyPairArnSchema).and(
    type('unknown').describe('ARN of the key pair to be deleted.'),
  ),
})

export type DeletePlaybackKeyPairRequest = typeof DeletePlaybackKeyPairRequestSchema.infer

export const DeleteRecordingConfigurationRequestSchema = type({
  arn: type(RecordingConfigurationArnSchema).and(
    type('unknown').describe('ARN of the recording configuration to be deleted.'),
  ),
})

export type DeleteRecordingConfigurationRequest =
  typeof DeleteRecordingConfigurationRequestSchema.infer

export const DeleteStreamKeyRequestSchema = type({
  arn: type(StreamKeyArnSchema).and(
    type('unknown').describe('ARN of the stream key to be deleted.'),
  ),
})

export type DeleteStreamKeyRequest = typeof DeleteStreamKeyRequestSchema.infer

export const GetChannelRequestSchema = type({
  arn: type(ChannelArnSchema).and(
    type('unknown').describe('ARN of the channel for which the configuration is to be retrieved.'),
  ),
})

export type GetChannelRequest = typeof GetChannelRequestSchema.infer

export const GetPlaybackKeyPairRequestSchema = type({
  arn: type(PlaybackKeyPairArnSchema).and(
    type('unknown').describe('ARN of the key pair to be returned.'),
  ),
})

export type GetPlaybackKeyPairRequest = typeof GetPlaybackKeyPairRequestSchema.infer

export const GetRecordingConfigurationRequestSchema = type({
  arn: type(RecordingConfigurationArnSchema).and(
    type('unknown').describe('ARN of the recording configuration to be retrieved.'),
  ),
})

export type GetRecordingConfigurationRequest = typeof GetRecordingConfigurationRequestSchema.infer

export const GetStreamKeyRequestSchema = type({
  arn: type(StreamKeyArnSchema).and(
    type('unknown').describe('ARN for the stream key to be retrieved.'),
  ),
})

export type GetStreamKeyRequest = typeof GetStreamKeyRequestSchema.infer

export const GetStreamRequestSchema = type({
  channelArn: type(ChannelArnSchema).and(
    type('unknown').describe('Channel ARN for stream to be accessed.'),
  ),
})

export type GetStreamRequest = typeof GetStreamRequestSchema.infer

export const GetStreamSessionRequestSchema = type({
  channelArn: type(ChannelArnSchema).and(type('unknown').describe('ARN of the channel resource')),
  'streamId?': type(StreamIdSchema).and(
    type('unknown').describe(
      'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
    ),
  ),
})

export type GetStreamSessionRequest = typeof GetStreamSessionRequestSchema.infer

export const PlaybackPublicKeyMaterialSchema = type('string')

export type PlaybackPublicKeyMaterial = typeof PlaybackPublicKeyMaterialSchema.infer

export const ImportPlaybackKeyPairRequestSchema = type({
  'name?': type(PlaybackKeyPairNameSchema).and(
    type('unknown').describe('Playback-key-pair name. The value does not need to be unique.'),
  ),
  publicKeyMaterial: type(PlaybackPublicKeyMaterialSchema).and(
    type('unknown').describe('The public portion of a customer-generated key pair.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
})

export type ImportPlaybackKeyPairRequest = typeof ImportPlaybackKeyPairRequestSchema.infer

export const MaxChannelResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxChannelResults = typeof MaxChannelResultsSchema.infer

export const ListChannelsRequestSchema = type({
  'filterByName?': type(ChannelNameSchema).and(
    type('unknown').describe('Filters the channel list to match the specified name.'),
  ),
  'filterByRecordingConfigurationArn?': type(ChannelRecordingConfigurationArnSchema).and(
    type('unknown').describe(
      'Filters the channel list to match the specified recording-configuration ARN.',
    ),
  ),
  'maxResults?': type(MaxChannelResultsSchema).and(
    type('unknown').describe('Maximum number of channels to return. Default: 100.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
    ),
  ),
})

export type ListChannelsRequest = typeof ListChannelsRequestSchema.infer

export const MaxPlaybackKeyPairResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxPlaybackKeyPairResults = typeof MaxPlaybackKeyPairResultsSchema.infer

export const ListPlaybackKeyPairsRequestSchema = type({
  'maxResults?': type(MaxPlaybackKeyPairResultsSchema).and(
    type('unknown').describe(
      'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
    ),
  ),
})

export type ListPlaybackKeyPairsRequest = typeof ListPlaybackKeyPairsRequestSchema.infer

export const MaxRecordingConfigurationResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxRecordingConfigurationResults = typeof MaxRecordingConfigurationResultsSchema.infer

export const ListRecordingConfigurationsRequestSchema = type({
  'maxResults?': type(MaxRecordingConfigurationResultsSchema).and(
    type('unknown').describe(
      'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
    ),
  ),
})

export type ListRecordingConfigurationsRequest =
  typeof ListRecordingConfigurationsRequestSchema.infer

export const MaxStreamKeyResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxStreamKeyResults = typeof MaxStreamKeyResultsSchema.infer

export const ListStreamKeysRequestSchema = type({
  channelArn: type(ChannelArnSchema).and(
    type('unknown').describe('Channel ARN used to filter the list.'),
  ),
  'maxResults?': type(MaxStreamKeyResultsSchema).and(
    type('unknown').describe('Maximum number of streamKeys to return. Default: 1.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The first stream key to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
    ),
  ),
})

export type ListStreamKeysRequest = typeof ListStreamKeysRequestSchema.infer

export const MaxStreamResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxStreamResults = typeof MaxStreamResultsSchema.infer

export const ListStreamSessionsRequestSchema = type({
  channelArn: type(ChannelArnSchema).and(
    type('unknown').describe('Channel ARN used to filter the list.'),
  ),
  'maxResults?': type(MaxStreamResultsSchema).and(
    type('unknown').describe('Maximum number of streams to return. Default: 100.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
    ),
  ),
})

export type ListStreamSessionsRequest = typeof ListStreamSessionsRequestSchema.infer

export const StreamFiltersSchema = type({
  'health?': type(StreamHealthSchema).and(type('unknown').describe('The stream’s health.')),
}).describe('Object specifying the stream attribute on which to filter.')

export type StreamFilters = typeof StreamFiltersSchema.infer

export const ListStreamsRequestSchema = type({
  'filterBy?': type(StreamFiltersSchema).and(
    type('unknown').describe('Filters the stream list to match the specified criterion.'),
  ),
  'maxResults?': type(MaxStreamResultsSchema).and(
    type('unknown').describe('Maximum number of streams to return. Default: 100.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
    ),
  ),
})

export type ListStreamsRequest = typeof ListStreamsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StreamMetadataSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type StreamMetadata = typeof StreamMetadataSchema.infer

export const PutMetadataRequestSchema = type({
  channelArn: type(ChannelArnSchema).and(
    type('unknown').describe(
      'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
    ),
  ),
  metadata: type(StreamMetadataSchema).and(
    type('unknown').describe('Metadata to insert into the stream. Maximum: 1 KB per request.'),
  ),
})

export type PutMetadataRequest = typeof PutMetadataRequestSchema.infer

export const StopStreamRequestSchema = type({
  channelArn: type(ChannelArnSchema).and(
    type('unknown').describe('ARN of the channel for which the stream is to be stopped.'),
  ),
})

export type StopStreamRequest = typeof StopStreamRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsSchema).and(
    type('unknown').describe(
      'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateChannelRequestSchema = type({
  arn: type(ChannelArnSchema).and(type('unknown').describe('ARN of the channel to be updated.')),
  'authorized?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the channel is private (enabled for playback authorization).',
    ),
  ),
  'insecureIngest?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
    ),
  ),
  'latencyMode?': type(ChannelLatencyModeSchema).and(
    type('unknown').describe(
      'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
    ),
  ),
  'name?': type(ChannelNameSchema).and(type('unknown').describe('Channel name.')),
  'recordingConfigurationArn?': type(ChannelRecordingConfigurationArnSchema).and(
    type('unknown').describe(
      'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
    ),
  ),
  'type?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
    ),
  ),
})

export type UpdateChannelRequest = typeof UpdateChannelRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBatchGetChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arns: type(type(ChannelArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Array of ARNs, one per channel.'),
    })['~standard'],
  },
  response: { '~standard': BatchGetChannelResponseSchema['~standard'] },
})

export const postBatchGetStreamKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arns: type(type(StreamKeyArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Array of ARNs, one per stream key.'),
    })['~standard'],
  },
  response: { '~standard': BatchGetStreamKeyResponseSchema['~standard'] },
})

export const postCreateChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'authorized?': type('boolean').describe(
        'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
      ),
      'insecureIngest?': type('boolean').describe(
        'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      ),
      'latencyMode?': type("'NORMAL' | 'LOW'").describe(
        'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
      ),
      'name?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Channel name.'),
      'recordingConfigurationArn?': type('string')
        .and(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
      'type?': type("'BASIC' | 'STANDARD'").describe(
        '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateChannelResponseSchema['~standard'] },
})

export const postCreateRecordingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      destinationConfiguration: type({
        's3?': type(S3DestinationConfigurationSchema).and(
          type('unknown').describe(
            'An S3 destination configuration where recorded videos will be stored.',
          ),
        ),
      }).describe(
        'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
      ),
      'name?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Recording-configuration name. The value does not need to be unique.'),
      'recordingReconnectWindowSeconds?': type(
        'number.integer >= 0 & number.integer <= 300',
      ).describe(
        'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
      'thumbnailConfiguration?': type({
        'recordingMode?': type(RecordingModeSchema).and(
          type('unknown').describe('Thumbnail recording mode. Default: <code>INTERVAL</code>.'),
        ),
        'targetIntervalSeconds?': type(TargetIntervalSecondsSchema).and(
          type('unknown').describe(
            '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
          ),
        ),
      }).describe('An object representing a configuration of thumbnails for recorded video.'),
    })['~standard'],
  },
  response: { '~standard': CreateRecordingConfigurationResponseSchema['~standard'] },
})

export const postCreateStreamKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel for which to create the stream key.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateStreamKeyResponseSchema['~standard'] },
})

export const postDeleteChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel to be deleted.'),
    })['~standard'],
  },
})

export const postDeletePlaybackKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the key pair to be deleted.'),
    })['~standard'],
  },
  response: { '~standard': DeletePlaybackKeyPairResponseSchema['~standard'] },
})

export const postDeleteRecordingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the recording configuration to be deleted.'),
    })['~standard'],
  },
})

export const postDeleteStreamKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the stream key to be deleted.'),
    })['~standard'],
  },
})

export const postGetChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel for which the configuration is to be retrieved.'),
    })['~standard'],
  },
  response: { '~standard': GetChannelResponseSchema['~standard'] },
})

export const postGetPlaybackKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the key pair to be returned.'),
    })['~standard'],
  },
  response: { '~standard': GetPlaybackKeyPairResponseSchema['~standard'] },
})

export const postGetRecordingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the recording configuration to be retrieved.'),
    })['~standard'],
  },
  response: { '~standard': GetRecordingConfigurationResponseSchema['~standard'] },
})

export const postGetStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Channel ARN for stream to be accessed.'),
    })['~standard'],
  },
  response: { '~standard': GetStreamResponseSchema['~standard'] },
})

export const postGetStreamKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN for the stream key to be retrieved.'),
    })['~standard'],
  },
  response: { '~standard': GetStreamKeyResponseSchema['~standard'] },
})

export const postGetStreamSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel resource'),
      'streamId?': type('string')
        .and(/^st-[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
        .describe(
          'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetStreamSessionResponseSchema['~standard'] },
})

export const postImportPlaybackKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Playback-key-pair name. The value does not need to be unique.'),
      publicKeyMaterial: type('string').describe(
        'The public portion of a customer-generated key pair.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImportPlaybackKeyPairResponseSchema['~standard'] },
})

export const postListChannelsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filterByName?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Filters the channel list to match the specified name.'),
      'filterByRecordingConfigurationArn?': type('string')
        .and(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Filters the channel list to match the specified recording-configuration ARN.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of channels to return. Default: 100.',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListChannelsResponseSchema['~standard'] },
})

export const postListPlaybackKeyPairsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListPlaybackKeyPairsResponseSchema['~standard'] },
})

export const postListRecordingConfigurationsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListRecordingConfigurationsResponseSchema['~standard'] },
})

export const postListStreamKeysHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Channel ARN used to filter the list.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'Maximum number of streamKeys to return. Default: 1.',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first stream key to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListStreamKeysResponseSchema['~standard'] },
})

export const postListStreamSessionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Channel ARN used to filter the list.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of streams to return. Default: 100.',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListStreamSessionsResponseSchema['~standard'] },
})

export const postListStreamsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filterBy?': type({
        'health?': type(StreamHealthSchema).and(type('unknown').describe('The stream’s health.')),
      }).describe('Object specifying the stream attribute on which to filter.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of streams to return. Default: 100.',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListStreamsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postPutMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
        ),
      metadata: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Metadata to insert into the stream. Maximum: 1 KB per request.'),
    })['~standard'],
  },
})

export const postStopStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel for which the stream is to be stopped.'),
    })['~standard'],
  },
  response: { '~standard': StopStreamResponseSchema['~standard'] },
})

export const postUpdateChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel to be updated.'),
      'authorized?': type('boolean').describe(
        'Whether the channel is private (enabled for playback authorization).',
      ),
      'insecureIngest?': type('boolean').describe(
        'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      ),
      'latencyMode?': type("'NORMAL' | 'LOW'").describe(
        'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
      ),
      'name?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Channel name.'),
      'recordingConfigurationArn?': type('string')
        .and(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
        ),
      'type?': type("'BASIC' | 'STANDARD'").describe(
        '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateChannelResponseSchema['~standard'] },
})
