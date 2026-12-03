import { t, type UnwrapSchema } from 'elysia'

export const ListtagsforstreamModel = {
  ListTagsForStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForStreamBody: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9+/=]*',
        minLength: 0,
        maxLength: 512,
        description:
          'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description: 'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
      }),
    ),
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description: 'The name of the stream that you want to list tags for.',
      }),
    ),
  }),
} as const

export type ListtagsforstreamModel = {
  [k in keyof typeof ListtagsforstreamModel]: UnwrapSchema<(typeof ListtagsforstreamModel)[k]>
}
