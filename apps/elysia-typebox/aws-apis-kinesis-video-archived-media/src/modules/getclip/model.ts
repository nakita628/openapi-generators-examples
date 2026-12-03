import { t, type UnwrapSchema } from 'elysia'
import { ClipFragmentSelectorTypeSchema, ClipTimestampRangeSchema } from '../../components/schemas'

export const GetclipModel = {
  GetClipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetClipBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          '<p>The name of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
      }),
    ),
    ClipFragmentSelector: t.Object(
      {
        FragmentSelectorType: t.Optional(
          t.Intersect([ClipFragmentSelectorTypeSchema, t.Unknown()]),
        ),
        TimestampRange: t.Optional(t.Intersect([ClipTimestampRangeSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
      },
    ),
  }),
} as const

export type GetclipModel = {
  [k in keyof typeof GetclipModel]: UnwrapSchema<(typeof GetclipModel)[k]>
}
