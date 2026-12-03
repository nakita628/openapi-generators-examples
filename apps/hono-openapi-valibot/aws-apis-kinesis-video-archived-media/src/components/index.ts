import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PayloadSchema = v.pipe(v.string(), v.metadata({ ref: 'Payload' }))

export type Payload = v.InferOutput<typeof PayloadSchema>

export const GetClipOutputSchema = v.pipe(
  v.partial(
    v.object({
      Payload: v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'Traditional MP4 file that contains the media clip from the specified video stream. The output will contain the first 100 MB or the first 200 fragments from the specified start timestamp. For more information, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/limits.html">Kinesis Video Streams Limits</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetClipOutput' }),
)

export type GetClipOutput = v.InferOutput<typeof GetClipOutputSchema>

export const ClipFragmentSelectorTypeSchema = v.pipe(
  v.picklist(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP']),
  v.metadata({ ref: 'ClipFragmentSelectorType' }),
)

export type ClipFragmentSelectorType = v.InferOutput<typeof ClipFragmentSelectorTypeSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ClipTimestampRangeSchema = v.pipe(
  v.pipe(
    v.object({
      StartTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The starting timestamp in the range of timestamps for which to return fragments. </p> <p>Only fragments that start exactly at or after <code>StartTimestamp</code> are included in the session. Fragments that start before <code>StartTimestamp</code> and continue past it aren't included in the session. If <code>FragmentSelectorType</code> is <code>SERVER_TIMESTAMP</code>, the <code>StartTimestamp</code> must be later than the stream head. </p>",
          ),
        ),
      ]),
      EndTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The end of the timestamp range for the requested media.</p> <p>This value must be within 24 hours of the specified <code>StartTimestamp</code>, and it must be later than the <code>StartTimestamp</code> value. If <code>FragmentSelectorType</code> for the request is <code>SERVER_TIMESTAMP</code>, this value must be in the past. </p> <p>This value is inclusive. The <code>EndTimestamp</code> is compared to the (starting) timestamp of the fragment. Fragments that start before the <code>EndTimestamp</code> value and continue past it are included in the session. </p>',
          ),
        ),
      ]),
    }),
    v.description('The range of timestamps for which to return fragments.'),
  ),
  v.metadata({ ref: 'ClipTimestampRange' }),
)

export type ClipTimestampRange = v.InferOutput<typeof ClipTimestampRangeSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const ClientLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClientLimitExceededException' }),
)

export type ClientLimitExceededException = v.InferOutput<typeof ClientLimitExceededExceptionSchema>

export const NotAuthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NotAuthorizedException' }),
)

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const UnsupportedStreamMediaTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedStreamMediaTypeException' }),
)

export type UnsupportedStreamMediaTypeException = v.InferOutput<
  typeof UnsupportedStreamMediaTypeExceptionSchema
>

export const MissingCodecPrivateDataExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingCodecPrivateDataException' }),
)

export type MissingCodecPrivateDataException = v.InferOutput<
  typeof MissingCodecPrivateDataExceptionSchema
>

export const InvalidCodecPrivateDataExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCodecPrivateDataException' }),
)

export type InvalidCodecPrivateDataException = v.InferOutput<
  typeof InvalidCodecPrivateDataExceptionSchema
>

export const InvalidMediaFrameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMediaFrameException' }),
)

export type InvalidMediaFrameException = v.InferOutput<typeof InvalidMediaFrameExceptionSchema>

export const NoDataRetentionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoDataRetentionException' }),
)

export type NoDataRetentionException = v.InferOutput<typeof NoDataRetentionExceptionSchema>

export const DASHStreamingSessionURLSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DASHStreamingSessionURL' }),
)

export type DASHStreamingSessionURL = v.InferOutput<typeof DASHStreamingSessionURLSchema>

export const GetDASHStreamingSessionURLOutputSchema = v.pipe(
  v.partial(
    v.object({
      DASHStreamingSessionURL: v.intersect([
        DASHStreamingSessionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL (containing the session token) that a media player can use to retrieve the MPEG-DASH manifest.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDASHStreamingSessionURLOutput' }),
)

export type GetDASHStreamingSessionURLOutput = v.InferOutput<
  typeof GetDASHStreamingSessionURLOutputSchema
>

export const DASHFragmentSelectorTypeSchema = v.pipe(
  v.picklist(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP']),
  v.metadata({ ref: 'DASHFragmentSelectorType' }),
)

export type DASHFragmentSelectorType = v.InferOutput<typeof DASHFragmentSelectorTypeSchema>

export const DASHTimestampRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The start of the timestamp range for the requested media.</p> <p>If the <code>DASHTimestampRange</code> value is specified, the <code>StartTimestamp</code> value is required.</p> <p>Only fragments that start exactly at or after <code>StartTimestamp</code> are included in the session. Fragments that start before <code>StartTimestamp</code> and continue past it aren't included in the session. If <code>FragmentSelectorType</code> is <code>SERVER_TIMESTAMP</code>, the <code>StartTimestamp</code> must be later than the stream head. </p>",
            ),
          ),
        ]),
        EndTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The end of the timestamp range for the requested media. This value must be within 24 hours of the specified <code>StartTimestamp</code>, and it must be later than the <code>StartTimestamp</code> value.</p> <p>If <code>FragmentSelectorType</code> for the request is <code>SERVER_TIMESTAMP</code>, this value must be in the past.</p> <p>The <code>EndTimestamp</code> value is required for <code>ON_DEMAND</code> mode, but optional for <code>LIVE_REPLAY</code> mode. If the <code>EndTimestamp</code> is not set for <code>LIVE_REPLAY</code> mode then the session will continue to include newly ingested fragments until the session expires.</p> <note> <p>This value is inclusive. The <code>EndTimestamp</code> is compared to the (starting) timestamp of the fragment. Fragments that start before the <code>EndTimestamp</code> value and continue past it are included in the session.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p> <p>The values in <code>DASHimestampRange</code> are inclusive. Fragments that start exactly at or after the start time are included in the session. Fragments that start before the start time and continue past it are not included in the session.</p>',
    ),
  ),
  v.metadata({ ref: 'DASHTimestampRange' }),
)

export type DASHTimestampRange = v.InferOutput<typeof DASHTimestampRangeSchema>

export const HLSStreamingSessionURLSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HLSStreamingSessionURL' }),
)

export type HLSStreamingSessionURL = v.InferOutput<typeof HLSStreamingSessionURLSchema>

export const GetHLSStreamingSessionURLOutputSchema = v.pipe(
  v.partial(
    v.object({
      HLSStreamingSessionURL: v.intersect([
        HLSStreamingSessionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL (containing the session token) that a media player can use to retrieve the HLS master playlist.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetHLSStreamingSessionURLOutput' }),
)

export type GetHLSStreamingSessionURLOutput = v.InferOutput<
  typeof GetHLSStreamingSessionURLOutputSchema
>

export const HLSFragmentSelectorTypeSchema = v.pipe(
  v.picklist(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP']),
  v.metadata({ ref: 'HLSFragmentSelectorType' }),
)

export type HLSFragmentSelectorType = v.InferOutput<typeof HLSFragmentSelectorTypeSchema>

export const HLSTimestampRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The start of the timestamp range for the requested media.</p> <p>If the <code>HLSTimestampRange</code> value is specified, the <code>StartTimestamp</code> value is required. </p> <p>Only fragments that start exactly at or after <code>StartTimestamp</code> are included in the session. Fragments that start before <code>StartTimestamp</code> and continue past it aren't included in the session. If <code>FragmentSelectorType</code> is <code>SERVER_TIMESTAMP</code>, the <code>StartTimestamp</code> must be later than the stream head. </p>",
            ),
          ),
        ]),
        EndTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The end of the timestamp range for the requested media. This value must be within 24 hours of the specified <code>StartTimestamp</code>, and it must be later than the <code>StartTimestamp</code> value.</p> <p>If <code>FragmentSelectorType</code> for the request is <code>SERVER_TIMESTAMP</code>, this value must be in the past.</p> <p>The <code>EndTimestamp</code> value is required for <code>ON_DEMAND</code> mode, but optional for <code>LIVE_REPLAY</code> mode. If the <code>EndTimestamp</code> is not set for <code>LIVE_REPLAY</code> mode then the session will continue to include newly ingested fragments until the session expires.</p> <note> <p>This value is inclusive. The <code>EndTimestamp</code> is compared to the (starting) timestamp of the fragment. Fragments that start before the <code>EndTimestamp</code> value and continue past it are included in the session.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'HLSTimestampRange' }),
)

export type HLSTimestampRange = v.InferOutput<typeof HLSTimestampRangeSchema>

export const ImageErrorSchema = v.pipe(
  v.picklist(['NO_MEDIA', 'MEDIA_ERROR']),
  v.metadata({ ref: 'ImageError' }),
)

export type ImageError = v.InferOutput<typeof ImageErrorSchema>

export const ImageContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6291456)),
  v.metadata({ ref: 'ImageContent' }),
)

export type ImageContent = v.InferOutput<typeof ImageContentSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimeStamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'An attribute of the <code>Image</code> object that is used to extract an image from the video stream. This field is used to manage gaps on images or to better understand the pagination window.',
            ),
          ),
        ]),
        Error: v.intersect([
          ImageErrorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The error message shown when the image for the provided timestamp was not extracted due to a non-tryable error. An error will be returned if: </p> <ul> <li> <p>There is no media that exists for the specified <code>Timestamp</code>.</p> </li> </ul> <ul> <li> <p>The media for the specified time does not allow an image to be extracted. In this case the media is audio only, or the incorrect media has been ingested.</p> </li> </ul>',
            ),
          ),
        ]),
        ImageContent: v.intersect([
          ImageContentSchema,
          v.pipe(
            v.any(),
            v.description('An attribute of the <code>Image</code> object that is Base64 encoded.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure that contains the <code>Timestamp</code>, <code>Error</code>, and <code>ImageContent</code>.',
    ),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImagesSchema = v.pipe(v.array(ImageSchema), v.metadata({ ref: 'Images' }))

export type Images = v.InferOutput<typeof ImagesSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/]+={0,2}/), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetImagesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Images: v.intersect([
        ImagesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of images generated from the video stream. If there is no media available for the given timestamp, the <code>NO_MEDIA</code> error will be listed in the output. If an error occurs while the image is being generated, the <code>MEDIA_ERROR</code> will be listed in the output as the cause of the missing image. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The encrypted token that was used in the request to get more images.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetImagesOutput' }),
)

export type GetImagesOutput = v.InferOutput<typeof GetImagesOutputSchema>

export const FormatConfigValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z_0-9]+/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'FormatConfigValue' }),
)

export type FormatConfigValue = v.InferOutput<typeof FormatConfigValueSchema>

export const GetMediaForFragmentListOutputSchema = v.pipe(
  v.partial(
    v.object({
      Payload: v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The payload that Kinesis Video Streams returns is a sequence of chunks from the specified stream. For information about the chunks, see <a href="http://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_dataplane_PutMedia.html">PutMedia</a>. The chunks that Kinesis Video Streams returns in the <code>GetMediaForFragmentList</code> call also include the following additional Matroska (MKV) tags: </p> <ul> <li> <p>AWS_KINESISVIDEO_FRAGMENT_NUMBER - Fragment number returned in the chunk.</p> </li> <li> <p>AWS_KINESISVIDEO_SERVER_SIDE_TIMESTAMP - Server-side timestamp of the fragment.</p> </li> <li> <p>AWS_KINESISVIDEO_PRODUCER_SIDE_TIMESTAMP - Producer-side timestamp of the fragment.</p> </li> </ul> <p>The following tags will be included if an exception occurs:</p> <ul> <li> <p>AWS_KINESISVIDEO_FRAGMENT_NUMBER - The number of the fragment that threw the exception</p> </li> <li> <p>AWS_KINESISVIDEO_EXCEPTION_ERROR_CODE - The integer code of the exception</p> </li> <li> <p>AWS_KINESISVIDEO_EXCEPTION_MESSAGE - A text description of the exception</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMediaForFragmentListOutput' }),
)

export type GetMediaForFragmentListOutput = v.InferOutput<
  typeof GetMediaForFragmentListOutputSchema
>

export const FragmentNumberStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'FragmentNumberString' }),
)

export type FragmentNumberString = v.InferOutput<typeof FragmentNumberStringSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const FragmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FragmentNumber: v.intersect([
          FragmentNumberStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier of the fragment. This value monotonically increases based on the ingestion order.',
            ),
          ),
        ]),
        FragmentSizeInBytes: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total fragment size, including information about the fragment and contained media data.',
            ),
          ),
        ]),
        ProducerTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp from the producer corresponding to the fragment.'),
          ),
        ]),
        ServerTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp from the AWS server corresponding to the fragment.'),
          ),
        ]),
        FragmentLengthInMilliseconds: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The playback duration or other time value associated with the fragment.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a segment of video or other time-delimited data.'),
  ),
  v.metadata({ ref: 'Fragment' }),
)

export type Fragment = v.InferOutput<typeof FragmentSchema>

export const FragmentListSchema = v.pipe(
  v.array(FragmentSchema),
  v.metadata({ ref: 'FragmentList' }),
)

export type FragmentList = v.InferOutput<typeof FragmentListSchema>

export const ListFragmentsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Fragments: v.intersect([
        FragmentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of archived <a>Fragment</a> objects from the stream that meet the selector criteria. Results are in no specific order, even across pages.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the returned list is truncated, the operation returns this token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFragmentsOutput' }),
)

export type ListFragmentsOutput = v.InferOutput<typeof ListFragmentsOutputSchema>

export const FragmentSelectorTypeSchema = v.pipe(
  v.picklist(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP']),
  v.metadata({ ref: 'FragmentSelectorType' }),
)

export type FragmentSelectorType = v.InferOutput<typeof FragmentSelectorTypeSchema>

export const TimestampRangeSchema = v.pipe(
  v.pipe(
    v.object({
      StartTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting timestamp in the range of timestamps for which to return fragments.',
          ),
        ),
      ]),
      EndTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ending timestamp in the range of timestamps for which to return fragments.',
          ),
        ),
      ]),
    }),
    v.description('The range of timestamps for which to return fragments.'),
  ),
  v.metadata({ ref: 'TimestampRange' }),
)

export type TimestampRange = v.InferOutput<typeof TimestampRangeSchema>

export const ClipFragmentSelectorSchema = v.pipe(
  v.pipe(
    v.object({
      FragmentSelectorType: v.intersect([
        ClipFragmentSelectorTypeSchema,
        v.pipe(v.any(), v.description('The origin of the timestamps to use (Server or Producer).')),
      ]),
      TimestampRange: v.intersect([
        ClipTimestampRangeSchema,
        v.pipe(v.any(), v.description('The range of timestamps to return.')),
      ]),
    }),
    v.description(
      '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
    ),
  ),
  v.metadata({ ref: 'ClipFragmentSelector' }),
)

export type ClipFragmentSelector = v.InferOutput<typeof ClipFragmentSelectorSchema>

export const ContainerFormatSchema = v.pipe(
  v.picklist(['FRAGMENTED_MP4', 'MPEG_TS']),
  v.metadata({ ref: 'ContainerFormat' }),
)

export type ContainerFormat = v.InferOutput<typeof ContainerFormatSchema>

export const ContentTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\.\-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ContentType' }),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const DASHDisplayFragmentNumberSchema = v.pipe(
  v.picklist(['ALWAYS', 'NEVER']),
  v.metadata({ ref: 'DASHDisplayFragmentNumber' }),
)

export type DASHDisplayFragmentNumber = v.InferOutput<typeof DASHDisplayFragmentNumberSchema>

export const DASHDisplayFragmentTimestampSchema = v.pipe(
  v.picklist(['ALWAYS', 'NEVER']),
  v.metadata({ ref: 'DASHDisplayFragmentTimestamp' }),
)

export type DASHDisplayFragmentTimestamp = v.InferOutput<typeof DASHDisplayFragmentTimestampSchema>

export const DASHFragmentSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FragmentSelectorType: v.intersect([
          DASHFragmentSelectorTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The source of the timestamps for the requested media.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetDASHStreamingSessionURLInput$PlaybackMode</a> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, the first fragment ingested with a producer timestamp within the specified <a>FragmentSelector$TimestampRange</a> is included in the media playlist. In addition, the fragments with producer timestamps within the <code>TimestampRange</code> ingested immediately following the first fragment (up to the <a>GetDASHStreamingSessionURLInput$MaxManifestFragmentResults</a> value) are included. </p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the MPEG-DASH manifest will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetDASHStreamingSessionURLInput$PlaybackMode</a> is <code>LIVE</code>, the producer timestamps are used in the MP4 fragments and for deduplication. But the most recently ingested fragments based on server timestamps are included in the MPEG-DASH manifest. This means that even if fragments ingested in the past have producer timestamps with values now, they are not included in the HLS media playlist.</p> <p>The default is <code>SERVER_TIMESTAMP</code>.</p>',
            ),
          ),
        ]),
        TimestampRange: v.intersect([
          DASHTimestampRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the range of timestamps for the requested media, and the source of the timestamps. ',
    ),
  ),
  v.metadata({ ref: 'DASHFragmentSelector' }),
)

export type DASHFragmentSelector = v.InferOutput<typeof DASHFragmentSelectorSchema>

export const DASHMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)),
  v.metadata({ ref: 'DASHMaxResults' }),
)

export type DASHMaxResults = v.InferOutput<typeof DASHMaxResultsSchema>

export const DASHPlaybackModeSchema = v.pipe(
  v.picklist(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND']),
  v.metadata({ ref: 'DASHPlaybackMode' }),
)

export type DASHPlaybackMode = v.InferOutput<typeof DASHPlaybackModeSchema>

export const ExpiresSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(43200)),
  v.metadata({ ref: 'Expires' }),
)

export type Expires = v.InferOutput<typeof ExpiresSchema>

export const FormatSchema = v.pipe(v.picklist(['JPEG', 'PNG']), v.metadata({ ref: 'Format' }))

export type Format = v.InferOutput<typeof FormatSchema>

export const FormatConfigSchema = v.pipe(
  v.record(v.string(), FormatConfigValueSchema),
  v.metadata({ ref: 'FormatConfig' }),
)

export type FormatConfig = v.InferOutput<typeof FormatConfigSchema>

export const FormatConfigKeySchema = v.pipe(
  v.literal('JPEGQuality'),
  v.metadata({ ref: 'FormatConfigKey' }),
)

export type FormatConfigKey = v.InferOutput<typeof FormatConfigKeySchema>

export const FragmentNumberListSchema = v.pipe(
  v.pipe(v.array(FragmentNumberStringSchema), v.minLength(1), v.maxLength(1000)),
  v.metadata({ ref: 'FragmentNumberList' }),
)

export type FragmentNumberList = v.InferOutput<typeof FragmentNumberListSchema>

export const FragmentSelectorSchema = v.pipe(
  v.pipe(
    v.object({
      FragmentSelectorType: v.intersect([
        FragmentSelectorTypeSchema,
        v.pipe(v.any(), v.description('The origin of the timestamps to use (Server or Producer).')),
      ]),
      TimestampRange: v.intersect([
        TimestampRangeSchema,
        v.pipe(v.any(), v.description('The range of timestamps to return.')),
      ]),
    }),
    v.description(
      '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Only fragments with a start timestamp greater than or equal to the given start time and less than or equal to the end time are returned. For example, if a stream contains fragments with the following start timestamps: </p> <ul> <li> <p>00:00:00</p> </li> <li> <p>00:00:02</p> </li> <li> <p>00:00:04</p> </li> <li> <p>00:00:06</p> </li> </ul> <p> A fragment selector range with a start time of 00:00:01 and end time of 00:00:04 would return the fragments with start times of 00:00:02 and 00:00:04. </p>',
    ),
  ),
  v.metadata({ ref: 'FragmentSelector' }),
)

export type FragmentSelector = v.InferOutput<typeof FragmentSelectorSchema>

export const StreamNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'StreamName' }),
)

export type StreamName = v.InferOutput<typeof StreamNameSchema>

export const ResourceARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const GetClipInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
          ),
        ),
      ]),
    ),
    ClipFragmentSelector: v.intersect([
      ClipFragmentSelectorSchema,
      v.pipe(
        v.any(),
        v.description('The time range of the requested clip and the source of the timestamps.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetClipInput' }),
)

export type GetClipInput = v.InferOutput<typeof GetClipInputSchema>

export const GetDASHStreamingSessionURLInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the stream for which to retrieve the MPEG-DASH manifest URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the MPEG-DASH manifest URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
          ),
        ),
      ]),
      PlaybackMode: v.intersect([
        DASHPlaybackModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to retrieve live, live replay, or archived, on-demand data.</p> <p>Features of the three types of sessions include the following:</p> <ul> <li> <p> <b> <code>LIVE</code> </b>: For sessions of this type, the MPEG-DASH manifest is continually updated with the latest fragments as they become available. We recommend that the media player retrieve a new manifest on a one-second interval. When this type of session is played in a media player, the user interface typically displays a "live" notification, with no scrubber control for choosing the position in the playback window to display.</p> <note> <p>In <code>LIVE</code> mode, the newest available fragments are included in an MPEG-DASH manifest, even if there is a gap between fragments (that is, if a fragment is missing). A gap like this might cause a media player to halt or cause a jump in playback. In this mode, fragments are not added to the MPEG-DASH manifest if they are older than the newest fragment in the playlist. If the missing fragment becomes available after a subsequent fragment is added to the manifest, the older fragment is not added, and the gap is not filled.</p> </note> </li> <li> <p> <b> <code>LIVE_REPLAY</code> </b>: For sessions of this type, the MPEG-DASH manifest is updated similarly to how it is updated for <code>LIVE</code> mode except that it starts by including fragments from a given start time. Instead of fragments being added as they are ingested, fragments are added as the duration of the next fragment elapses. For example, if the fragments in the session are two seconds long, then a new fragment is added to the manifest every two seconds. This mode is useful to be able to start playback from when an event is detected and continue live streaming media that has not yet been ingested as of the time of the session creation. This mode is also useful to stream previously archived media without being limited by the 1,000 fragment limit in the <code>ON_DEMAND</code> mode. </p> </li> <li> <p> <b> <code>ON_DEMAND</code> </b>: For sessions of this type, the MPEG-DASH manifest contains all the fragments for the session, up to the number that is specified in <code>MaxManifestFragmentResults</code>. The manifest must be retrieved only once for each session. When this type of session is played in a media player, the user interface typically displays a scrubber control for choosing the position in the playback window to display.</p> </li> </ul> <p>In all playback modes, if <code>FragmentSelectorType</code> is <code>PRODUCER_TIMESTAMP</code>, and if there are multiple fragments with the same start timestamp, the fragment that has the larger fragment number (that is, the newer fragment) is included in the MPEG-DASH manifest. The other fragments are not included. Fragments that have different timestamps but have overlapping durations are still included in the MPEG-DASH manifest. This can lead to unexpected behavior in the media player.</p> <p>The default is <code>LIVE</code>.</p>',
          ),
        ),
      ]),
      DisplayFragmentTimestamp: v.intersect([
        DASHDisplayFragmentTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Per the MPEG-DASH specification, the wall-clock time of fragments in the manifest file can be derived using attributes in the manifest itself. However, typically, MPEG-DASH compatible media players do not properly handle gaps in the media timeline. Kinesis Video Streams adjusts the media timeline in the manifest file to enable playback of media with discontinuities. Therefore, the wall-clock time derived from the manifest file may be inaccurate. If DisplayFragmentTimestamp is set to <code>ALWAYS</code>, the accurate fragment timestamp is added to each S element in the manifest file with the attribute name “kvs:ts”. A custom MPEG-DASH media player is necessary to leverage this custom attribute.</p> <p>The default value is <code>NEVER</code>. When <a>DASHFragmentSelector</a> is <code>SERVER_TIMESTAMP</code>, the timestamps will be the server start timestamps. Similarly, when <a>DASHFragmentSelector</a> is <code>PRODUCER_TIMESTAMP</code>, the timestamps will be the producer start timestamps. </p>',
          ),
        ),
      ]),
      DisplayFragmentNumber: v.intersect([
        DASHDisplayFragmentNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Fragments are identified in the manifest file based on their sequence number in the session. If DisplayFragmentNumber is set to <code>ALWAYS</code>, the Kinesis Video Streams fragment number is added to each S element in the manifest file with the attribute name “kvs:fn”. These fragment numbers can be used for logging or for use with other APIs (e.g. <code>GetMedia</code> and <code>GetMediaForFragmentList</code>). A custom MPEG-DASH media player is necessary to leverage these this custom attribute.</p> <p>The default value is <code>NEVER</code>.</p>',
          ),
        ),
      ]),
      DASHFragmentSelector: v.intersect([
        DASHFragmentSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time range of the requested fragment and the source of the timestamps.</p> <p>This parameter is required if <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>. This parameter is optional if PlaybackMode is<code/> <code>LIVE</code>. If <code>PlaybackMode</code> is <code>LIVE</code>, the <code>FragmentSelectorType</code> can be set, but the <code>TimestampRange</code> should not be set. If <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, both <code>FragmentSelectorType</code> and <code>TimestampRange</code> must be set.</p>',
          ),
        ),
      ]),
      Expires: v.intersect([
        ExpiresSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time in seconds until the requested session expires. This value can be between 300 (5 minutes) and 43200 (12 hours).</p> <p>When a session expires, no new calls to <code>GetDashManifest</code>, <code>GetMP4InitFragment</code>, or <code>GetMP4MediaFragment</code> can be made for that session.</p> <p>The default is 300 (5 minutes).</p>',
          ),
        ),
      ]),
      MaxManifestFragmentResults: v.intersect([
        DASHMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of fragments that are returned in the MPEG-DASH manifest.</p> <p>When the <code>PlaybackMode</code> is <code>LIVE</code>, the most recent fragments are returned up to this value. When the <code>PlaybackMode</code> is <code>ON_DEMAND</code>, the oldest fragments are returned, up to this maximum number.</p> <p>When there are a higher number of fragments available in a live MPEG-DASH manifest, video players often buffer content before starting playback. Increasing the buffer size increases the playback latency, but it decreases the likelihood that rebuffering will occur during playback. We recommend that a live MPEG-DASH manifest have a minimum of 3 fragments and a maximum of 10 fragments.</p> <p>The default is 5 fragments if <code>PlaybackMode</code> is <code>LIVE</code> or <code>LIVE_REPLAY</code>, and 1,000 if <code>PlaybackMode</code> is <code>ON_DEMAND</code>. </p> <p>The maximum value of 1,000 fragments corresponds to more than 16 minutes of video on streams with 1-second fragments, and more than 2 1/2 hours of video on streams with 10-second fragments.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDASHStreamingSessionURLInput' }),
)

export type GetDASHStreamingSessionURLInput = v.InferOutput<
  typeof GetDASHStreamingSessionURLInputSchema
>

export const HLSPlaybackModeSchema = v.pipe(
  v.picklist(['LIVE', 'LIVE_REPLAY', 'ON_DEMAND']),
  v.metadata({ ref: 'HLSPlaybackMode' }),
)

export type HLSPlaybackMode = v.InferOutput<typeof HLSPlaybackModeSchema>

export const HLSFragmentSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FragmentSelectorType: v.intersect([
          HLSFragmentSelectorTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The source of the timestamps for the requested media.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetHLSStreamingSessionURLInput$PlaybackMode</a> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, the first fragment ingested with a producer timestamp within the specified <a>FragmentSelector$TimestampRange</a> is included in the media playlist. In addition, the fragments with producer timestamps within the <code>TimestampRange</code> ingested immediately following the first fragment (up to the <a>GetHLSStreamingSessionURLInput$MaxMediaPlaylistFragmentResults</a> value) are included. </p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the HLS media playlists will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p> <p>When <code>FragmentSelectorType</code> is set to <code>PRODUCER_TIMESTAMP</code> and <a>GetHLSStreamingSessionURLInput$PlaybackMode</a> is <code>LIVE</code>, the producer timestamps are used in the MP4 fragments and for deduplication. But the most recently ingested fragments based on server timestamps are included in the HLS media playlist. This means that even if fragments ingested in the past have producer timestamps with values now, they are not included in the HLS media playlist.</p> <p>The default is <code>SERVER_TIMESTAMP</code>.</p>',
            ),
          ),
        ]),
        TimestampRange: v.intersect([
          HLSTimestampRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The start and end of the timestamp range for the requested media.</p> <p>This value should not be present if <code>PlaybackType</code> is <code>LIVE</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the range of timestamps for the requested media, and the source of the timestamps.',
    ),
  ),
  v.metadata({ ref: 'HLSFragmentSelector' }),
)

export type HLSFragmentSelector = v.InferOutput<typeof HLSFragmentSelectorSchema>

export const HLSDiscontinuityModeSchema = v.pipe(
  v.picklist(['ALWAYS', 'NEVER', 'ON_DISCONTINUITY']),
  v.metadata({ ref: 'HLSDiscontinuityMode' }),
)

export type HLSDiscontinuityMode = v.InferOutput<typeof HLSDiscontinuityModeSchema>

export const HLSDisplayFragmentTimestampSchema = v.pipe(
  v.picklist(['ALWAYS', 'NEVER']),
  v.metadata({ ref: 'HLSDisplayFragmentTimestamp' }),
)

export type HLSDisplayFragmentTimestamp = v.InferOutput<typeof HLSDisplayFragmentTimestampSchema>

export const HLSMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)),
  v.metadata({ ref: 'HLSMaxResults' }),
)

export type HLSMaxResults = v.InferOutput<typeof HLSMaxResultsSchema>

export const GetHLSStreamingSessionURLInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the stream for which to retrieve the HLS master playlist URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the HLS master playlist URL.</p> <p>You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.</p>',
          ),
        ),
      ]),
      PlaybackMode: v.intersect([
        HLSPlaybackModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to retrieve live, live replay, or archived, on-demand data.</p> <p>Features of the three types of sessions include the following:</p> <ul> <li> <p> <b> <code>LIVE</code> </b>: For sessions of this type, the HLS media playlist is continually updated with the latest fragments as they become available. We recommend that the media player retrieve a new playlist on a one-second interval. When this type of session is played in a media player, the user interface typically displays a "live" notification, with no scrubber control for choosing the position in the playback window to display.</p> <note> <p>In <code>LIVE</code> mode, the newest available fragments are included in an HLS media playlist, even if there is a gap between fragments (that is, if a fragment is missing). A gap like this might cause a media player to halt or cause a jump in playback. In this mode, fragments are not added to the HLS media playlist if they are older than the newest fragment in the playlist. If the missing fragment becomes available after a subsequent fragment is added to the playlist, the older fragment is not added, and the gap is not filled.</p> </note> </li> <li> <p> <b> <code>LIVE_REPLAY</code> </b>: For sessions of this type, the HLS media playlist is updated similarly to how it is updated for <code>LIVE</code> mode except that it starts by including fragments from a given start time. Instead of fragments being added as they are ingested, fragments are added as the duration of the next fragment elapses. For example, if the fragments in the session are two seconds long, then a new fragment is added to the media playlist every two seconds. This mode is useful to be able to start playback from when an event is detected and continue live streaming media that has not yet been ingested as of the time of the session creation. This mode is also useful to stream previously archived media without being limited by the 1,000 fragment limit in the <code>ON_DEMAND</code> mode. </p> </li> <li> <p> <b> <code>ON_DEMAND</code> </b>: For sessions of this type, the HLS media playlist contains all the fragments for the session, up to the number that is specified in <code>MaxMediaPlaylistFragmentResults</code>. The playlist must be retrieved only once for each session. When this type of session is played in a media player, the user interface typically displays a scrubber control for choosing the position in the playback window to display.</p> </li> </ul> <p>In all playback modes, if <code>FragmentSelectorType</code> is <code>PRODUCER_TIMESTAMP</code>, and if there are multiple fragments with the same start timestamp, the fragment that has the largest fragment number (that is, the newest fragment) is included in the HLS media playlist. The other fragments are not included. Fragments that have different timestamps but have overlapping durations are still included in the HLS media playlist. This can lead to unexpected behavior in the media player.</p> <p>The default is <code>LIVE</code>.</p>',
          ),
        ),
      ]),
      HLSFragmentSelector: v.intersect([
        HLSFragmentSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time range of the requested fragment and the source of the timestamps.</p> <p>This parameter is required if <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>. This parameter is optional if PlaybackMode is<code/> <code>LIVE</code>. If <code>PlaybackMode</code> is <code>LIVE</code>, the <code>FragmentSelectorType</code> can be set, but the <code>TimestampRange</code> should not be set. If <code>PlaybackMode</code> is <code>ON_DEMAND</code> or <code>LIVE_REPLAY</code>, both <code>FragmentSelectorType</code> and <code>TimestampRange</code> must be set.</p>',
          ),
        ),
      ]),
      ContainerFormat: v.intersect([
        ContainerFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which format should be used for packaging the media. Specifying the <code>FRAGMENTED_MP4</code> container format packages the media into MP4 fragments (fMP4 or CMAF). This is the recommended packaging because there is minimal packaging overhead. The other container format option is <code>MPEG_TS</code>. HLS has supported MPEG TS chunks since it was released and is sometimes the only supported packaging on older HLS players. MPEG TS typically has a 5-25 percent packaging overhead. This means MPEG TS typically requires 5-25 percent more bandwidth and cost than fMP4.</p> <p>The default is <code>FRAGMENTED_MP4</code>.</p>',
          ),
        ),
      ]),
      DiscontinuityMode: v.intersect([
        HLSDiscontinuityModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies when flags marking discontinuities between fragments are added to the media playlists.</p> <p>Media players typically build a timeline of media content to play, based on the timestamps of each fragment. This means that if there is any overlap or gap between fragments (as is typical if <a>HLSFragmentSelector</a> is set to <code>SERVER_TIMESTAMP</code>), the media player timeline will also have small gaps between fragments in some places, and will overwrite frames in other places. Gaps in the media player timeline can cause playback to stall and overlaps can cause playback to be jittery. When there are discontinuity flags between fragments, the media player is expected to reset the timeline, resulting in the next fragment being played immediately after the previous fragment. </p> <p>The following modes are supported:</p> <ul> <li> <p> <code>ALWAYS</code>: a discontinuity marker is placed between every fragment in the HLS media playlist. It is recommended to use a value of <code>ALWAYS</code> if the fragment timestamps are not accurate.</p> </li> <li> <p> <code>NEVER</code>: no discontinuity markers are placed anywhere. It is recommended to use a value of <code>NEVER</code> to ensure the media player timeline most accurately maps to the producer timestamps. </p> </li> <li> <p> <code>ON_DISCONTINUITY</code>: a discontinuity marker is placed between fragments that have a gap or overlap of more than 50 milliseconds. For most playback scenarios, it is recommended to use a value of <code>ON_DISCONTINUITY</code> so that the media player timeline is only reset when there is a significant issue with the media timeline (e.g. a missing fragment).</p> </li> </ul> <p>The default is <code>ALWAYS</code> when <a>HLSFragmentSelector</a> is set to <code>SERVER_TIMESTAMP</code>, and <code>NEVER</code> when it is set to <code>PRODUCER_TIMESTAMP</code>.</p>',
          ),
        ),
      ]),
      DisplayFragmentTimestamp: v.intersect([
        HLSDisplayFragmentTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies when the fragment start timestamps should be included in the HLS media playlist. Typically, media players report the playhead position as a time relative to the start of the first fragment in the playback session. However, when the start timestamps are included in the HLS media playlist, some media players might report the current playhead as an absolute time based on the fragment timestamps. This can be useful for creating a playback experience that shows viewers the wall-clock time of the media.</p> <p>The default is <code>NEVER</code>. When <a>HLSFragmentSelector</a> is <code>SERVER_TIMESTAMP</code>, the timestamps will be the server start timestamps. Similarly, when <a>HLSFragmentSelector</a> is <code>PRODUCER_TIMESTAMP</code>, the timestamps will be the producer start timestamps. </p>',
          ),
        ),
      ]),
      Expires: v.intersect([
        ExpiresSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time in seconds until the requested session expires. This value can be between 300 (5 minutes) and 43200 (12 hours).</p> <p>When a session expires, no new calls to <code>GetHLSMasterPlaylist</code>, <code>GetHLSMediaPlaylist</code>, <code>GetMP4InitFragment</code>, <code>GetMP4MediaFragment</code>, or <code>GetTSFragment</code> can be made for that session.</p> <p>The default is 300 (5 minutes).</p>',
          ),
        ),
      ]),
      MaxMediaPlaylistFragmentResults: v.intersect([
        HLSMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of fragments that are returned in the HLS media playlists.</p> <p>When the <code>PlaybackMode</code> is <code>LIVE</code>, the most recent fragments are returned up to this value. When the <code>PlaybackMode</code> is <code>ON_DEMAND</code>, the oldest fragments are returned, up to this maximum number.</p> <p>When there are a higher number of fragments available in a live HLS media playlist, video players often buffer content before starting playback. Increasing the buffer size increases the playback latency, but it decreases the likelihood that rebuffering will occur during playback. We recommend that a live HLS media playlist have a minimum of 3 fragments and a maximum of 10 fragments.</p> <p>The default is 5 fragments if <code>PlaybackMode</code> is <code>LIVE</code> or <code>LIVE_REPLAY</code>, and 1,000 if <code>PlaybackMode</code> is <code>ON_DEMAND</code>. </p> <p>The maximum value of 5,000 fragments corresponds to more than 80 minutes of video on streams with 1-second fragments, and more than 13 hours of video on streams with 10-second fragments.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetHLSStreamingSessionURLInput' }),
)

export type GetHLSStreamingSessionURLInput = v.InferOutput<
  typeof GetHLSStreamingSessionURLInputSchema
>

export const ImageSelectorTypeSchema = v.pipe(
  v.picklist(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP']),
  v.metadata({ ref: 'ImageSelectorType' }),
)

export type ImageSelectorType = v.InferOutput<typeof ImageSelectorTypeSchema>

export const SamplingIntervalSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(20000)),
  v.metadata({ ref: 'SamplingInterval' }),
)

export type SamplingInterval = v.InferOutput<typeof SamplingIntervalSchema>

export const WidthPixelsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3840)),
  v.metadata({ ref: 'WidthPixels' }),
)

export type WidthPixels = v.InferOutput<typeof WidthPixelsSchema>

export const HeightPixelsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2160)),
  v.metadata({ ref: 'HeightPixels' }),
)

export type HeightPixels = v.InferOutput<typeof HeightPixelsSchema>

export const GetImagesMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'GetImagesMaxResults' }),
)

export type GetImagesMaxResults = v.InferOutput<typeof GetImagesMaxResultsSchema>

export const GetImagesInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
    ),
    ImageSelectorType: v.intersect([
      ImageSelectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The origin of the Server or Producer timestamps to use to generate the images.',
        ),
      ),
    ]),
    StartTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The starting point from which the images should be generated. This <code>StartTimestamp</code> must be within an inclusive range of timestamps for an image to be returned.',
        ),
      ),
    ]),
    EndTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The end timestamp for the range of images to be generated.')),
    ]),
    SamplingInterval: v.intersect([
      SamplingIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 3000 ms. If the timestamp range is less than the sampling interval, the Image from the <code>startTimestamp</code> will be returned if available. </p> <note> <p>The minimum value of 3000 ms is a soft limit. If needed, a lower sampling frequency can be requested.</p> </note>',
        ),
      ),
    ]),
    Format: v.intersect([
      FormatSchema,
      v.pipe(v.any(), v.description('The format that will be used to encode the image.')),
    ]),
    FormatConfig: v.optional(
      v.intersect([
        FormatConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
          ),
        ),
      ]),
    ),
    WidthPixels: v.optional(
      v.intersect([
        WidthPixelsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided or if only the <code>HeightPixels</code> is provided, a <code>ValidationException</code> will be thrown. If neither parameter is provided, the original image size from the stream will be returned.',
          ),
        ),
      ]),
    ),
    HeightPixels: v.optional(
      v.intersect([
        HeightPixelsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        GetImagesMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of images to be returned by the API. </p> <note> <p>The default limit is 100 images per API response. The additional results will be paginated. </p> </note>',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that specifies where to start paginating the next set of Images. This is the <code>GetImages:NextToken</code> from a previously truncated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetImagesInput' }),
)

export type GetImagesInput = v.InferOutput<typeof GetImagesInputSchema>

export const GetMediaForFragmentListInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
          ),
        ),
      ]),
    ),
    Fragments: v.intersect([
      FragmentNumberListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMediaForFragmentListInput' }),
)

export type GetMediaForFragmentListInput = v.InferOutput<typeof GetMediaForFragmentListInputSchema>

export const ListFragmentsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListFragmentsMaxResults' }),
)

export type ListFragmentsMaxResults = v.InferOutput<typeof ListFragmentsMaxResultsSchema>

export const ListFragmentsInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamARN</code> parameter.',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamName</code> parameter.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        ListFragmentsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of fragments to return. If the total number of fragments available is more than the value specified in <code>max-results</code>, then a <a>ListFragmentsOutput$NextToken</a> is provided in the output that you can use to resume pagination.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token to specify where to start paginating. This is the <a>ListFragmentsOutput$NextToken</a> from a previously truncated response.',
          ),
        ),
      ]),
      FragmentSelector: v.intersect([
        FragmentSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the timestamp range and timestamp origin for the range of fragments to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFragmentsInput' }),
)

export type ListFragmentsInput = v.InferOutput<typeof ListFragmentsInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
