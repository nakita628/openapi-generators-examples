import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetagsModel = {
  GET_DeleteTagsQuery: t.Object({
    ResourceName: t.String({ maxLength: 2147483647 }),
    TagKeys: t.Array(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DeleteTags'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTagsQuery: t.Object({
    Action: t.Literal('DeleteTags'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetagsModel = {
  [k in keyof typeof ActionDeletetagsModel]: UnwrapSchema<(typeof ActionDeletetagsModel)[k]>
}
