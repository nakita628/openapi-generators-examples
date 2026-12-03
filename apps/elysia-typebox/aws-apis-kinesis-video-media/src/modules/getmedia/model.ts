import { t, type UnwrapSchema } from 'elysia'
import {
  ContinuationTokenSchema,
  FragmentNumberStringSchema,
  StartSelectorTypeSchema,
  TimestampSchema,
} from '../../components/schemas'

export const GetmediaModel = {
  GetMediaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMediaBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          "The Kinesis video stream name from where you want to get the media content. If you don't specify the <code>streamName</code>, you must specify the <code>streamARN</code>.",
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          "The ARN of the stream from where you want to get the media content. If you don't specify the <code>streamARN</code>, you must specify the <code>streamName</code>.",
      }),
    ),
    StartSelector: t.Object(
      {
        StartSelectorType: t.Optional(t.Intersect([StartSelectorTypeSchema, t.Unknown()])),
        AfterFragmentNumber: t.Optional(t.Intersect([FragmentNumberStringSchema, t.Unknown()])),
        StartTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        ContinuationToken: t.Optional(t.Intersect([ContinuationTokenSchema, t.Unknown()])),
      },
      {
        description:
          "<p>Identifies the chunk on the Kinesis video stream where you want the <code>GetMedia</code> API to start returning media data. You have the following options to identify the starting chunk: </p> <ul> <li> <p>Choose the latest (or oldest) chunk.</p> </li> <li> <p>Identify a specific chunk. You can identify a specific chunk either by providing a fragment number or timestamp (server or producer). </p> </li> <li> <p>Each chunk's metadata includes a continuation token as a Matroska (MKV) tag (<code>AWS_KINESISVIDEO_CONTINUATION_TOKEN</code>). If your previous <code>GetMedia</code> request terminated, you can use this tag value in your next <code>GetMedia</code> request. The API then starts returning chunks starting where the last API ended.</p> </li> </ul>",
      },
    ),
  }),
} as const

export type GetmediaModel = {
  [k in keyof typeof GetmediaModel]: UnwrapSchema<(typeof GetmediaModel)[k]>
}
