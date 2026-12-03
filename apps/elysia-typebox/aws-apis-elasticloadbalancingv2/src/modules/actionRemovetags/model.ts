import { t, type UnwrapSchema } from 'elysia'

export const ActionRemovetagsModel = {
  GET_RemoveTagsQuery: t.Object({
    ResourceArns: t.Array(t.String()),
    TagKeys: t.Array(
      t.String({ pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$', minLength: 1, maxLength: 128 }),
    ),
    Action: t.Literal('RemoveTags'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_RemoveTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveTagsQuery: t.Object({
    Action: t.Literal('RemoveTags'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_RemoveTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemovetagsModel = {
  [k in keyof typeof ActionRemovetagsModel]: UnwrapSchema<(typeof ActionRemovetagsModel)[k]>
}
