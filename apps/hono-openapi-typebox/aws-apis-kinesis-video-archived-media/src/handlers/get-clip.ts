import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetClipOutputSchema,
  ClipFragmentSelectorTypeSchema,
  ClipTimestampRangeSchema,
  ResourceNotFoundExceptionSchema,
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  UnsupportedStreamMediaTypeExceptionSchema,
  MissingCodecPrivateDataExceptionSchema,
  InvalidCodecPrivateDataExceptionSchema,
  InvalidMediaFrameExceptionSchema,
  NoDataRetentionExceptionSchema,
} from '../components'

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

export const getClipHandler = new Hono().post(
  '/getClip',
  describeRoute({
    operationId: 'GetClip',
    description:
      '<p>Downloads an MP4 file (clip) containing the archived, on-demand media from the specified video stream over the specified time range. </p> <p>Both the StreamName and the StreamARN parameters are optional, but you must specify either the StreamName or the StreamARN when invoking this API operation. </p> <p>As a prerequisite to using GetCLip API, you must obtain an endpoint using <code>GetDataEndpoint</code>, specifying GET_CLIP for<code/> the <code>APIName</code> parameter. </p> <p>An Amazon Kinesis video stream has the following requirements for providing data through MP4:</p> <ul> <li> <p>The media must contain h.264 or h.265 encoded video and, optionally, AAC or G.711 encoded audio. Specifically, the codec ID of track 1 should be <code>V_MPEG/ISO/AVC</code> (for h.264) or V_MPEGH/ISO/HEVC (for H.265). Optionally, the codec ID of track 2 should be <code>A_AAC</code> (for AAC) or A_MS/ACM (for G.711).</p> </li> <li> <p>Data retention must be greater than 0.</p> </li> <li> <p>The video track of each fragment must contain codec private data in the Advanced Video Coding (AVC) for H.264 format and HEVC for H.265 format. For more information, see <a href="https://www.iso.org/standard/55980.html">MPEG-4 specification ISO/IEC 14496-15</a>. For information about adapting stream data to a given format, see <a href="http://docs.aws.amazon.com/kinesisvideostreams/latest/dg/producer-reference-nal.html">NAL Adaptation Flags</a>.</p> </li> <li> <p>The audio track (if present) of each fragment must contain codec private data in the AAC format (<a href="https://www.iso.org/standard/43345.html">AAC specification ISO/IEC 13818-7</a>) or the <a href="http://www-mmsp.ece.mcgill.ca/Documents/AudioFormats/WAVE/WAVE.html">MS Wave format</a>.</p> </li> </ul> <p>You can monitor the amount of outgoing data by monitoring the <code>GetClip.OutgoingBytes</code> Amazon CloudWatch metric. For information about using CloudWatch to monitor Kinesis Video Streams, see <a href="http://docs.aws.amazon.com/kinesisvideostreams/latest/dg/monitoring.html">Monitoring Kinesis Video Streams</a>. For pricing information, see <a href="https://aws.amazon.com/kinesis/video-streams/pricing/">Amazon Kinesis Video Streams Pricing</a> and <a href="https://aws.amazon.com/pricing/">AWS Pricing</a>. Charges for outgoing AWS data apply.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetClipOutputSchema)) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedStreamMediaTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedStreamMediaTypeExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'MissingCodecPrivateDataException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MissingCodecPrivateDataExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidCodecPrivateDataException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCodecPrivateDataExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidMediaFrameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidMediaFrameExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'NoDataRetentionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoDataRetentionExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        StreamName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_.-]+',
            minLength: 1,
            maxLength: 256,
            description:
              '<p>The name of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
          }),
        ),
        StreamARN: Type.Optional(
          Type.String({
            pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
            minLength: 1,
            maxLength: 1024,
            description:
              '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
          }),
        ),
        ClipFragmentSelector: Type.Object(
          {
            FragmentSelectorType: Type.Optional(
              Type.Intersect([
                ClipFragmentSelectorTypeSchema,
                Type.Any({
                  description: 'The origin of the timestamps to use (Server or Producer).',
                }),
              ]),
            ),
            TimestampRange: Type.Optional(
              Type.Intersect([
                ClipTimestampRangeSchema,
                Type.Any({ description: 'The range of timestamps to return.' }),
              ]),
            ),
          },
          {
            description:
              '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
          },
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
