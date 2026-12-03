import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const ChannelArnSchema = Schema.String.check(
  Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'ChannelArn' })

export type ChannelArn = Schema.Schema.Type<typeof ChannelArnSchema>

export const IsAuthorizedSchema = Schema.Boolean.annotate({ identifier: 'IsAuthorized' })

export type IsAuthorized = Schema.Schema.Type<typeof IsAuthorizedSchema>

export const IngestEndpointSchema = Schema.String.annotate({ identifier: 'IngestEndpoint' })

export type IngestEndpoint = Schema.Schema.Type<typeof IngestEndpointSchema>

export const InsecureIngestSchema = Schema.Boolean.annotate({ identifier: 'InsecureIngest' })

export type InsecureIngest = Schema.Schema.Type<typeof InsecureIngestSchema>

export const ChannelLatencyModeSchema = Schema.Literals(['NORMAL', 'LOW']).annotate({
  identifier: 'ChannelLatencyMode',
})

export type ChannelLatencyMode = Schema.Schema.Type<typeof ChannelLatencyModeSchema>

export const ChannelNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'ChannelName' })

export type ChannelName = Schema.Schema.Type<typeof ChannelNameSchema>

export const PlaybackURLSchema = Schema.String.annotate({ identifier: 'PlaybackURL' })

export type PlaybackURL = Schema.Schema.Type<typeof PlaybackURLSchema>

export const ChannelRecordingConfigurationArnSchema = Schema.String.check(
  Schema.isPattern(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'ChannelRecordingConfigurationArn' })

export type ChannelRecordingConfigurationArn = Schema.Schema.Type<
  typeof ChannelRecordingConfigurationArnSchema
>

export const TagValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'TagValue' })

export type TagValue = Schema.Schema.Type<typeof TagValueSchema>

export const TagsSchema = Schema.Record(Schema.String, TagValueSchema).annotate({
  identifier: 'Tags',
})

export type Tags = Schema.Schema.Type<typeof TagsSchema>

export const ChannelTypeSchema = Schema.Literals(['BASIC', 'STANDARD']).annotate({
  identifier: 'ChannelType',
})

export type ChannelType = Schema.Schema.Type<typeof ChannelTypeSchema>

export const ChannelSchema = Schema.Struct({
  arn: Schema.optionalKey(
    (() => {
      const M0 = ChannelArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  authorized: Schema.optionalKey(
    (() => {
      const M0 = IsAuthorizedSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ingestEndpoint: Schema.optionalKey(
    (() => {
      const M0 = IngestEndpointSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Channel ingest endpoint, part of the definition of an ingest server, used when you set up streaming software.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  insecureIngest: Schema.optionalKey(
    (() => {
      const M0 = InsecureIngestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  latencyMode: Schema.optionalKey(
    (() => {
      const M0 = ChannelLatencyModeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = ChannelNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel name.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  playbackUrl: Schema.optionalKey(
    (() => {
      const M0 = PlaybackURLSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel playback URL.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingConfigurationArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelRecordingConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = ChannelTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Object specifying a channel.' })
  .annotate({ identifier: 'Channel' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ChannelsSchema = Schema.Array(ChannelSchema).annotate({ identifier: 'Channels' })

export type Channels = Schema.Schema.Type<typeof ChannelsSchema>

export const ResourceArnSchema = Schema.String.check(
  Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'ResourceArn' })

export type ResourceArn = Schema.Schema.Type<typeof ResourceArnSchema>

export const ErrorCodeSchema = Schema.String.annotate({ identifier: 'errorCode' })

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Schema.String.annotate({ identifier: 'errorMessage' })

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const BatchErrorSchema = Schema.Struct({
  arn: Schema.optionalKey(
    (() => {
      const M0 = ResourceArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  code: Schema.optionalKey(
    (() => {
      const M0 = ErrorCodeSchema
      const M1 = Schema.Unknown.annotate({ description: 'Error code.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  message: Schema.optionalKey(
    (() => {
      const M0 = ErrorMessageSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Error message, determined by the application.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Error related to a specific channel, specified by its ARN.' })
  .annotate({ identifier: 'BatchError' })

export type BatchError = Schema.Schema.Type<typeof BatchErrorSchema>

export const BatchErrorsSchema = Schema.Array(BatchErrorSchema).annotate({
  identifier: 'BatchErrors',
})

export type BatchErrors = Schema.Schema.Type<typeof BatchErrorsSchema>

export const BatchGetChannelResponseSchema = Schema.Struct({
  channels: Schema.optionalKey(
    (() => {
      const M0 = ChannelsSchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  errors: Schema.optionalKey(
    (() => {
      const M0 = BatchErrorsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Each error object is related to a specific ARN in the request.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'BatchGetChannelResponse' })

export type BatchGetChannelResponse = Schema.Schema.Type<typeof BatchGetChannelResponseSchema>

export const StreamKeyArnSchema = Schema.String.check(
  Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'StreamKeyArn' })

export type StreamKeyArn = Schema.Schema.Type<typeof StreamKeyArnSchema>

export const StreamKeyValueSchema = Schema.String.annotate({ identifier: 'StreamKeyValue' })

export type StreamKeyValue = Schema.Schema.Type<typeof StreamKeyValueSchema>

export const StreamKeySchema = Schema.Struct({
  arn: Schema.optionalKey(
    (() => {
      const M0 = StreamKeyArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Stream-key ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  channelArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel ARN for the stream.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  value: Schema.optionalKey(
    (() => {
      const M0 = StreamKeyValueSchema
      const M1 = Schema.Unknown.annotate({ description: 'Stream-key value.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Object specifying a stream key.' })
  .annotate({ identifier: 'StreamKey' })

export type StreamKey = Schema.Schema.Type<typeof StreamKeySchema>

export const StreamKeysSchema = Schema.Array(StreamKeySchema).annotate({ identifier: 'StreamKeys' })

export type StreamKeys = Schema.Schema.Type<typeof StreamKeysSchema>

export const BatchGetStreamKeyResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    (() => {
      const M0 = BatchErrorsSchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamKeys: Schema.optionalKey(
    (() => {
      const M0 = StreamKeysSchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'BatchGetStreamKeyResponse' })

export type BatchGetStreamKeyResponse = Schema.Schema.Type<typeof BatchGetStreamKeyResponseSchema>

export const CreateChannelResponseSchema = Schema.Struct({
  channel: Schema.optionalKey(
    (() => {
      const M0 = ChannelSchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamKey: Schema.optionalKey(
    (() => {
      const M0 = StreamKeySchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'CreateChannelResponse' })

export type CreateChannelResponse = Schema.Schema.Type<typeof CreateChannelResponseSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = Schema.Unknown.annotate({
  identifier: 'AccessDeniedException',
})

export type AccessDeniedException = Schema.Schema.Type<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ValidationException',
})

export type ValidationException = Schema.Schema.Type<typeof ValidationExceptionSchema>

export const PendingVerificationSchema = Schema.Unknown.annotate({
  identifier: 'PendingVerification',
})

export type PendingVerification = Schema.Schema.Type<typeof PendingVerificationSchema>

export const ServiceQuotaExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Schema.Schema.Type<
  typeof ServiceQuotaExceededExceptionSchema
>

export const RecordingConfigurationArnSchema = Schema.String.check(
  Schema.isPattern(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'RecordingConfigurationArn' })

export type RecordingConfigurationArn = Schema.Schema.Type<typeof RecordingConfigurationArnSchema>

export const S3DestinationBucketNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9-.]+$/),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
).annotate({ identifier: 'S3DestinationBucketName' })

export type S3DestinationBucketName = Schema.Schema.Type<typeof S3DestinationBucketNameSchema>

export const S3DestinationConfigurationSchema = Schema.Struct({
  bucketName: (() => {
    const M0 = S3DestinationBucketNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Location (S3 bucket name) where recorded videos will be stored.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})
  .annotate({
    description:
      'A complex type that describes an S3 location where recorded videos will be stored.',
  })
  .annotate({ identifier: 'S3DestinationConfiguration' })

export type S3DestinationConfiguration = Schema.Schema.Type<typeof S3DestinationConfigurationSchema>

export const DestinationConfigurationSchema = Schema.Struct({
  s3: Schema.optionalKey(
    (() => {
      const M0 = S3DestinationConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'An S3 destination configuration where recorded videos will be stored.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
  })
  .annotate({ identifier: 'DestinationConfiguration' })

export type DestinationConfiguration = Schema.Schema.Type<typeof DestinationConfigurationSchema>

export const RecordingConfigurationNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'RecordingConfigurationName' })

export type RecordingConfigurationName = Schema.Schema.Type<typeof RecordingConfigurationNameSchema>

export const RecordingReconnectWindowSecondsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(300),
).annotate({ identifier: 'RecordingReconnectWindowSeconds' })

export type RecordingReconnectWindowSeconds = Schema.Schema.Type<
  typeof RecordingReconnectWindowSecondsSchema
>

export const RecordingConfigurationStateSchema = Schema.Literals([
  'CREATING',
  'CREATE_FAILED',
  'ACTIVE',
]).annotate({ identifier: 'RecordingConfigurationState' })

export type RecordingConfigurationState = Schema.Schema.Type<
  typeof RecordingConfigurationStateSchema
>

export const RecordingModeSchema = Schema.Literals(['DISABLED', 'INTERVAL']).annotate({
  identifier: 'RecordingMode',
})

export type RecordingMode = Schema.Schema.Type<typeof RecordingModeSchema>

export const TargetIntervalSecondsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(60),
).annotate({ identifier: 'TargetIntervalSeconds' })

export type TargetIntervalSeconds = Schema.Schema.Type<typeof TargetIntervalSecondsSchema>

export const ThumbnailConfigurationSchema = Schema.Struct({
  recordingMode: Schema.optionalKey(
    (() => {
      const M0 = RecordingModeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Thumbnail recording mode. Default: <code>INTERVAL</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  targetIntervalSeconds: Schema.optionalKey(
    (() => {
      const M0 = TargetIntervalSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description: 'An object representing a configuration of thumbnails for recorded video.',
  })
  .annotate({ identifier: 'ThumbnailConfiguration' })

export type ThumbnailConfiguration = Schema.Schema.Type<typeof ThumbnailConfigurationSchema>

export const RecordingConfigurationSchema = Schema.Struct({
  arn: (() => {
    const M0 = RecordingConfigurationArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Recording-configuration ARN.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  destinationConfiguration: (() => {
    const M0 = DestinationConfigurationSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A complex type that contains information about where recorded video will be stored.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  name: Schema.optionalKey(
    (() => {
      const M0 = RecordingConfigurationNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Recording-configuration name. The value does not need to be unique.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingReconnectWindowSeconds: Schema.optionalKey(
    (() => {
      const M0 = RecordingReconnectWindowSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  state: (() => {
    const M0 = RecordingConfigurationStateSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  thumbnailConfiguration: Schema.optionalKey(
    (() => {
      const M0 = ThumbnailConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'An object representing a configuration to record a channel stream.' })
  .annotate({ identifier: 'RecordingConfiguration' })

export type RecordingConfiguration = Schema.Schema.Type<typeof RecordingConfigurationSchema>

export const CreateRecordingConfigurationResponseSchema = Schema.Struct({
  recordingConfiguration: Schema.optionalKey(
    (() => {
      const M0 = RecordingConfigurationSchema
      const M1 = Schema.Unknown.annotate({ description: '<zonbook></zonbook><xhtml></xhtml>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'CreateRecordingConfigurationResponse' })

export type CreateRecordingConfigurationResponse = Schema.Schema.Type<
  typeof CreateRecordingConfigurationResponseSchema
>

export const InternalServerExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InternalServerException',
})

export type InternalServerException = Schema.Schema.Type<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = Schema.Unknown.annotate({ identifier: 'ConflictException' })

export type ConflictException = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const CreateStreamKeyResponseSchema = Schema.Struct({
  streamKey: Schema.optionalKey(
    (() => {
      const M0 = StreamKeySchema
      const M1 = Schema.Unknown.annotate({
        description: 'Stream key used to authenticate an RTMPS stream for ingestion.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'CreateStreamKeyResponse' })

export type CreateStreamKeyResponse = Schema.Schema.Type<typeof CreateStreamKeyResponseSchema>

export const DeletePlaybackKeyPairResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeletePlaybackKeyPairResponse',
})

export type DeletePlaybackKeyPairResponse = Schema.Schema.Type<
  typeof DeletePlaybackKeyPairResponseSchema
>

export const GetChannelResponseSchema = Schema.Struct({
  channel: Schema.optionalKey(
    (() => {
      const M0 = ChannelSchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetChannelResponse' })

export type GetChannelResponse = Schema.Schema.Type<typeof GetChannelResponseSchema>

export const PlaybackKeyPairArnSchema = Schema.String.check(
  Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'PlaybackKeyPairArn' })

export type PlaybackKeyPairArn = Schema.Schema.Type<typeof PlaybackKeyPairArnSchema>

export const PlaybackKeyPairFingerprintSchema = Schema.String.annotate({
  identifier: 'PlaybackKeyPairFingerprint',
})

export type PlaybackKeyPairFingerprint = Schema.Schema.Type<typeof PlaybackKeyPairFingerprintSchema>

export const PlaybackKeyPairNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'PlaybackKeyPairName' })

export type PlaybackKeyPairName = Schema.Schema.Type<typeof PlaybackKeyPairNameSchema>

export const PlaybackKeyPairSchema = Schema.Struct({
  arn: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Key-pair ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  fingerprint: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairFingerprintSchema
      const M1 = Schema.Unknown.annotate({ description: 'Key-pair identifier.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Playback-key-pair name. The value does not need to be unique.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A key pair used to sign and validate a playback authorization token.' })
  .annotate({ identifier: 'PlaybackKeyPair' })

export type PlaybackKeyPair = Schema.Schema.Type<typeof PlaybackKeyPairSchema>

export const GetPlaybackKeyPairResponseSchema = Schema.Struct({
  keyPair: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairSchema
      const M1 = Schema.Unknown.annotate({ description: '<zonbook></zonbook><xhtml></xhtml>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetPlaybackKeyPairResponse' })

export type GetPlaybackKeyPairResponse = Schema.Schema.Type<typeof GetPlaybackKeyPairResponseSchema>

export const GetRecordingConfigurationResponseSchema = Schema.Struct({
  recordingConfiguration: Schema.optionalKey(
    (() => {
      const M0 = RecordingConfigurationSchema
      const M1 = Schema.Unknown.annotate({ description: '<zonbook></zonbook><xhtml></xhtml>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetRecordingConfigurationResponse' })

export type GetRecordingConfigurationResponse = Schema.Schema.Type<
  typeof GetRecordingConfigurationResponseSchema
>

export const StreamHealthSchema = Schema.Literals(['HEALTHY', 'STARVING', 'UNKNOWN']).annotate({
  identifier: 'StreamHealth',
})

export type StreamHealth = Schema.Schema.Type<typeof StreamHealthSchema>

export const StreamStartTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'StreamStartTime' })

export type StreamStartTime = Schema.Schema.Type<typeof StreamStartTimeSchema>

export const StreamStateSchema = Schema.Literals(['LIVE', 'OFFLINE']).annotate({
  identifier: 'StreamState',
})

export type StreamState = Schema.Schema.Type<typeof StreamStateSchema>

export const StreamIdSchema = Schema.String.check(
  Schema.isPattern(/^st-[a-zA-Z0-9]+$/),
  Schema.makeFilter((input) => [...input].length === 26, { expected: 'a string of 26 characters' }),
).annotate({ identifier: 'StreamId' })

export type StreamId = Schema.Schema.Type<typeof StreamIdSchema>

export const StreamViewerCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'StreamViewerCount',
})

export type StreamViewerCount = Schema.Schema.Type<typeof StreamViewerCountSchema>

export const StreamSchema = Schema.Struct({
  channelArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel ARN for the stream.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  health: Schema.optionalKey(
    (() => {
      const M0 = StreamHealthSchema
      const M1 = Schema.Unknown.annotate({ description: 'The stream’s health.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  playbackUrl: Schema.optionalKey(
    (() => {
      const M0 = PlaybackURLSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'URL of the master playlist, required by the video player to play the HLS stream.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  startTime: Schema.optionalKey(
    (() => {
      const M0 = StreamStartTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  state: Schema.optionalKey(
    (() => {
      const M0 = StreamStateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamId: Schema.optionalKey(
    (() => {
      const M0 = StreamIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Unique identifier for a live or previously live stream in the specified channel.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  viewerCount: Schema.optionalKey(
    (() => {
      const M0 = StreamViewerCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description: 'Specifies a live video stream that has been ingested and distributed.',
  })
  .annotate({ identifier: 'Stream' })

export type Stream = Schema.Schema.Type<typeof StreamSchema>

export const GetStreamResponseSchema = Schema.Struct({
  stream: Schema.optionalKey(
    (() => {
      const M0 = StreamSchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetStreamResponse' })

export type GetStreamResponse = Schema.Schema.Type<typeof GetStreamResponseSchema>

export const ChannelNotBroadcastingSchema = Schema.Unknown.annotate({
  identifier: 'ChannelNotBroadcasting',
})

export type ChannelNotBroadcasting = Schema.Schema.Type<typeof ChannelNotBroadcastingSchema>

export const GetStreamKeyResponseSchema = Schema.Struct({
  streamKey: Schema.optionalKey(
    (() => {
      const M0 = StreamKeySchema
      const M1 = Schema.Unknown.annotate({ description: '<zonbook></zonbook><xhtml></xhtml>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetStreamKeyResponse' })

export type GetStreamKeyResponse = Schema.Schema.Type<typeof GetStreamKeyResponseSchema>

export const TimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'Time' })

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const IntegerSchema = Schema.Number.check(Schema.isInt()).annotate({ identifier: 'Integer' })

export type Integer = Schema.Schema.Type<typeof IntegerSchema>

export const StringSchema = Schema.String.annotate({ identifier: 'String' })

export type String = Schema.Schema.Type<typeof StringSchema>

export const AudioConfigurationSchema = Schema.Struct({
  channels: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'Number of audio channels.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  codec: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({ description: 'Codec used for the audio encoding.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  sampleRate: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Number of audio samples recorded per second.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  targetBitrate: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The expected ingest bitrate (bits per second). This is configured in the encoder.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Object specifying a stream’s audio configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  })
  .annotate({ identifier: 'AudioConfiguration' })

export type AudioConfiguration = Schema.Schema.Type<typeof AudioConfigurationSchema>

export const VideoConfigurationSchema = Schema.Struct({
  avcLevel: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates the degree of required decoder performance for a profile. Normally this is set automatically by the encoder. For details, see the H.264 specification.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  avcProfile: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates to the decoder the requirements for decoding the stream. For definitions of the valid values, see the H.264 specification.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  codec: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({ description: 'Codec used for the video encoding.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  encoder: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Software or hardware used to encode the video.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  targetBitrate: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The expected ingest bitrate (bits per second). This is configured in the encoder.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  targetFramerate: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The expected ingest framerate. This is configured in the encoder.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  videoHeight: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'Video-resolution height in pixels.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  videoWidth: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'Video-resolution width in pixels.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Object specifying a stream’s video configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  })
  .annotate({ identifier: 'VideoConfiguration' })

export type VideoConfiguration = Schema.Schema.Type<typeof VideoConfigurationSchema>

export const IngestConfigurationSchema = Schema.Struct({
  audio: Schema.optionalKey(
    (() => {
      const M0 = AudioConfigurationSchema
      const M1 = Schema.Unknown.annotate({ description: 'Encoder settings for audio.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  video: Schema.optionalKey(
    (() => {
      const M0 = VideoConfigurationSchema
      const M1 = Schema.Unknown.annotate({ description: 'Encoder settings for video.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Object specifying the ingest configuration set up by the broadcaster, usually in an encoder.',
  })
  .annotate({ identifier: 'IngestConfiguration' })

export type IngestConfiguration = Schema.Schema.Type<typeof IngestConfigurationSchema>

export const StreamEventSchema = Schema.Struct({
  eventTime: Schema.optionalKey(
    (() => {
      const M0 = TimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Time when the event occurred. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Name that identifies the stream event within a <code>type</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({ description: 'Logical group for certain events.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Object specifying a stream’s events. For a list of events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
  })
  .annotate({ identifier: 'StreamEvent' })

export type StreamEvent = Schema.Schema.Type<typeof StreamEventSchema>

export const StreamEventsSchema = Schema.Array(StreamEventSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(500))
  .annotate({ identifier: 'StreamEvents' })

export type StreamEvents = Schema.Schema.Type<typeof StreamEventsSchema>

export const StreamSessionSchema = Schema.Struct({
  channel: Schema.optionalKey(
    (() => {
      const M0 = ChannelSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The properties of the channel at the time of going live.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  endTime: Schema.optionalKey(
    (() => {
      const M0 = TimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ingestConfiguration: Schema.optionalKey(
    (() => {
      const M0 = IngestConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The properties of the incoming RTMP stream for the stream.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingConfiguration: Schema.optionalKey(
    (() => {
      const M0 = RecordingConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The properties of recording the live stream.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  startTime: Schema.optionalKey(
    (() => {
      const M0 = TimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamId: Schema.optionalKey(
    (() => {
      const M0 = StreamIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Unique identifier for a live or previously live stream in the specified channel.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  truncatedEvents: Schema.optionalKey(
    (() => {
      const M0 = StreamEventsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of Amazon IVS events that the stream encountered. The list is sorted by most recent events and contains up to 500 events. For Amazon IVS events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Object that captures the Amazon IVS configuration that the customer provisioned, the ingest configurations that the broadcaster used, and the most recent Amazon IVS stream events it encountered.',
  })
  .annotate({ identifier: 'StreamSession' })

export type StreamSession = Schema.Schema.Type<typeof StreamSessionSchema>

export const GetStreamSessionResponseSchema = Schema.Struct({
  streamSession: Schema.optionalKey(
    (() => {
      const M0 = StreamSessionSchema
      const M1 = Schema.Unknown.annotate({ description: 'List of stream details.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetStreamSessionResponse' })

export type GetStreamSessionResponse = Schema.Schema.Type<typeof GetStreamSessionResponseSchema>

export const ImportPlaybackKeyPairResponseSchema = Schema.Struct({
  keyPair: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairSchema
      const M1 = Schema.Unknown.annotate({ description: '<p/>' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ImportPlaybackKeyPairResponse' })

export type ImportPlaybackKeyPairResponse = Schema.Schema.Type<
  typeof ImportPlaybackKeyPairResponseSchema
>

export const ChannelSummarySchema = Schema.Struct({
  arn: Schema.optionalKey(
    (() => {
      const M0 = ChannelArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  authorized: Schema.optionalKey(
    (() => {
      const M0 = IsAuthorizedSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  insecureIngest: Schema.optionalKey(
    (() => {
      const M0 = InsecureIngestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  latencyMode: Schema.optionalKey(
    (() => {
      const M0 = ChannelLatencyModeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = ChannelNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel name.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingConfigurationArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelRecordingConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Summary information about a channel.' })
  .annotate({ identifier: 'ChannelSummary' })

export type ChannelSummary = Schema.Schema.Type<typeof ChannelSummarySchema>

export const ChannelListSchema = Schema.Array(ChannelSummarySchema).annotate({
  identifier: 'ChannelList',
})

export type ChannelList = Schema.Schema.Type<typeof ChannelListSchema>

export const PaginationTokenSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9+\/=_-]*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'PaginationToken' })

export type PaginationToken = Schema.Schema.Type<typeof PaginationTokenSchema>

export const ListChannelsResponseSchema = Schema.Struct({
  channels: (() => {
    const M0 = ChannelListSchema
    const M1 = Schema.Unknown.annotate({ description: 'List of the matching channels.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are more channels than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListChannelsResponse' })

export type ListChannelsResponse = Schema.Schema.Type<typeof ListChannelsResponseSchema>

export const PlaybackKeyPairSummarySchema = Schema.Struct({
  arn: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Key-pair ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Playback-key-pair name. The value does not need to be unique.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Summary information about a playback key pair.' })
  .annotate({ identifier: 'PlaybackKeyPairSummary' })

export type PlaybackKeyPairSummary = Schema.Schema.Type<typeof PlaybackKeyPairSummarySchema>

export const PlaybackKeyPairListSchema = Schema.Array(PlaybackKeyPairSummarySchema).annotate({
  identifier: 'PlaybackKeyPairList',
})

export type PlaybackKeyPairList = Schema.Schema.Type<typeof PlaybackKeyPairListSchema>

export const ListPlaybackKeyPairsResponseSchema = Schema.Struct({
  keyPairs: (() => {
    const M0 = PlaybackKeyPairListSchema
    const M1 = Schema.Unknown.annotate({ description: 'List of key pairs.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are more key pairs than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListPlaybackKeyPairsResponse' })

export type ListPlaybackKeyPairsResponse = Schema.Schema.Type<
  typeof ListPlaybackKeyPairsResponseSchema
>

export const RecordingConfigurationSummarySchema = Schema.Struct({
  arn: (() => {
    const M0 = RecordingConfigurationArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Recording-configuration ARN.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  destinationConfiguration: (() => {
    const M0 = DestinationConfigurationSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A complex type that contains information about where recorded video will be stored.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  name: Schema.optionalKey(
    (() => {
      const M0 = RecordingConfigurationNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Recording-configuration name. The value does not need to be unique.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  state: (() => {
    const M0 = RecordingConfigurationStateSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Summary information about a RecordingConfiguration.' })
  .annotate({ identifier: 'RecordingConfigurationSummary' })

export type RecordingConfigurationSummary = Schema.Schema.Type<
  typeof RecordingConfigurationSummarySchema
>

export const RecordingConfigurationListSchema = Schema.Array(
  RecordingConfigurationSummarySchema,
).annotate({ identifier: 'RecordingConfigurationList' })

export type RecordingConfigurationList = Schema.Schema.Type<typeof RecordingConfigurationListSchema>

export const ListRecordingConfigurationsResponseSchema = Schema.Struct({
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are more recording configurations than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingConfigurations: (() => {
    const M0 = RecordingConfigurationListSchema
    const M1 = Schema.Unknown.annotate({
      description: 'List of the matching recording configurations.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'ListRecordingConfigurationsResponse' })

export type ListRecordingConfigurationsResponse = Schema.Schema.Type<
  typeof ListRecordingConfigurationsResponseSchema
>

export const StreamKeySummarySchema = Schema.Struct({
  arn: Schema.optionalKey(
    (() => {
      const M0 = StreamKeyArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Stream-key ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  channelArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel ARN for the stream.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Summary information about a stream key.' })
  .annotate({ identifier: 'StreamKeySummary' })

export type StreamKeySummary = Schema.Schema.Type<typeof StreamKeySummarySchema>

export const StreamKeyListSchema = Schema.Array(StreamKeySummarySchema).annotate({
  identifier: 'StreamKeyList',
})

export type StreamKeyList = Schema.Schema.Type<typeof StreamKeyListSchema>

export const ListStreamKeysResponseSchema = Schema.Struct({
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are more stream keys than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamKeys: (() => {
    const M0 = StreamKeyListSchema
    const M1 = Schema.Unknown.annotate({ description: 'List of stream keys.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'ListStreamKeysResponse' })

export type ListStreamKeysResponse = Schema.Schema.Type<typeof ListStreamKeysResponseSchema>

export const BooleanSchema = Schema.Boolean.annotate({ identifier: 'Boolean' })

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const StreamSessionSummarySchema = Schema.Struct({
  endTime: Schema.optionalKey(
    (() => {
      const M0 = TimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  hasErrorEvent: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'If <code>true</code>, this stream encountered a quota breach or failure.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  startTime: Schema.optionalKey(
    (() => {
      const M0 = TimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamId: Schema.optionalKey(
    (() => {
      const M0 = StreamIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Unique identifier for a live or previously live stream in the specified channel.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Summary information about a stream session.' })
  .annotate({ identifier: 'StreamSessionSummary' })

export type StreamSessionSummary = Schema.Schema.Type<typeof StreamSessionSummarySchema>

export const StreamSessionListSchema = Schema.Array(StreamSessionSummarySchema).annotate({
  identifier: 'StreamSessionList',
})

export type StreamSessionList = Schema.Schema.Type<typeof StreamSessionListSchema>

export const ListStreamSessionsResponseSchema = Schema.Struct({
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamSessions: (() => {
    const M0 = StreamSessionListSchema
    const M1 = Schema.Unknown.annotate({ description: 'List of stream sessions.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'ListStreamSessionsResponse' })

export type ListStreamSessionsResponse = Schema.Schema.Type<typeof ListStreamSessionsResponseSchema>

export const StreamSummarySchema = Schema.Struct({
  channelArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel ARN for the stream.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  health: Schema.optionalKey(
    (() => {
      const M0 = StreamHealthSchema
      const M1 = Schema.Unknown.annotate({ description: 'The stream’s health.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  startTime: Schema.optionalKey(
    (() => {
      const M0 = StreamStartTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  state: Schema.optionalKey(
    (() => {
      const M0 = StreamStateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streamId: Schema.optionalKey(
    (() => {
      const M0 = StreamIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Unique identifier for a live or previously live stream in the specified channel.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  viewerCount: Schema.optionalKey(
    (() => {
      const M0 = StreamViewerCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Summary information about a stream.' })
  .annotate({ identifier: 'StreamSummary' })

export type StreamSummary = Schema.Schema.Type<typeof StreamSummarySchema>

export const StreamListSchema = Schema.Array(StreamSummarySchema).annotate({
  identifier: 'StreamList',
})

export type StreamList = Schema.Schema.Type<typeof StreamListSchema>

export const ListStreamsResponseSchema = Schema.Struct({
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  streams: (() => {
    const M0 = StreamListSchema
    const M1 = Schema.Unknown.annotate({ description: 'List of streams.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'ListStreamsResponse' })

export type ListStreamsResponse = Schema.Schema.Type<typeof ListStreamsResponseSchema>

export const ListTagsForResourceResponseSchema = Schema.Struct({
  tags: (() => {
    const M0 = TagsSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Tags attached to the resource. Array of maps, each of the form <code>string:string (key:value)</code>.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = Schema.Schema.Type<
  typeof ListTagsForResourceResponseSchema
>

export const ThrottlingExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ThrottlingException',
})

export type ThrottlingException = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const StopStreamResponseSchema = Schema.Struct({}).annotate({
  identifier: 'StopStreamResponse',
})

export type StopStreamResponse = Schema.Schema.Type<typeof StopStreamResponseSchema>

export const StreamUnavailableSchema = Schema.Unknown.annotate({ identifier: 'StreamUnavailable' })

export type StreamUnavailable = Schema.Schema.Type<typeof StreamUnavailableSchema>

export const TagResourceResponseSchema = Schema.Struct({}).annotate({
  identifier: 'TagResourceResponse',
})

export type TagResourceResponse = Schema.Schema.Type<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UntagResourceResponse',
})

export type UntagResourceResponse = Schema.Schema.Type<typeof UntagResourceResponseSchema>

export const TagKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'TagKey' })

export type TagKey = Schema.Schema.Type<typeof TagKeySchema>

export const UpdateChannelResponseSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelSchema),
}).annotate({ identifier: 'UpdateChannelResponse' })

export type UpdateChannelResponse = Schema.Schema.Type<typeof UpdateChannelResponseSchema>

export const ChannelArnListSchema = Schema.Array(ChannelArnSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({ identifier: 'ChannelArnList' })

export type ChannelArnList = Schema.Schema.Type<typeof ChannelArnListSchema>

export const BatchGetChannelRequestSchema = Schema.Struct({
  arns: (() => {
    const M0 = ChannelArnListSchema
    const M1 = Schema.Unknown.annotate({ description: 'Array of ARNs, one per channel.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'BatchGetChannelRequest' })

export type BatchGetChannelRequest = Schema.Schema.Type<typeof BatchGetChannelRequestSchema>

export const StreamKeyArnListSchema = Schema.Array(StreamKeyArnSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({ identifier: 'StreamKeyArnList' })

export type StreamKeyArnList = Schema.Schema.Type<typeof StreamKeyArnListSchema>

export const BatchGetStreamKeyRequestSchema = Schema.Struct({
  arns: (() => {
    const M0 = StreamKeyArnListSchema
    const M1 = Schema.Unknown.annotate({ description: 'Array of ARNs, one per stream key.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'BatchGetStreamKeyRequest' })

export type BatchGetStreamKeyRequest = Schema.Schema.Type<typeof BatchGetStreamKeyRequestSchema>

export const CreateChannelRequestSchema = Schema.Struct({
  authorized: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  insecureIngest: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  latencyMode: Schema.optionalKey(
    (() => {
      const M0 = ChannelLatencyModeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = ChannelNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel name.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingConfigurationArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelRecordingConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = ChannelTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'CreateChannelRequest' })

export type CreateChannelRequest = Schema.Schema.Type<typeof CreateChannelRequestSchema>

export const CreateRecordingConfigurationRequestSchema = Schema.Struct({
  destinationConfiguration: (() => {
    const M0 = DestinationConfigurationSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A complex type that contains a destination configuration for where recorded video will be stored.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  name: Schema.optionalKey(
    (() => {
      const M0 = RecordingConfigurationNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Recording-configuration name. The value does not need to be unique.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingReconnectWindowSeconds: Schema.optionalKey(
    (() => {
      const M0 = RecordingReconnectWindowSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  thumbnailConfiguration: Schema.optionalKey(
    (() => {
      const M0 = ThumbnailConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'CreateRecordingConfigurationRequest' })

export type CreateRecordingConfigurationRequest = Schema.Schema.Type<
  typeof CreateRecordingConfigurationRequestSchema
>

export const CreateStreamKeyRequestSchema = Schema.Struct({
  channelArn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'ARN of the channel for which to create the stream key.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'CreateStreamKeyRequest' })

export type CreateStreamKeyRequest = Schema.Schema.Type<typeof CreateStreamKeyRequestSchema>

export const DeleteChannelRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'ARN of the channel to be deleted.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'DeleteChannelRequest' })

export type DeleteChannelRequest = Schema.Schema.Type<typeof DeleteChannelRequestSchema>

export const DeletePlaybackKeyPairRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = PlaybackKeyPairArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'ARN of the key pair to be deleted.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'DeletePlaybackKeyPairRequest' })

export type DeletePlaybackKeyPairRequest = Schema.Schema.Type<
  typeof DeletePlaybackKeyPairRequestSchema
>

export const DeleteRecordingConfigurationRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = RecordingConfigurationArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'ARN of the recording configuration to be deleted.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'DeleteRecordingConfigurationRequest' })

export type DeleteRecordingConfigurationRequest = Schema.Schema.Type<
  typeof DeleteRecordingConfigurationRequestSchema
>

export const DeleteStreamKeyRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = StreamKeyArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'ARN of the stream key to be deleted.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'DeleteStreamKeyRequest' })

export type DeleteStreamKeyRequest = Schema.Schema.Type<typeof DeleteStreamKeyRequestSchema>

export const GetChannelRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'ARN of the channel for which the configuration is to be retrieved.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'GetChannelRequest' })

export type GetChannelRequest = Schema.Schema.Type<typeof GetChannelRequestSchema>

export const GetPlaybackKeyPairRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = PlaybackKeyPairArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'ARN of the key pair to be returned.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'GetPlaybackKeyPairRequest' })

export type GetPlaybackKeyPairRequest = Schema.Schema.Type<typeof GetPlaybackKeyPairRequestSchema>

export const GetRecordingConfigurationRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = RecordingConfigurationArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'ARN of the recording configuration to be retrieved.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'GetRecordingConfigurationRequest' })

export type GetRecordingConfigurationRequest = Schema.Schema.Type<
  typeof GetRecordingConfigurationRequestSchema
>

export const GetStreamKeyRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = StreamKeyArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'ARN for the stream key to be retrieved.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'GetStreamKeyRequest' })

export type GetStreamKeyRequest = Schema.Schema.Type<typeof GetStreamKeyRequestSchema>

export const GetStreamRequestSchema = Schema.Struct({
  channelArn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Channel ARN for stream to be accessed.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'GetStreamRequest' })

export type GetStreamRequest = Schema.Schema.Type<typeof GetStreamRequestSchema>

export const GetStreamSessionRequestSchema = Schema.Struct({
  channelArn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'ARN of the channel resource' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  streamId: Schema.optionalKey(
    (() => {
      const M0 = StreamIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetStreamSessionRequest' })

export type GetStreamSessionRequest = Schema.Schema.Type<typeof GetStreamSessionRequestSchema>

export const PlaybackPublicKeyMaterialSchema = Schema.String.annotate({
  identifier: 'PlaybackPublicKeyMaterial',
})

export type PlaybackPublicKeyMaterial = Schema.Schema.Type<typeof PlaybackPublicKeyMaterialSchema>

export const ImportPlaybackKeyPairRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = PlaybackKeyPairNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Playback-key-pair name. The value does not need to be unique.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  publicKeyMaterial: (() => {
    const M0 = PlaybackPublicKeyMaterialSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The public portion of a customer-generated key pair.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  tags: Schema.optionalKey(
    (() => {
      const M0 = TagsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ImportPlaybackKeyPairRequest' })

export type ImportPlaybackKeyPairRequest = Schema.Schema.Type<
  typeof ImportPlaybackKeyPairRequestSchema
>

export const MaxChannelResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'MaxChannelResults' })

export type MaxChannelResults = Schema.Schema.Type<typeof MaxChannelResultsSchema>

export const ListChannelsRequestSchema = Schema.Struct({
  filterByName: Schema.optionalKey(
    (() => {
      const M0 = ChannelNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Filters the channel list to match the specified name.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  filterByRecordingConfigurationArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelRecordingConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Filters the channel list to match the specified recording-configuration ARN.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  maxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxChannelResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Maximum number of channels to return. Default: 100.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListChannelsRequest' })

export type ListChannelsRequest = Schema.Schema.Type<typeof ListChannelsRequestSchema>

export const MaxPlaybackKeyPairResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'MaxPlaybackKeyPairResults' })

export type MaxPlaybackKeyPairResults = Schema.Schema.Type<typeof MaxPlaybackKeyPairResultsSchema>

export const ListPlaybackKeyPairsRequestSchema = Schema.Struct({
  maxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxPlaybackKeyPairResultsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListPlaybackKeyPairsRequest' })

export type ListPlaybackKeyPairsRequest = Schema.Schema.Type<
  typeof ListPlaybackKeyPairsRequestSchema
>

export const MaxRecordingConfigurationResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'MaxRecordingConfigurationResults' })

export type MaxRecordingConfigurationResults = Schema.Schema.Type<
  typeof MaxRecordingConfigurationResultsSchema
>

export const ListRecordingConfigurationsRequestSchema = Schema.Struct({
  maxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxRecordingConfigurationResultsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListRecordingConfigurationsRequest' })

export type ListRecordingConfigurationsRequest = Schema.Schema.Type<
  typeof ListRecordingConfigurationsRequestSchema
>

export const MaxStreamKeyResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ identifier: 'MaxStreamKeyResults' })

export type MaxStreamKeyResults = Schema.Schema.Type<typeof MaxStreamKeyResultsSchema>

export const ListStreamKeysRequestSchema = Schema.Struct({
  channelArn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Channel ARN used to filter the list.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  maxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxStreamKeyResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Maximum number of streamKeys to return. Default: 1.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The first stream key to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListStreamKeysRequest' })

export type ListStreamKeysRequest = Schema.Schema.Type<typeof ListStreamKeysRequestSchema>

export const MaxStreamResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'MaxStreamResults' })

export type MaxStreamResults = Schema.Schema.Type<typeof MaxStreamResultsSchema>

export const ListStreamSessionsRequestSchema = Schema.Struct({
  channelArn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Channel ARN used to filter the list.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  maxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxStreamResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Maximum number of streams to return. Default: 100.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListStreamSessionsRequest' })

export type ListStreamSessionsRequest = Schema.Schema.Type<typeof ListStreamSessionsRequestSchema>

export const StreamFiltersSchema = Schema.Struct({
  health: Schema.optionalKey(
    (() => {
      const M0 = StreamHealthSchema
      const M1 = Schema.Unknown.annotate({ description: 'The stream’s health.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Object specifying the stream attribute on which to filter.' })
  .annotate({ identifier: 'StreamFilters' })

export type StreamFilters = Schema.Schema.Type<typeof StreamFiltersSchema>

export const ListStreamsRequestSchema = Schema.Struct({
  filterBy: Schema.optionalKey(
    (() => {
      const M0 = StreamFiltersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Filters the stream list to match the specified criterion.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  maxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxStreamResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Maximum number of streams to return. Default: 100.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListStreamsRequest' })

export type ListStreamsRequest = Schema.Schema.Type<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = Schema.Schema.Type<typeof ListTagsForResourceRequestSchema>

export const StreamMetadataSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ identifier: 'StreamMetadata' })

export type StreamMetadata = Schema.Schema.Type<typeof StreamMetadataSchema>

export const PutMetadataRequestSchema = Schema.Struct({
  channelArn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  metadata: (() => {
    const M0 = StreamMetadataSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Metadata to insert into the stream. Maximum: 1 KB per request.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'PutMetadataRequest' })

export type PutMetadataRequest = Schema.Schema.Type<typeof PutMetadataRequestSchema>

export const StopStreamRequestSchema = Schema.Struct({
  channelArn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'ARN of the channel for which the stream is to be stopped.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'StopStreamRequest' })

export type StopStreamRequest = Schema.Schema.Type<typeof StopStreamRequestSchema>

export const TagKeyListSchema = Schema.Array(TagKeySchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(50))
  .annotate({ identifier: 'TagKeyList' })

export type TagKeyList = Schema.Schema.Type<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Schema.Struct({
  tags: (() => {
    const M0 = TagsSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'TagResourceRequest' })

export type TagResourceRequest = Schema.Schema.Type<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'UntagResourceRequest',
})

export type UntagResourceRequest = Schema.Schema.Type<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = Schema.Struct({
  arn: (() => {
    const M0 = ChannelArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'ARN of the channel to be updated.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  authorized: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Whether the channel is private (enabled for playback authorization).',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  insecureIngest: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  latencyMode: Schema.optionalKey(
    (() => {
      const M0 = ChannelLatencyModeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = ChannelNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Channel name.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recordingConfigurationArn: Schema.optionalKey(
    (() => {
      const M0 = ChannelRecordingConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = ChannelTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'UpdateChannelRequest' })

export type UpdateChannelRequest = Schema.Schema.Type<typeof UpdateChannelRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
