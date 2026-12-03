import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PayloadSchema = z.string()

export type Payload = z.infer<typeof PayloadSchema>

export const GetClipOutputSchema = z.object({
  Payload: z
    .intersection(
      PayloadSchema,
      z
        .any()
        .meta({
          description:
            'Traditional MP4 file that contains the media clip from the specified video stream. The output will contain the first 100 MB or the first 200 fragments from the specified start timestamp. For more information, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/limits.html">Kinesis Video Streams Limits</a>. ',
        }),
    )
    .exactOptional(),
})

export type GetClipOutput = z.infer<typeof GetClipOutputSchema>

export const ClipFragmentSelectorTypeSchema = z.enum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'])

export type ClipFragmentSelectorType = z.infer<typeof ClipFragmentSelectorTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ClipTimestampRangeSchema = z
  .object({
    StartTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "<p>The starting timestamp in the range of timestamps for which to return fragments. </p> <p>Only fragments that start exactly at or after <code>StartTimestamp</code> are included in the session. Fragments that start before <code>StartTimestamp</code> and continue past it aren't included in the session. If <code>FragmentSelectorType</code> is <code>SERVER_TIMESTAMP</code>, the <code>StartTimestamp</code> must be later than the stream head. </p>",
        }),
    ),
    EndTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The end of the timestamp range for the requested media.</p> <p>This value must be within 24 hours of the specified <code>StartTimestamp</code>, and it must be later than the <code>StartTimestamp</code> value. If <code>FragmentSelectorType</code> for the request is <code>SERVER_TIMESTAMP</code>, this value must be in the past. </p> <p>This value is inclusive. The <code>EndTimestamp</code> is compared to the (starting) timestamp of the fragment. Fragments that start before the <code>EndTimestamp</code> value and continue past it are included in the session. </p>',
        }),
    ),
  })
  .meta({ description: 'The range of timestamps for which to return fragments.' })

export type ClipTimestampRange = z.infer<typeof ClipTimestampRangeSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const ClientLimitExceededExceptionSchema = z.any()

export type ClientLimitExceededException = z.infer<typeof ClientLimitExceededExceptionSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const UnsupportedStreamMediaTypeExceptionSchema = z.any()

export type UnsupportedStreamMediaTypeException = z.infer<
  typeof UnsupportedStreamMediaTypeExceptionSchema
>

export const MissingCodecPrivateDataExceptionSchema = z.any()

export type MissingCodecPrivateDataException = z.infer<
  typeof MissingCodecPrivateDataExceptionSchema
>

export const InvalidCodecPrivateDataExceptionSchema = z.any()

export type InvalidCodecPrivateDataException = z.infer<
  typeof InvalidCodecPrivateDataExceptionSchema
>

export const InvalidMediaFrameExceptionSchema = z.any()

export type InvalidMediaFrameException = z.infer<typeof InvalidMediaFrameExceptionSchema>

export const NoDataRetentionExceptionSchema = z.any()

export type NoDataRetentionException = z.infer<typeof NoDataRetentionExceptionSchema>

export const DASHStreamingSessionURLSchema = z.string()

export type DASHStreamingSessionURL = z.infer<typeof DASHStreamingSessionURLSchema>

export const GetDASHStreamingSessionURLOutputSchema = z.object({
  DASHStreamingSessionURL: z
    .intersection(
      DASHStreamingSessionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL (containing the session token) that a media player can use to retrieve the MPEG-DASH manifest.',
        }),
    )
    .exactOptional(),
})

export type GetDASHStreamingSessionURLOutput = z.infer<
  typeof GetDASHStreamingSessionURLOutputSchema
>

export const DASHFragmentSelectorTypeSchema = z.enum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'])

export type DASHFragmentSelectorType = z.infer<typeof DASHFragmentSelectorTypeSchema>

export const DASHTimestampRangeSchema = z
  .object({
    StartTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The start of the timestamp range for the requested media.</p> <p>If the <code>DASHTimestampRange</code> value is specified, the <code>StartTimestamp</code> value is required.</p> <p>Only fragments that start exactly at or after <code>StartTimestamp</code> are included in the session. Fragments that start before <code>StartTimestamp</code> and continue past it aren't included in the session. If <code>FragmentSelectorType</code> is <code>SERVER_TIMESTAMP</code>, the <code>StartTimestamp</code> must be later than the stream head. </p>",
          }),
      )
      .exactOptional(),
    EndTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The end of the timestamp range for the requested media. This value must be within 24 hours of the specified <code>StartTimestamp</code>, and it must be later than the <code>StartTimestamp</code> value.</p> <p>If <code>FragmentSelectorType</code> for the request is <code>SERVER_TIMESTAMP</code>, this value must be in the past.</p> <p>The <code>EndTimestamp</code> value is required for <code>ON_DEMAND</code> mode, but optional for <code>LIVE_REPLAY</code> mode. If the <code>EndTimestamp</code> is not set for <code>LIVE_REPLAY</code> mode then the session will continue to include newly ingested fragments until the session expires.</p> <note> <p>This value is inclusive. The <code>EndTimestamp</code> is compared to the (starting) timestamp of the fragment. Fragments that start before the <code>EndTimestamp</code> value and continue past it are included in the session.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p> <p>The values in <code>DASHimestampRange</code> are inclusive. Fragments that start exactly at or after the start time are included in the session. Fragments that start before the start time and continue past it are not included in the session.</p>',
  })

export type DASHTimestampRange = z.infer<typeof DASHTimestampRangeSchema>

export const HLSStreamingSessionURLSchema = z.string()

export type HLSStreamingSessionURL = z.infer<typeof HLSStreamingSessionURLSchema>

export const GetHLSStreamingSessionURLOutputSchema = z.object({
  HLSStreamingSessionURL: z
    .intersection(
      HLSStreamingSessionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL (containing the session token) that a media player can use to retrieve the HLS master playlist.',
        }),
    )
    .exactOptional(),
})

export type GetHLSStreamingSessionURLOutput = z.infer<typeof GetHLSStreamingSessionURLOutputSchema>

export const HLSFragmentSelectorTypeSchema = z.enum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'])

export type HLSFragmentSelectorType = z.infer<typeof HLSFragmentSelectorTypeSchema>

export const HLSTimestampRangeSchema = z
  .object({
    StartTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The start of the timestamp range for the requested media.</p> <p>If the <code>HLSTimestampRange</code> value is specified, the <code>StartTimestamp</code> value is required. </p> <p>Only fragments that start exactly at or after <code>StartTimestamp</code> are included in the session. Fragments that start before <code>StartTimestamp</code> and continue past it aren't included in the session. If <code>FragmentSelectorType</code> is <code>SERVER_TIMESTAMP</code>, the <code>StartTimestamp</code> must be later than the stream head. </p>",
          }),
      )
      .exactOptional(),
    EndTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The end of the timestamp range for the requested media. This value must be within 24 hours of the specified <code>StartTimestamp</code>, and it must be later than the <code>StartTimestamp</code> value.</p> <p>If <code>FragmentSelectorType</code> for the request is <code>SERVER_TIMESTAMP</code>, this value must be in the past.</p> <p>The <code>EndTimestamp</code> value is required for <code>ON_DEMAND</code> mode, but optional for <code>LIVE_REPLAY</code> mode. If the <code>EndTimestamp</code> is not set for <code>LIVE_REPLAY</code> mode then the session will continue to include newly ingested fragments until the session expires.</p> <note> <p>This value is inclusive. The <code>EndTimestamp</code> is compared to the (starting) timestamp of the fragment. Fragments that start before the <code>EndTimestamp</code> value and continue past it are included in the session.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
  })

export type HLSTimestampRange = z.infer<typeof HLSTimestampRangeSchema>

export const ImageErrorSchema = z.enum(['NO_MEDIA', 'MEDIA_ERROR'])

export type ImageError = z.infer<typeof ImageErrorSchema>

export const ImageContentSchema = z.string().min(1).max(6291456)

export type ImageContent = z.infer<typeof ImageContentSchema>

export const ImageSchema = z
  .object({
    TimeStamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'An attribute of the <code>Image</code> object that is used to extract an image from the video stream. This field is used to manage gaps on images or to better understand the pagination window.',
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ImageErrorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The error message shown when the image for the provided timestamp was not extracted due to a non-tryable error. An error will be returned if: </p> <ul> <li> <p>There is no media that exists for the specified <code>Timestamp</code>.</p> </li> </ul> <ul> <li> <p>The media for the specified time does not allow an image to be extracted. In this case the media is audio only, or the incorrect media has been ingested.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ImageContent: z
      .intersection(
        ImageContentSchema,
        z
          .any()
          .meta({
            description: 'An attribute of the <code>Image</code> object that is Base64 encoded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains the <code>Timestamp</code>, <code>Error</code>, and <code>ImageContent</code>.',
  })

export type Image = z.infer<typeof ImageSchema>

export const ImagesSchema = z.array(ImageSchema)

export type Images = z.infer<typeof ImagesSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9+\/]+={0,2}/)
  .min(1)
  .max(4096)

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetImagesOutputSchema = z.object({
  Images: z
    .intersection(
      ImagesSchema,
      z
        .any()
        .meta({
          description:
            'The list of images generated from the video stream. If there is no media available for the given timestamp, the <code>NO_MEDIA</code> error will be listed in the output. If an error occurs while the image is being generated, the <code>MEDIA_ERROR</code> will be listed in the output as the cause of the missing image. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The encrypted token that was used in the request to get more images.',
        }),
    )
    .exactOptional(),
})

export type GetImagesOutput = z.infer<typeof GetImagesOutputSchema>

export const FormatConfigValueSchema = z
  .string()
  .regex(/^[a-zA-Z_0-9]+/)
  .min(0)
  .max(256)

export type FormatConfigValue = z.infer<typeof FormatConfigValueSchema>

export const GetMediaForFragmentListOutputSchema = z.object({
  Payload: z
    .intersection(
      PayloadSchema,
      z
        .any()
        .meta({
          description:
            '<p>The payload that Kinesis Video Streams returns is a sequence of chunks from the specified stream. For information about the chunks, see <a href="http://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_dataplane_PutMedia.html">PutMedia</a>. The chunks that Kinesis Video Streams returns in the <code>GetMediaForFragmentList</code> call also include the following additional Matroska (MKV) tags: </p> <ul> <li> <p>AWS_KINESISVIDEO_FRAGMENT_NUMBER - Fragment number returned in the chunk.</p> </li> <li> <p>AWS_KINESISVIDEO_SERVER_SIDE_TIMESTAMP - Server-side timestamp of the fragment.</p> </li> <li> <p>AWS_KINESISVIDEO_PRODUCER_SIDE_TIMESTAMP - Producer-side timestamp of the fragment.</p> </li> </ul> <p>The following tags will be included if an exception occurs:</p> <ul> <li> <p>AWS_KINESISVIDEO_FRAGMENT_NUMBER - The number of the fragment that threw the exception</p> </li> <li> <p>AWS_KINESISVIDEO_EXCEPTION_ERROR_CODE - The integer code of the exception</p> </li> <li> <p>AWS_KINESISVIDEO_EXCEPTION_MESSAGE - A text description of the exception</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetMediaForFragmentListOutput = z.infer<typeof GetMediaForFragmentListOutputSchema>

export const FragmentNumberStringSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(1)
  .max(128)

export type FragmentNumberString = z.infer<typeof FragmentNumberStringSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const FragmentSchema = z
  .object({
    FragmentNumber: z
      .intersection(
        FragmentNumberStringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the fragment. This value monotonically increases based on the ingestion order.',
          }),
      )
      .exactOptional(),
    FragmentSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total fragment size, including information about the fragment and contained media data.',
          }),
      )
      .exactOptional(),
    ProducerTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The timestamp from the producer corresponding to the fragment.' }),
      )
      .exactOptional(),
    ServerTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp from the AWS server corresponding to the fragment.',
          }),
      )
      .exactOptional(),
    FragmentLengthInMilliseconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The playback duration or other time value associated with the fragment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a segment of video or other time-delimited data.' })

export type Fragment = z.infer<typeof FragmentSchema>

export const FragmentListSchema = z.array(FragmentSchema)

export type FragmentList = z.infer<typeof FragmentListSchema>

export const ListFragmentsOutputSchema = z.object({
  Fragments: z
    .intersection(
      FragmentListSchema,
      z
        .any()
        .meta({
          description:
            'A list of archived <a>Fragment</a> objects from the stream that meet the selector criteria. Results are in no specific order, even across pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the returned list is truncated, the operation returns this token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListFragmentsOutput = z.infer<typeof ListFragmentsOutputSchema>

export const FragmentSelectorTypeSchema = z.enum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'])

export type FragmentSelectorType = z.infer<typeof FragmentSelectorTypeSchema>

export const TimestampRangeSchema = z
  .object({
    StartTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The starting timestamp in the range of timestamps for which to return fragments.',
        }),
    ),
    EndTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The ending timestamp in the range of timestamps for which to return fragments.',
        }),
    ),
  })
  .meta({ description: 'The range of timestamps for which to return fragments.' })

export type TimestampRange = z.infer<typeof TimestampRangeSchema>

export const ClipFragmentSelectorSchema = z
  .object({
    FragmentSelectorType: z.intersection(
      ClipFragmentSelectorTypeSchema,
      z.any().meta({ description: 'The origin of the timestamps to use (Server or Producer).' }),
    ),
    TimestampRange: z.intersection(
      ClipTimestampRangeSchema,
      z.any().meta({ description: 'The range of timestamps to return.' }),
    ),
  })
  .meta({
    description:
      '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
  })

export type ClipFragmentSelector = z.infer<typeof ClipFragmentSelectorSchema>

export const ContainerFormatSchema = z.enum(['FRAGMENTED_MP4', 'MPEG_TS'])

export type ContainerFormat = z.infer<typeof ContainerFormatSchema>

export const ContentTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\.\-]+$/)
  .min(1)
  .max(128)

export type ContentType = z.infer<typeof ContentTypeSchema>

export const DASHDisplayFragmentNumberSchema = z.enum(['ALWAYS', 'NEVER'])

export type DASHDisplayFragmentNumber = z.infer<typeof DASHDisplayFragmentNumberSchema>

export const DASHDisplayFragmentTimestampSchema = z.enum(['ALWAYS', 'NEVER'])

export type DASHDisplayFragmentTimestamp = z.infer<typeof DASHDisplayFragmentTimestampSchema>

export const DASHFragmentSelectorSchema = z
  .object({
    FragmentSelectorType: z
      .intersection(
        DASHFragmentSelectorTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The source of the timestamps for the requested media.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetDASHStreamingSessionURLInput$PlaybackMode</a> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, the first fragment ingested with a producer timestamp within the specified <a>FragmentSelector$TimestampRange</a> is included in the media playlist. In addition, the fragments with producer timestamps within the <code>TimestampRange</code> ingested immediately following the first fragment (up to the <a>GetDASHStreamingSessionURLInput$MaxManifestFragmentResults</a> value) are included. </p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the MPEG-DASH manifest will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetDASHStreamingSessionURLInput$PlaybackMode</a> is <code>LIVE</code>, the producer timestamps are used in the MP4 fragments and for deduplication. But the most recently ingested fragments based on server timestamps are included in the MPEG-DASH manifest. This means that even if fragments ingested in the past have producer timestamps with values now, they are not included in the HLS media playlist.</p> <p>The default is <code>SERVER_TIMESTAMP</code>.</p>',
          }),
      )
      .exactOptional(),
    TimestampRange: z
      .intersection(
        DASHTimestampRangeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the range of timestamps for the requested media, and the source of the timestamps. ',
  })

export type DASHFragmentSelector = z.infer<typeof DASHFragmentSelectorSchema>

export const DASHMaxResultsSchema = z.int().min(1).max(5000)

export type DASHMaxResults = z.infer<typeof DASHMaxResultsSchema>

export const DASHPlaybackModeSchema = z.enum(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND'])

export type DASHPlaybackMode = z.infer<typeof DASHPlaybackModeSchema>

export const ExpiresSchema = z.int().min(300).max(43200)

export type Expires = z.infer<typeof ExpiresSchema>

export const FormatSchema = z.enum(['JPEG', 'PNG'])

export type Format = z.infer<typeof FormatSchema>

export const FormatConfigSchema = z.record(z.string(), FormatConfigValueSchema)

export type FormatConfig = z.infer<typeof FormatConfigSchema>

export const FormatConfigKeySchema = z.literal('JPEGQuality')

export type FormatConfigKey = z.infer<typeof FormatConfigKeySchema>

export const FragmentNumberListSchema = z.array(FragmentNumberStringSchema).min(1).max(1000)

export type FragmentNumberList = z.infer<typeof FragmentNumberListSchema>

export const FragmentSelectorSchema = z
  .object({
    FragmentSelectorType: z.intersection(
      FragmentSelectorTypeSchema,
      z.any().meta({ description: 'The origin of the timestamps to use (Server or Producer).' }),
    ),
    TimestampRange: z.intersection(
      TimestampRangeSchema,
      z.any().meta({ description: 'The range of timestamps to return.' }),
    ),
  })
  .meta({
    description:
      '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Only fragments with a start timestamp greater than or equal to the given start time and less than or equal to the end time are returned. For example, if a stream contains fragments with the following start timestamps: </p> <ul> <li> <p>00:00:00</p> </li> <li> <p>00:00:02</p> </li> <li> <p>00:00:04</p> </li> <li> <p>00:00:06</p> </li> </ul> <p> A fragment selector range with a start time of 00:00:01 and end time of 00:00:04 would return the fragments with start times of 00:00:02 and 00:00:04. </p>',
  })

export type FragmentSelector = z.infer<typeof FragmentSelectorSchema>

export const StreamNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)

export type StreamName = z.infer<typeof StreamNameSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
  .min(1)
  .max(1024)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const GetClipInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
        }),
    )
    .exactOptional(),
  ClipFragmentSelector: z.intersection(
    ClipFragmentSelectorSchema,
    z
      .any()
      .meta({
        description: 'The time range of the requested clip and the source of the timestamps.',
      }),
  ),
})

export type GetClipInput = z.infer<typeof GetClipInputSchema>

export const GetDASHStreamingSessionURLInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the stream for which to retrieve the MPEG-DASH manifest URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the MPEG-DASH manifest URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
        }),
    )
    .exactOptional(),
  PlaybackMode: z
    .intersection(
      DASHPlaybackModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to retrieve live, live replay, or archived, on-demand data.</p> <p>Features of the three types of sessions include the following:</p> <ul> <li> <p> <b> <code>LIVE</code> </b>: For sessions of this type, the MPEG-DASH manifest is continually updated with the latest fragments as they become available. We recommend that the media player retrieve a new manifest on a one-second interval. When this type of session is played in a media player, the user interface typically displays a "live" notification, with no scrubber control for choosing the position in the playback window to display.</p> <note> <p>In <code>LIVE</code> mode, the newest available fragments are included in an MPEG-DASH manifest, even if there is a gap between fragments (that is, if a fragment is missing). A gap like this might cause a media player to halt or cause a jump in playback. In this mode, fragments are not added to the MPEG-DASH manifest if they are older than the newest fragment in the playlist. If the missing fragment becomes available after a subsequent fragment is added to the manifest, the older fragment is not added, and the gap is not filled.</p> </note> </li> <li> <p> <b> <code>LIVE_REPLAY</code> </b>: For sessions of this type, the MPEG-DASH manifest is updated similarly to how it is updated for <code>LIVE</code> mode except that it starts by including fragments from a given start time. Instead of fragments being added as they are ingested, fragments are added as the duration of the next fragment elapses. For example, if the fragments in the session are two seconds long, then a new fragment is added to the manifest every two seconds. This mode is useful to be able to start playback from when an event is detected and continue live streaming media that has not yet been ingested as of the time of the session creation. This mode is also useful to stream previously archived media without being limited by the 1,000 fragment limit in the <code>ON_DEMAND</code> mode. </p> </li> <li> <p> <b> <code>ON_DEMAND</code> </b>: For sessions of this type, the MPEG-DASH manifest contains all the fragments for the session, up to the number that is specified in <code>MaxManifestFragmentResults</code>. The manifest must be retrieved only once for each session. When this type of session is played in a media player, the user interface typically displays a scrubber control for choosing the position in the playback window to display.</p> </li> </ul> <p>In all playback modes, if <code>FragmentSelectorType</code> is <code>PRODUCER_TIMESTAMP</code>, and if there are multiple fragments with the same start timestamp, the fragment that has the larger fragment number (that is, the newer fragment) is included in the MPEG-DASH manifest. The other fragments are not included. Fragments that have different timestamps but have overlapping durations are still included in the MPEG-DASH manifest. This can lead to unexpected behavior in the media player.</p> <p>The default is <code>LIVE</code>.</p>',
        }),
    )
    .exactOptional(),
  DisplayFragmentTimestamp: z
    .intersection(
      DASHDisplayFragmentTimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Per the MPEG-DASH specification, the wall-clock time of fragments in the manifest file can be derived using attributes in the manifest itself. However, typically, MPEG-DASH compatible media players do not properly handle gaps in the media timeline. Kinesis Video Streams adjusts the media timeline in the manifest file to enable playback of media with discontinuities. Therefore, the wall-clock time derived from the manifest file may be inaccurate. If DisplayFragmentTimestamp is set to <code>ALWAYS</code>, the accurate fragment timestamp is added to each S element in the manifest file with the attribute name “kvs:ts”. A custom MPEG-DASH media player is necessary to leverage this custom attribute.</p> <p>The default value is <code>NEVER</code>. When <a>DASHFragmentSelector</a> is <code>SERVER_TIMESTAMP</code>, the timestamps will be the server start timestamps. Similarly, when <a>DASHFragmentSelector</a> is <code>PRODUCER_TIMESTAMP</code>, the timestamps will be the producer start timestamps. </p>',
        }),
    )
    .exactOptional(),
  DisplayFragmentNumber: z
    .intersection(
      DASHDisplayFragmentNumberSchema,
      z
        .any()
        .meta({
          description:
            '<p>Fragments are identified in the manifest file based on their sequence number in the session. If DisplayFragmentNumber is set to <code>ALWAYS</code>, the Kinesis Video Streams fragment number is added to each S element in the manifest file with the attribute name “kvs:fn”. These fragment numbers can be used for logging or for use with other APIs (e.g. <code>GetMedia</code> and <code>GetMediaForFragmentList</code>). A custom MPEG-DASH media player is necessary to leverage these this custom attribute.</p> <p>The default value is <code>NEVER</code>.</p>',
        }),
    )
    .exactOptional(),
  DASHFragmentSelector: z
    .intersection(
      DASHFragmentSelectorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time range of the requested fragment and the source of the timestamps.</p> <p>This parameter is required if <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>. This parameter is optional if PlaybackMode is<code/> <code>LIVE</code>. If <code>PlaybackMode</code> is <code>LIVE</code>, the <code>FragmentSelectorType</code> can be set, but the <code>TimestampRange</code> should not be set. If <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, both <code>FragmentSelectorType</code> and <code>TimestampRange</code> must be set.</p>',
        }),
    )
    .exactOptional(),
  Expires: z
    .intersection(
      ExpiresSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time in seconds until the requested session expires. This value can be between 300 (5 minutes) and 43200 (12 hours).</p> <p>When a session expires, no new calls to <code>GetDashManifest</code>, <code>GetMP4InitFragment</code>, or <code>GetMP4MediaFragment</code> can be made for that session.</p> <p>The default is 300 (5 minutes).</p>',
        }),
    )
    .exactOptional(),
  MaxManifestFragmentResults: z
    .intersection(
      DASHMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of fragments that are returned in the MPEG-DASH manifest.</p> <p>When the <code>PlaybackMode</code> is <code>LIVE</code>, the most recent fragments are returned up to this value. When the <code>PlaybackMode</code> is <code>ON_DEMAND</code>, the oldest fragments are returned, up to this maximum number.</p> <p>When there are a higher number of fragments available in a live MPEG-DASH manifest, video players often buffer content before starting playback. Increasing the buffer size increases the playback latency, but it decreases the likelihood that rebuffering will occur during playback. We recommend that a live MPEG-DASH manifest have a minimum of 3 fragments and a maximum of 10 fragments.</p> <p>The default is 5 fragments if <code>PlaybackMode</code> is <code>LIVE</code> or <code>LIVE_REPLAY</code>, and 1,000 if <code>PlaybackMode</code> is <code>ON_DEMAND</code>. </p> <p>The maximum value of 1,000 fragments corresponds to more than 16 minutes of video on streams with 1-second fragments, and more than 2 1/2 hours of video on streams with 10-second fragments.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDASHStreamingSessionURLInput = z.infer<typeof GetDASHStreamingSessionURLInputSchema>

export const HLSPlaybackModeSchema = z.enum(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND'])

export type HLSPlaybackMode = z.infer<typeof HLSPlaybackModeSchema>

export const HLSFragmentSelectorSchema = z
  .object({
    FragmentSelectorType: z
      .intersection(
        HLSFragmentSelectorTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The source of the timestamps for the requested media.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetHLSStreamingSessionURLInput$PlaybackMode</a> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, the first fragment ingested with a producer timestamp within the specified <a>FragmentSelector$TimestampRange</a> is included in the media playlist. In addition, the fragments with producer timestamps within the <code>TimestampRange</code> ingested immediately following the first fragment (up to the <a>GetHLSStreamingSessionURLInput$MaxMediaPlaylistFragmentResults</a> value) are included. </p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the HLS media playlists will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetHLSStreamingSessionURLInput$PlaybackMode</a> is <code>LIVE</code>, the producer timestamps are used in the MP4 fragments and for deduplication. But the most recently ingested fragments based on server timestamps are included in the HLS media playlist. This means that even if fragments ingested in the past have producer timestamps with values now, they are not included in the HLS media playlist.</p> <p>The default is <code>SERVER_TIMESTAMP</code>.</p>',
          }),
      )
      .exactOptional(),
    TimestampRange: z
      .intersection(
        HLSTimestampRangeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the range of timestamps for the requested media, and the source of the timestamps.',
  })

export type HLSFragmentSelector = z.infer<typeof HLSFragmentSelectorSchema>

export const HLSDiscontinuityModeSchema = z.enum(['ALWAYS', 'NEVER', 'ON_DISCONTINUITY'])

export type HLSDiscontinuityMode = z.infer<typeof HLSDiscontinuityModeSchema>

export const HLSDisplayFragmentTimestampSchema = z.enum(['ALWAYS', 'NEVER'])

export type HLSDisplayFragmentTimestamp = z.infer<typeof HLSDisplayFragmentTimestampSchema>

export const HLSMaxResultsSchema = z.int().min(1).max(5000)

export type HLSMaxResults = z.infer<typeof HLSMaxResultsSchema>

export const GetHLSStreamingSessionURLInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the stream for which to retrieve the HLS master playlist URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the HLS master playlist URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
        }),
    )
    .exactOptional(),
  PlaybackMode: z
    .intersection(
      HLSPlaybackModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to retrieve live, live replay, or archived, on-demand data.</p> <p>Features of the three types of sessions include the following:</p> <ul> <li> <p> <b> <code>LIVE</code> </b>: For sessions of this type, the HLS media playlist is continually updated with the latest fragments as they become available. We recommend that the media player retrieve a new playlist on a one-second interval. When this type of session is played in a media player, the user interface typically displays a "live" notification, with no scrubber control for choosing the position in the playback window to display.</p> <note> <p>In <code>LIVE</code> mode, the newest available fragments are included in an HLS media playlist, even if there is a gap between fragments (that is, if a fragment is missing). A gap like this might cause a media player to halt or cause a jump in playback. In this mode, fragments are not added to the HLS media playlist if they are older than the newest fragment in the playlist. If the missing fragment becomes available after a subsequent fragment is added to the playlist, the older fragment is not added, and the gap is not filled.</p> </note> </li> <li> <p> <b> <code>LIVE_REPLAY</code> </b>: For sessions of this type, the HLS media playlist is updated similarly to how it is updated for <code>LIVE</code> mode except that it starts by including fragments from a given start time. Instead of fragments being added as they are ingested, fragments are added as the duration of the next fragment elapses. For example, if the fragments in the session are two seconds long, then a new fragment is added to the media playlist every two seconds. This mode is useful to be able to start playback from when an event is detected and continue live streaming media that has not yet been ingested as of the time of the session creation. This mode is also useful to stream previously archived media without being limited by the 1,000 fragment limit in the <code>ON_DEMAND</code> mode. </p> </li> <li> <p> <b> <code>ON_DEMAND</code> </b>: For sessions of this type, the HLS media playlist contains all the fragments for the session, up to the number that is specified in <code>MaxMediaPlaylistFragmentResults</code>. The playlist must be retrieved only once for each session. When this type of session is played in a media player, the user interface typically displays a scrubber control for choosing the position in the playback window to display.</p> </li> </ul> <p>In all playback modes, if <code>FragmentSelectorType</code> is <code>PRODUCER_TIMESTAMP</code>, and if there are multiple fragments with the same start timestamp, the fragment that has the largest fragment number (that is, the newest fragment) is included in the HLS media playlist. The other fragments are not included. Fragments that have different timestamps but have overlapping durations are still included in the HLS media playlist. This can lead to unexpected behavior in the media player.</p> <p>The default is <code>LIVE</code>.</p>',
        }),
    )
    .exactOptional(),
  HLSFragmentSelector: z
    .intersection(
      HLSFragmentSelectorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time range of the requested fragment and the source of the timestamps.</p> <p>This parameter is required if <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>. This parameter is optional if PlaybackMode is<code/> <code>LIVE</code>. If <code>PlaybackMode</code> is <code>LIVE</code>, the <code>FragmentSelectorType</code> can be set, but the <code>TimestampRange</code> should not be set. If <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, both <code>FragmentSelectorType</code> and <code>TimestampRange</code> must be set.</p>',
        }),
    )
    .exactOptional(),
  ContainerFormat: z
    .intersection(
      ContainerFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies which format should be used for packaging the media. Specifying the <code>FRAGMENTED_MP4</code> container format packages the media into MP4 fragments (fMP4 or CMAF). This is the recommended packaging because there is minimal packaging overhead. The other container format option is <code>MPEG_TS</code>. HLS has supported MPEG TS chunks since it was released and is sometimes the only supported packaging on older HLS players. MPEG TS typically has a 5-25 percent packaging overhead. This means MPEG TS typically requires 5-25 percent more bandwidth and cost than fMP4.</p> <p>The default is <code>FRAGMENTED_MP4</code>.</p>',
        }),
    )
    .exactOptional(),
  DiscontinuityMode: z
    .intersection(
      HLSDiscontinuityModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies when flags marking discontinuities between fragments are added to the media playlists.</p> <p>Media players typically build a timeline of media content to play, based on the timestamps of each fragment. This means that if there is any overlap or gap between fragments (as is typical if <a>HLSFragmentSelector</a> is set to <code>SERVER_TIMESTAMP</code>), the media player timeline will also have small gaps between fragments in some places, and will overwrite frames in other places. Gaps in the media player timeline can cause playback to stall and overlaps can cause playback to be jittery. When there are discontinuity flags between fragments, the media player is expected to reset the timeline, resulting in the next fragment being played immediately after the previous fragment. </p> <p>The following modes are supported:</p> <ul> <li> <p> <code>ALWAYS</code>: a discontinuity marker is placed between every fragment in the HLS media playlist. It is recommended to use a value of <code>ALWAYS</code> if the fragment timestamps are not accurate.</p> </li> <li> <p> <code>NEVER</code>: no discontinuity markers are placed anywhere. It is recommended to use a value of <code>NEVER</code> to ensure the media player timeline most accurately maps to the producer timestamps. </p> </li> <li> <p> <code>ON_DISCONTINUITY</code>: a discontinuity marker is placed between fragments that have a gap or overlap of more than 50 milliseconds. For most playback scenarios, it is recommended to use a value of <code>ON_DISCONTINUITY</code> so that the media player timeline is only reset when there is a significant issue with the media timeline (e.g. a missing fragment).</p> </li> </ul> <p>The default is <code>ALWAYS</code> when <a>HLSFragmentSelector</a> is set to <code>SERVER_TIMESTAMP</code>, and <code>NEVER</code> when it is set to <code>PRODUCER_TIMESTAMP</code>.</p>',
        }),
    )
    .exactOptional(),
  DisplayFragmentTimestamp: z
    .intersection(
      HLSDisplayFragmentTimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies when the fragment start timestamps should be included in the HLS media playlist. Typically, media players report the playhead position as a time relative to the start of the first fragment in the playback session. However, when the start timestamps are included in the HLS media playlist, some media players might report the current playhead as an absolute time based on the fragment timestamps. This can be useful for creating a playback experience that shows viewers the wall-clock time of the media.</p> <p>The default is <code>NEVER</code>. When <a>HLSFragmentSelector</a> is <code>SERVER_TIMESTAMP</code>, the timestamps will be the server start timestamps. Similarly, when <a>HLSFragmentSelector</a> is <code>PRODUCER_TIMESTAMP</code>, the timestamps will be the producer start timestamps. </p>',
        }),
    )
    .exactOptional(),
  Expires: z
    .intersection(
      ExpiresSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time in seconds until the requested session expires. This value can be between 300 (5 minutes) and 43200 (12 hours).</p> <p>When a session expires, no new calls to <code>GetHLSMasterPlaylist</code>, <code>GetHLSMediaPlaylist</code>, <code>GetMP4InitFragment</code>, <code>GetMP4MediaFragment</code>, or <code>GetTSFragment</code> can be made for that session.</p> <p>The default is 300 (5 minutes).</p>',
        }),
    )
    .exactOptional(),
  MaxMediaPlaylistFragmentResults: z
    .intersection(
      HLSMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of fragments that are returned in the HLS media playlists.</p> <p>When the <code>PlaybackMode</code> is <code>LIVE</code>, the most recent fragments are returned up to this value. When the <code>PlaybackMode</code> is <code>ON_DEMAND</code>, the oldest fragments are returned, up to this maximum number.</p> <p>When there are a higher number of fragments available in a live HLS media playlist, video players often buffer content before starting playback. Increasing the buffer size increases the playback latency, but it decreases the likelihood that rebuffering will occur during playback. We recommend that a live HLS media playlist have a minimum of 3 fragments and a maximum of 10 fragments.</p> <p>The default is 5 fragments if <code>PlaybackMode</code> is <code>LIVE</code> or <code>LIVE_REPLAY</code>, and 1,000 if <code>PlaybackMode</code> is <code>ON_DEMAND</code>. </p> <p>The maximum value of 5,000 fragments corresponds to more than 80 minutes of video on streams with 1-second fragments, and more than 13 hours of video on streams with 10-second fragments.</p>',
        }),
    )
    .exactOptional(),
})

export type GetHLSStreamingSessionURLInput = z.infer<typeof GetHLSStreamingSessionURLInputSchema>

export const ImageSelectorTypeSchema = z.enum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'])

export type ImageSelectorType = z.infer<typeof ImageSelectorTypeSchema>

export const SamplingIntervalSchema = z.int().min(3000).max(20000)

export type SamplingInterval = z.infer<typeof SamplingIntervalSchema>

export const WidthPixelsSchema = z.int().min(1).max(3840)

export type WidthPixels = z.infer<typeof WidthPixelsSchema>

export const HeightPixelsSchema = z.int().min(1).max(2160)

export type HeightPixels = z.infer<typeof HeightPixelsSchema>

export const GetImagesMaxResultsSchema = z.int().min(1).max(100)

export type GetImagesMaxResults = z.infer<typeof GetImagesMaxResultsSchema>

export const GetImagesInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  ImageSelectorType: z.intersection(
    ImageSelectorTypeSchema,
    z
      .any()
      .meta({
        description:
          'The origin of the Server or Producer timestamps to use to generate the images.',
      }),
  ),
  StartTimestamp: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The starting point from which the images should be generated. This <code>StartTimestamp</code> must be within an inclusive range of timestamps for an image to be returned.',
      }),
  ),
  EndTimestamp: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The end timestamp for the range of images to be generated.' }),
  ),
  SamplingInterval: z.intersection(
    SamplingIntervalSchema,
    z
      .any()
      .meta({
        description:
          '<p>The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 3000 ms. If the timestamp range is less than the sampling interval, the Image from the <code>startTimestamp</code> will be returned if available. </p> <note> <p>The minimum value of 3000 ms is a soft limit. If needed, a lower sampling frequency can be requested.</p> </note>',
      }),
  ),
  Format: z.intersection(
    FormatSchema,
    z.any().meta({ description: 'The format that will be used to encode the image.' }),
  ),
  FormatConfig: z
    .intersection(
      FormatConfigSchema,
      z
        .any()
        .meta({
          description:
            'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
        }),
    )
    .exactOptional(),
  WidthPixels: z
    .intersection(
      WidthPixelsSchema,
      z
        .any()
        .meta({
          description:
            'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided or if only the <code>HeightPixels</code> is provided, a <code>ValidationException</code> will be thrown. If neither parameter is provided, the original image size from the stream will be returned.',
        }),
    )
    .exactOptional(),
  HeightPixels: z
    .intersection(
      HeightPixelsSchema,
      z
        .any()
        .meta({
          description:
            'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      GetImagesMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of images to be returned by the API. </p> <note> <p>The default limit is 100 images per API response. The additional results will be paginated. </p> </note>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that specifies where to start paginating the next set of Images. This is the <code>GetImages:NextToken</code> from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type GetImagesInput = z.infer<typeof GetImagesInputSchema>

export const GetMediaForFragmentListInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
        }),
    )
    .exactOptional(),
  Fragments: z.intersection(
    FragmentNumberListSchema,
    z
      .any()
      .meta({
        description:
          'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
      }),
  ),
})

export type GetMediaForFragmentListInput = z.infer<typeof GetMediaForFragmentListInputSchema>

export const ListFragmentsMaxResultsSchema = z.int().min(1).max(1000)

export type ListFragmentsMaxResults = z.infer<typeof ListFragmentsMaxResultsSchema>

export const ListFragmentsInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamARN</code> parameter.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamName</code> parameter.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListFragmentsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of fragments to return. If the total number of fragments available is more than the value specified in <code>max-results</code>, then a <a>ListFragmentsOutput$NextToken</a> is provided in the output that you can use to resume pagination.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the <a>ListFragmentsOutput$NextToken</a> from a previously truncated response.',
        }),
    )
    .exactOptional(),
  FragmentSelector: z
    .intersection(
      FragmentSelectorSchema,
      z
        .any()
        .meta({
          description:
            'Describes the timestamp range and timestamp origin for the range of fragments to return.',
        }),
    )
    .exactOptional(),
})

export type ListFragmentsInput = z.infer<typeof ListFragmentsInputSchema>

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

export const postGetClipHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          '<p>The name of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
      })
      .exactOptional(),
    ClipFragmentSelector: z
      .object({
        FragmentSelectorType: z
          .intersection(
            ClipFragmentSelectorTypeSchema,
            z
              .any()
              .meta({ description: 'The origin of the timestamps to use (Server or Producer).' }),
          )
          .exactOptional(),
        TimestampRange: z
          .intersection(
            ClipTimestampRangeSchema,
            z.any().meta({ description: 'The range of timestamps to return.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
      }),
  }),
  response: GetClipOutputSchema,
})

export const postGetDASHStreamingSessionURLHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          '<p>The name of the stream for which to retrieve the MPEG-DASH manifest URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the MPEG-DASH manifest URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
      })
      .exactOptional(),
    PlaybackMode: z
      .enum(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND'])
      .meta({
        description:
          '<p>Whether to retrieve live, live replay, or archived, on-demand data.</p> <p>Features of the three types of sessions include the following:</p> <ul> <li> <p> <b> <code>LIVE</code> </b>: For sessions of this type, the MPEG-DASH manifest is continually updated with the latest fragments as they become available. We recommend that the media player retrieve a new manifest on a one-second interval. When this type of session is played in a media player, the user interface typically displays a "live" notification, with no scrubber control for choosing the position in the playback window to display.</p> <note> <p>In <code>LIVE</code> mode, the newest available fragments are included in an MPEG-DASH manifest, even if there is a gap between fragments (that is, if a fragment is missing). A gap like this might cause a media player to halt or cause a jump in playback. In this mode, fragments are not added to the MPEG-DASH manifest if they are older than the newest fragment in the playlist. If the missing fragment becomes available after a subsequent fragment is added to the manifest, the older fragment is not added, and the gap is not filled.</p> </note> </li> <li> <p> <b> <code>LIVE_REPLAY</code> </b>: For sessions of this type, the MPEG-DASH manifest is updated similarly to how it is updated for <code>LIVE</code> mode except that it starts by including fragments from a given start time. Instead of fragments being added as they are ingested, fragments are added as the duration of the next fragment elapses. For example, if the fragments in the session are two seconds long, then a new fragment is added to the manifest every two seconds. This mode is useful to be able to start playback from when an event is detected and continue live streaming media that has not yet been ingested as of the time of the session creation. This mode is also useful to stream previously archived media without being limited by the 1,000 fragment limit in the <code>ON_DEMAND</code> mode. </p> </li> <li> <p> <b> <code>ON_DEMAND</code> </b>: For sessions of this type, the MPEG-DASH manifest contains all the fragments for the session, up to the number that is specified in <code>MaxManifestFragmentResults</code>. The manifest must be retrieved only once for each session. When this type of session is played in a media player, the user interface typically displays a scrubber control for choosing the position in the playback window to display.</p> </li> </ul> <p>In all playback modes, if <code>FragmentSelectorType</code> is <code>PRODUCER_TIMESTAMP</code>, and if there are multiple fragments with the same start timestamp, the fragment that has the larger fragment number (that is, the newer fragment) is included in the MPEG-DASH manifest. The other fragments are not included. Fragments that have different timestamps but have overlapping durations are still included in the MPEG-DASH manifest. This can lead to unexpected behavior in the media player.</p> <p>The default is <code>LIVE</code>.</p>',
      })
      .exactOptional(),
    DisplayFragmentTimestamp: z
      .enum(['ALWAYS', 'NEVER'])
      .meta({
        description:
          '<p>Per the MPEG-DASH specification, the wall-clock time of fragments in the manifest file can be derived using attributes in the manifest itself. However, typically, MPEG-DASH compatible media players do not properly handle gaps in the media timeline. Kinesis Video Streams adjusts the media timeline in the manifest file to enable playback of media with discontinuities. Therefore, the wall-clock time derived from the manifest file may be inaccurate. If DisplayFragmentTimestamp is set to <code>ALWAYS</code>, the accurate fragment timestamp is added to each S element in the manifest file with the attribute name “kvs:ts”. A custom MPEG-DASH media player is necessary to leverage this custom attribute.</p> <p>The default value is <code>NEVER</code>. When <a>DASHFragmentSelector</a> is <code>SERVER_TIMESTAMP</code>, the timestamps will be the server start timestamps. Similarly, when <a>DASHFragmentSelector</a> is <code>PRODUCER_TIMESTAMP</code>, the timestamps will be the producer start timestamps. </p>',
      })
      .exactOptional(),
    DisplayFragmentNumber: z
      .enum(['ALWAYS', 'NEVER'])
      .meta({
        description:
          '<p>Fragments are identified in the manifest file based on their sequence number in the session. If DisplayFragmentNumber is set to <code>ALWAYS</code>, the Kinesis Video Streams fragment number is added to each S element in the manifest file with the attribute name “kvs:fn”. These fragment numbers can be used for logging or for use with other APIs (e.g. <code>GetMedia</code> and <code>GetMediaForFragmentList</code>). A custom MPEG-DASH media player is necessary to leverage these this custom attribute.</p> <p>The default value is <code>NEVER</code>.</p>',
      })
      .exactOptional(),
    DASHFragmentSelector: z
      .object({
        FragmentSelectorType: z
          .intersection(
            DASHFragmentSelectorTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The source of the timestamps for the requested media.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetDASHStreamingSessionURLInput$PlaybackMode</a> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, the first fragment ingested with a producer timestamp within the specified <a>FragmentSelector$TimestampRange</a> is included in the media playlist. In addition, the fragments with producer timestamps within the <code>TimestampRange</code> ingested immediately following the first fragment (up to the <a>GetDASHStreamingSessionURLInput$MaxManifestFragmentResults</a> value) are included. </p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the MPEG-DASH manifest will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetDASHStreamingSessionURLInput$PlaybackMode</a> is <code>LIVE</code>, the producer timestamps are used in the MP4 fragments and for deduplication. But the most recently ingested fragments based on server timestamps are included in the MPEG-DASH manifest. This means that even if fragments ingested in the past have producer timestamps with values now, they are not included in the HLS media playlist.</p> <p>The default is <code>SERVER_TIMESTAMP</code>.</p>',
              }),
          )
          .exactOptional(),
        TimestampRange: z
          .intersection(
            DASHTimestampRangeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains the range of timestamps for the requested media, and the source of the timestamps. ',
      })
      .exactOptional(),
    Expires: z
      .int()
      .min(300)
      .max(43200)
      .meta({
        description:
          '<p>The time in seconds until the requested session expires. This value can be between 300 (5 minutes) and 43200 (12 hours).</p> <p>When a session expires, no new calls to <code>GetDashManifest</code>, <code>GetMP4InitFragment</code>, or <code>GetMP4MediaFragment</code> can be made for that session.</p> <p>The default is 300 (5 minutes).</p>',
      })
      .exactOptional(),
    MaxManifestFragmentResults: z
      .int()
      .min(1)
      .max(5000)
      .meta({
        description:
          '<p>The maximum number of fragments that are returned in the MPEG-DASH manifest.</p> <p>When the <code>PlaybackMode</code> is <code>LIVE</code>, the most recent fragments are returned up to this value. When the <code>PlaybackMode</code> is <code>ON_DEMAND</code>, the oldest fragments are returned, up to this maximum number.</p> <p>When there are a higher number of fragments available in a live MPEG-DASH manifest, video players often buffer content before starting playback. Increasing the buffer size increases the playback latency, but it decreases the likelihood that rebuffering will occur during playback. We recommend that a live MPEG-DASH manifest have a minimum of 3 fragments and a maximum of 10 fragments.</p> <p>The default is 5 fragments if <code>PlaybackMode</code> is <code>LIVE</code> or <code>LIVE_REPLAY</code>, and 1,000 if <code>PlaybackMode</code> is <code>ON_DEMAND</code>. </p> <p>The maximum value of 1,000 fragments corresponds to more than 16 minutes of video on streams with 1-second fragments, and more than 2 1/2 hours of video on streams with 10-second fragments.</p>',
      })
      .exactOptional(),
  }),
  response: GetDASHStreamingSessionURLOutputSchema,
})

export const postGetHLSStreamingSessionURLHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          '<p>The name of the stream for which to retrieve the HLS master playlist URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the HLS master playlist URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
      })
      .exactOptional(),
    PlaybackMode: z
      .enum(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND'])
      .meta({
        description:
          '<p>Whether to retrieve live, live replay, or archived, on-demand data.</p> <p>Features of the three types of sessions include the following:</p> <ul> <li> <p> <b> <code>LIVE</code> </b>: For sessions of this type, the HLS media playlist is continually updated with the latest fragments as they become available. We recommend that the media player retrieve a new playlist on a one-second interval. When this type of session is played in a media player, the user interface typically displays a "live" notification, with no scrubber control for choosing the position in the playback window to display.</p> <note> <p>In <code>LIVE</code> mode, the newest available fragments are included in an HLS media playlist, even if there is a gap between fragments (that is, if a fragment is missing). A gap like this might cause a media player to halt or cause a jump in playback. In this mode, fragments are not added to the HLS media playlist if they are older than the newest fragment in the playlist. If the missing fragment becomes available after a subsequent fragment is added to the playlist, the older fragment is not added, and the gap is not filled.</p> </note> </li> <li> <p> <b> <code>LIVE_REPLAY</code> </b>: For sessions of this type, the HLS media playlist is updated similarly to how it is updated for <code>LIVE</code> mode except that it starts by including fragments from a given start time. Instead of fragments being added as they are ingested, fragments are added as the duration of the next fragment elapses. For example, if the fragments in the session are two seconds long, then a new fragment is added to the media playlist every two seconds. This mode is useful to be able to start playback from when an event is detected and continue live streaming media that has not yet been ingested as of the time of the session creation. This mode is also useful to stream previously archived media without being limited by the 1,000 fragment limit in the <code>ON_DEMAND</code> mode. </p> </li> <li> <p> <b> <code>ON_DEMAND</code> </b>: For sessions of this type, the HLS media playlist contains all the fragments for the session, up to the number that is specified in <code>MaxMediaPlaylistFragmentResults</code>. The playlist must be retrieved only once for each session. When this type of session is played in a media player, the user interface typically displays a scrubber control for choosing the position in the playback window to display.</p> </li> </ul> <p>In all playback modes, if <code>FragmentSelectorType</code> is <code>PRODUCER_TIMESTAMP</code>, and if there are multiple fragments with the same start timestamp, the fragment that has the largest fragment number (that is, the newest fragment) is included in the HLS media playlist. The other fragments are not included. Fragments that have different timestamps but have overlapping durations are still included in the HLS media playlist. This can lead to unexpected behavior in the media player.</p> <p>The default is <code>LIVE</code>.</p>',
      })
      .exactOptional(),
    HLSFragmentSelector: z
      .object({
        FragmentSelectorType: z
          .intersection(
            HLSFragmentSelectorTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The source of the timestamps for the requested media.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetHLSStreamingSessionURLInput$PlaybackMode</a> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, the first fragment ingested with a producer timestamp within the specified <a>FragmentSelector$TimestampRange</a> is included in the media playlist. In addition, the fragments with producer timestamps within the <code>TimestampRange</code> ingested immediately following the first fragment (up to the <a>GetHLSStreamingSessionURLInput$MaxMediaPlaylistFragmentResults</a> value) are included. </p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the HLS media playlists will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetHLSStreamingSessionURLInput$PlaybackMode</a> is <code>LIVE</code>, the producer timestamps are used in the MP4 fragments and for deduplication. But the most recently ingested fragments based on server timestamps are included in the HLS media playlist. This means that even if fragments ingested in the past have producer timestamps with values now, they are not included in the HLS media playlist.</p> <p>The default is <code>SERVER_TIMESTAMP</code>.</p>',
              }),
          )
          .exactOptional(),
        TimestampRange: z
          .intersection(
            HLSTimestampRangeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains the range of timestamps for the requested media, and the source of the timestamps.',
      })
      .exactOptional(),
    ContainerFormat: z
      .enum(['FRAGMENTED_MP4', 'MPEG_TS'])
      .meta({
        description:
          '<p>Specifies which format should be used for packaging the media. Specifying the <code>FRAGMENTED_MP4</code> container format packages the media into MP4 fragments (fMP4 or CMAF). This is the recommended packaging because there is minimal packaging overhead. The other container format option is <code>MPEG_TS</code>. HLS has supported MPEG TS chunks since it was released and is sometimes the only supported packaging on older HLS players. MPEG TS typically has a 5-25 percent packaging overhead. This means MPEG TS typically requires 5-25 percent more bandwidth and cost than fMP4.</p> <p>The default is <code>FRAGMENTED_MP4</code>.</p>',
      })
      .exactOptional(),
    DiscontinuityMode: z
      .enum(['ALWAYS', 'NEVER', 'ON_DISCONTINUITY'])
      .meta({
        description:
          '<p>Specifies when flags marking discontinuities between fragments are added to the media playlists.</p> <p>Media players typically build a timeline of media content to play, based on the timestamps of each fragment. This means that if there is any overlap or gap between fragments (as is typical if <a>HLSFragmentSelector</a> is set to <code>SERVER_TIMESTAMP</code>), the media player timeline will also have small gaps between fragments in some places, and will overwrite frames in other places. Gaps in the media player timeline can cause playback to stall and overlaps can cause playback to be jittery. When there are discontinuity flags between fragments, the media player is expected to reset the timeline, resulting in the next fragment being played immediately after the previous fragment. </p> <p>The following modes are supported:</p> <ul> <li> <p> <code>ALWAYS</code>: a discontinuity marker is placed between every fragment in the HLS media playlist. It is recommended to use a value of <code>ALWAYS</code> if the fragment timestamps are not accurate.</p> </li> <li> <p> <code>NEVER</code>: no discontinuity markers are placed anywhere. It is recommended to use a value of <code>NEVER</code> to ensure the media player timeline most accurately maps to the producer timestamps. </p> </li> <li> <p> <code>ON_DISCONTINUITY</code>: a discontinuity marker is placed between fragments that have a gap or overlap of more than 50 milliseconds. For most playback scenarios, it is recommended to use a value of <code>ON_DISCONTINUITY</code> so that the media player timeline is only reset when there is a significant issue with the media timeline (e.g. a missing fragment).</p> </li> </ul> <p>The default is <code>ALWAYS</code> when <a>HLSFragmentSelector</a> is set to <code>SERVER_TIMESTAMP</code>, and <code>NEVER</code> when it is set to <code>PRODUCER_TIMESTAMP</code>.</p>',
      })
      .exactOptional(),
    DisplayFragmentTimestamp: z
      .enum(['ALWAYS', 'NEVER'])
      .meta({
        description:
          '<p>Specifies when the fragment start timestamps should be included in the HLS media playlist. Typically, media players report the playhead position as a time relative to the start of the first fragment in the playback session. However, when the start timestamps are included in the HLS media playlist, some media players might report the current playhead as an absolute time based on the fragment timestamps. This can be useful for creating a playback experience that shows viewers the wall-clock time of the media.</p> <p>The default is <code>NEVER</code>. When <a>HLSFragmentSelector</a> is <code>SERVER_TIMESTAMP</code>, the timestamps will be the server start timestamps. Similarly, when <a>HLSFragmentSelector</a> is <code>PRODUCER_TIMESTAMP</code>, the timestamps will be the producer start timestamps. </p>',
      })
      .exactOptional(),
    Expires: z
      .int()
      .min(300)
      .max(43200)
      .meta({
        description:
          '<p>The time in seconds until the requested session expires. This value can be between 300 (5 minutes) and 43200 (12 hours).</p> <p>When a session expires, no new calls to <code>GetHLSMasterPlaylist</code>, <code>GetHLSMediaPlaylist</code>, <code>GetMP4InitFragment</code>, <code>GetMP4MediaFragment</code>, or <code>GetTSFragment</code> can be made for that session.</p> <p>The default is 300 (5 minutes).</p>',
      })
      .exactOptional(),
    MaxMediaPlaylistFragmentResults: z
      .int()
      .min(1)
      .max(5000)
      .meta({
        description:
          '<p>The maximum number of fragments that are returned in the HLS media playlists.</p> <p>When the <code>PlaybackMode</code> is <code>LIVE</code>, the most recent fragments are returned up to this value. When the <code>PlaybackMode</code> is <code>ON_DEMAND</code>, the oldest fragments are returned, up to this maximum number.</p> <p>When there are a higher number of fragments available in a live HLS media playlist, video players often buffer content before starting playback. Increasing the buffer size increases the playback latency, but it decreases the likelihood that rebuffering will occur during playback. We recommend that a live HLS media playlist have a minimum of 3 fragments and a maximum of 10 fragments.</p> <p>The default is 5 fragments if <code>PlaybackMode</code> is <code>LIVE</code> or <code>LIVE_REPLAY</code>, and 1,000 if <code>PlaybackMode</code> is <code>ON_DEMAND</code>. </p> <p>The maximum value of 5,000 fragments corresponds to more than 80 minutes of video on streams with 1-second fragments, and more than 13 hours of video on streams with 10-second fragments.</p>',
      })
      .exactOptional(),
  }),
  response: GetHLSStreamingSessionURLOutputSchema,
})

export const postGetImagesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    ImageSelectorType: z
      .enum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'])
      .meta({
        description:
          'The origin of the Server or Producer timestamps to use to generate the images.',
      }),
    StartTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The starting point from which the images should be generated. This <code>StartTimestamp</code> must be within an inclusive range of timestamps for an image to be returned.',
      }),
    EndTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end timestamp for the range of images to be generated.' }),
    SamplingInterval: z
      .int()
      .min(3000)
      .max(20000)
      .meta({
        description:
          '<p>The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 3000 ms. If the timestamp range is less than the sampling interval, the Image from the <code>startTimestamp</code> will be returned if available. </p> <note> <p>The minimum value of 3000 ms is a soft limit. If needed, a lower sampling frequency can be requested.</p> </note>',
      }),
    Format: z
      .enum(['JPEG', 'PNG'])
      .meta({ description: 'The format that will be used to encode the image.' }),
    FormatConfig: z
      .record(z.string(), FormatConfigValueSchema)
      .meta({
        description:
          'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
      })
      .exactOptional(),
    WidthPixels: z
      .int()
      .min(1)
      .max(3840)
      .meta({
        description:
          'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided or if only the <code>HeightPixels</code> is provided, a <code>ValidationException</code> will be thrown. If neither parameter is provided, the original image size from the stream will be returned.',
      })
      .exactOptional(),
    HeightPixels: z
      .int()
      .min(1)
      .max(2160)
      .meta({
        description:
          'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>The maximum number of images to be returned by the API. </p> <note> <p>The default limit is 100 images per API response. The additional results will be paginated. </p> </note>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/[a-zA-Z0-9+\/]+={0,2}/)
      .min(1)
      .max(4096)
      .meta({
        description:
          'A token that specifies where to start paginating the next set of Images. This is the <code>GetImages:NextToken</code> from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: GetImagesOutputSchema,
})

export const postGetMediaForFragmentListHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
      })
      .exactOptional(),
    Fragments: z
      .array(FragmentNumberStringSchema)
      .min(1)
      .max(1000)
      .meta({
        description:
          'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
      }),
  }),
  response: GetMediaForFragmentListOutputSchema,
})

export const postListFragmentsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamARN</code> parameter.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamName</code> parameter.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The total number of fragments to return. If the total number of fragments available is more than the value specified in <code>max-results</code>, then a <a>ListFragmentsOutput$NextToken</a> is provided in the output that you can use to resume pagination.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/[a-zA-Z0-9+\/]+={0,2}/)
      .min(1)
      .max(4096)
      .meta({
        description:
          'A token to specify where to start paginating. This is the <a>ListFragmentsOutput$NextToken</a> from a previously truncated response.',
      })
      .exactOptional(),
    FragmentSelector: z
      .object({
        FragmentSelectorType: z
          .intersection(
            FragmentSelectorTypeSchema,
            z
              .any()
              .meta({ description: 'The origin of the timestamps to use (Server or Producer).' }),
          )
          .exactOptional(),
        TimestampRange: z
          .intersection(
            TimestampRangeSchema,
            z.any().meta({ description: 'The range of timestamps to return.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Only fragments with a start timestamp greater than or equal to the given start time and less than or equal to the end time are returned. For example, if a stream contains fragments with the following start timestamps: </p> <ul> <li> <p>00:00:00</p> </li> <li> <p>00:00:02</p> </li> <li> <p>00:00:04</p> </li> <li> <p>00:00:06</p> </li> </ul> <p> A fragment selector range with a start time of 00:00:01 and end time of 00:00:04 would return the fragments with start times of 00:00:02 and 00:00:04. </p>',
      })
      .exactOptional(),
  }),
  response: ListFragmentsOutputSchema,
})
