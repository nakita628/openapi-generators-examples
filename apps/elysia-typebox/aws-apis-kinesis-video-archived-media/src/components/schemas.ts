import { t } from 'elysia'

export const PayloadSchema = t.String()

export const GetClipOutputSchema = t.Object({
  Payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
})

export const ClipFragmentSelectorTypeSchema = t.UnionEnum(
  ['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'],
  { default: undefined },
)

export const TimestampSchema = t.Date()

export const ClipTimestampRangeSchema = t.Object(
  {
    StartTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'The range of timestamps for which to return fragments.' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const ClientLimitExceededExceptionSchema = t.Unknown()

export const NotAuthorizedExceptionSchema = t.Unknown()

export const UnsupportedStreamMediaTypeExceptionSchema = t.Unknown()

export const MissingCodecPrivateDataExceptionSchema = t.Unknown()

export const InvalidCodecPrivateDataExceptionSchema = t.Unknown()

export const InvalidMediaFrameExceptionSchema = t.Unknown()

export const NoDataRetentionExceptionSchema = t.Unknown()

export const DASHStreamingSessionURLSchema = t.String()

export const GetDASHStreamingSessionURLOutputSchema = t.Object({
  DASHStreamingSessionURL: t.Optional(t.Intersect([DASHStreamingSessionURLSchema, t.Unknown()])),
})

export const DASHFragmentSelectorTypeSchema = t.UnionEnum(
  ['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'],
  { default: undefined },
)

export const DASHTimestampRangeSchema = t.Object(
  {
    StartTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p> <p>The values in <code>DASHimestampRange</code> are inclusive. Fragments that start exactly at or after the start time are included in the session. Fragments that start before the start time and continue past it are not included in the session.</p>',
  },
)

export const HLSStreamingSessionURLSchema = t.String()

export const GetHLSStreamingSessionURLOutputSchema = t.Object({
  HLSStreamingSessionURL: t.Optional(t.Intersect([HLSStreamingSessionURLSchema, t.Unknown()])),
})

export const HLSFragmentSelectorTypeSchema = t.UnionEnum(
  ['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'],
  { default: undefined },
)

export const HLSTimestampRangeSchema = t.Object(
  {
    StartTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
  },
)

export const ImageErrorSchema = t.UnionEnum(['NO_MEDIA', 'MEDIA_ERROR'], { default: undefined })

export const ImageContentSchema = t.String({ minLength: 1, maxLength: 6291456 })

export const ImageSchema = t.Object(
  {
    TimeStamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ImageErrorSchema, t.Unknown()])),
    ImageContent: t.Optional(t.Intersect([ImageContentSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that contains the <code>Timestamp</code>, <code>Error</code>, and <code>ImageContent</code>.',
  },
)

export const ImagesSchema = t.Array(ImageSchema)

export const NextTokenSchema = t.String({
  pattern: '[a-zA-Z0-9+/]+={0,2}',
  minLength: 1,
  maxLength: 4096,
})

export const GetImagesOutputSchema = t.Object({
  Images: t.Optional(t.Intersect([ImagesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FormatConfigValueSchema = t.String({
  pattern: '^[a-zA-Z_0-9]+',
  minLength: 0,
  maxLength: 256,
})

export const GetMediaForFragmentListOutputSchema = t.Object({
  Payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
})

export const FragmentNumberStringSchema = t.String({
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const FragmentSchema = t.Object(
  {
    FragmentNumber: t.Optional(t.Intersect([FragmentNumberStringSchema, t.Unknown()])),
    FragmentSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ProducerTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ServerTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    FragmentLengthInMilliseconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Represents a segment of video or other time-delimited data.' },
)

export const FragmentListSchema = t.Array(FragmentSchema)

export const ListFragmentsOutputSchema = t.Object({
  Fragments: t.Optional(t.Intersect([FragmentListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FragmentSelectorTypeSchema = t.UnionEnum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'], {
  default: undefined,
})

export const TimestampRangeSchema = t.Object(
  {
    StartTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'The range of timestamps for which to return fragments.' },
)

export const ClipFragmentSelectorSchema = t.Object(
  {
    FragmentSelectorType: t.Intersect([ClipFragmentSelectorTypeSchema, t.Unknown()]),
    TimestampRange: t.Intersect([ClipTimestampRangeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
  },
)

export const ContainerFormatSchema = t.UnionEnum(['FRAGMENTED_MP4', 'MPEG_TS'], {
  default: undefined,
})

export const ContentTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\.\\-]+$',
  minLength: 1,
  maxLength: 128,
})

export const DASHDisplayFragmentNumberSchema = t.UnionEnum(['ALWAYS', 'NEVER'], {
  default: undefined,
})

export const DASHDisplayFragmentTimestampSchema = t.UnionEnum(['ALWAYS', 'NEVER'], {
  default: undefined,
})

export const DASHFragmentSelectorSchema = t.Object(
  {
    FragmentSelectorType: t.Optional(t.Intersect([DASHFragmentSelectorTypeSchema, t.Unknown()])),
    TimestampRange: t.Optional(t.Intersect([DASHTimestampRangeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the range of timestamps for the requested media, and the source of the timestamps. ',
  },
)

export const DASHMaxResultsSchema = t.Integer({ minimum: 1, maximum: 5000 })

export const DASHPlaybackModeSchema = t.UnionEnum(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND'], {
  default: undefined,
})

export const ExpiresSchema = t.Integer({ minimum: 300, maximum: 43200 })

export const FormatSchema = t.UnionEnum(['JPEG', 'PNG'], { default: undefined })

export const FormatConfigSchema = t.Record(t.String(), FormatConfigValueSchema, {
  minProperties: 1,
  maxProperties: 1,
})

export const FormatConfigKeySchema = t.Literal('JPEGQuality')

export const FragmentNumberListSchema = t.Array(FragmentNumberStringSchema, {
  minItems: 1,
  maxItems: 1000,
})

export const FragmentSelectorSchema = t.Object(
  {
    FragmentSelectorType: t.Intersect([FragmentSelectorTypeSchema, t.Unknown()]),
    TimestampRange: t.Intersect([TimestampRangeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Only fragments with a start timestamp greater than or equal to the given start time and less than or equal to the end time are returned. For example, if a stream contains fragments with the following start timestamps: </p> <ul> <li> <p>00:00:00</p> </li> <li> <p>00:00:02</p> </li> <li> <p>00:00:04</p> </li> <li> <p>00:00:06</p> </li> </ul> <p> A fragment selector range with a start time of 00:00:01 and end time of 00:00:04 would return the fragments with start times of 00:00:02 and 00:00:04. </p>',
  },
)

export const StreamNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const ResourceARNSchema = t.String({
  pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export const GetClipInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    ClipFragmentSelector: t.Intersect([ClipFragmentSelectorSchema, t.Unknown()]),
  },
  { title: 'GetClipInput' },
)

export const GetDASHStreamingSessionURLInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    PlaybackMode: t.Optional(t.Intersect([DASHPlaybackModeSchema, t.Unknown()])),
    DisplayFragmentTimestamp: t.Optional(
      t.Intersect([DASHDisplayFragmentTimestampSchema, t.Unknown()]),
    ),
    DisplayFragmentNumber: t.Optional(t.Intersect([DASHDisplayFragmentNumberSchema, t.Unknown()])),
    DASHFragmentSelector: t.Optional(t.Intersect([DASHFragmentSelectorSchema, t.Unknown()])),
    Expires: t.Optional(t.Intersect([ExpiresSchema, t.Unknown()])),
    MaxManifestFragmentResults: t.Optional(t.Intersect([DASHMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetDASHStreamingSessionURLInput' },
)

export const HLSPlaybackModeSchema = t.UnionEnum(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND'], {
  default: undefined,
})

export const HLSFragmentSelectorSchema = t.Object(
  {
    FragmentSelectorType: t.Optional(t.Intersect([HLSFragmentSelectorTypeSchema, t.Unknown()])),
    TimestampRange: t.Optional(t.Intersect([HLSTimestampRangeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the range of timestamps for the requested media, and the source of the timestamps.',
  },
)

export const HLSDiscontinuityModeSchema = t.UnionEnum(['ALWAYS', 'NEVER', 'ON_DISCONTINUITY'], {
  default: undefined,
})

export const HLSDisplayFragmentTimestampSchema = t.UnionEnum(['ALWAYS', 'NEVER'], {
  default: undefined,
})

export const HLSMaxResultsSchema = t.Integer({ minimum: 1, maximum: 5000 })

export const GetHLSStreamingSessionURLInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    PlaybackMode: t.Optional(t.Intersect([HLSPlaybackModeSchema, t.Unknown()])),
    HLSFragmentSelector: t.Optional(t.Intersect([HLSFragmentSelectorSchema, t.Unknown()])),
    ContainerFormat: t.Optional(t.Intersect([ContainerFormatSchema, t.Unknown()])),
    DiscontinuityMode: t.Optional(t.Intersect([HLSDiscontinuityModeSchema, t.Unknown()])),
    DisplayFragmentTimestamp: t.Optional(
      t.Intersect([HLSDisplayFragmentTimestampSchema, t.Unknown()]),
    ),
    Expires: t.Optional(t.Intersect([ExpiresSchema, t.Unknown()])),
    MaxMediaPlaylistFragmentResults: t.Optional(t.Intersect([HLSMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetHLSStreamingSessionURLInput' },
)

export const ImageSelectorTypeSchema = t.UnionEnum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'], {
  default: undefined,
})

export const SamplingIntervalSchema = t.Integer({ minimum: 3000, maximum: 20000 })

export const WidthPixelsSchema = t.Integer({ minimum: 1, maximum: 3840 })

export const HeightPixelsSchema = t.Integer({ minimum: 1, maximum: 2160 })

export const GetImagesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const GetImagesInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    ImageSelectorType: t.Intersect([ImageSelectorTypeSchema, t.Unknown()]),
    StartTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    SamplingInterval: t.Intersect([SamplingIntervalSchema, t.Unknown()]),
    Format: t.Intersect([FormatSchema, t.Unknown()]),
    FormatConfig: t.Optional(t.Intersect([FormatConfigSchema, t.Unknown()])),
    WidthPixels: t.Optional(t.Intersect([WidthPixelsSchema, t.Unknown()])),
    HeightPixels: t.Optional(t.Intersect([HeightPixelsSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([GetImagesMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetImagesInput' },
)

export const GetMediaForFragmentListInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    Fragments: t.Intersect([FragmentNumberListSchema, t.Unknown()]),
  },
  { title: 'GetMediaForFragmentListInput' },
)

export const ListFragmentsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListFragmentsInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListFragmentsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    FragmentSelector: t.Optional(t.Intersect([FragmentSelectorSchema, t.Unknown()])),
  },
  { title: 'ListFragmentsInput' },
)
