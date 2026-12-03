import { t, type UnwrapSchema } from 'elysia'
import { FragmentNumberStringSchema } from '../../components/schemas'

export const GetmediaforfragmentlistModel = {
  GetMediaForFragmentListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMediaForFragmentListBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
      }),
    ),
    Fragments: t.Array(FragmentNumberStringSchema, {
      minItems: 1,
      maxItems: 1000,
      description:
        'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
    }),
  }),
} as const

export type GetmediaforfragmentlistModel = {
  [k in keyof typeof GetmediaforfragmentlistModel]: UnwrapSchema<
    (typeof GetmediaforfragmentlistModel)[k]
  >
}
