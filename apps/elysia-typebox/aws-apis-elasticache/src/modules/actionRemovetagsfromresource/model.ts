import { t, type UnwrapSchema } from 'elysia'

export const ActionRemovetagsfromresourceModel = {
  GET_RemoveTagsFromResourceQuery: t.Object({
    ResourceName: t.String(),
    TagKeys: t.Array(t.String()),
    Action: t.Literal('RemoveTagsFromResource'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_RemoveTagsFromResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveTagsFromResourceQuery: t.Object({
    Action: t.Literal('RemoveTagsFromResource'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_RemoveTagsFromResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemovetagsfromresourceModel = {
  [k in keyof typeof ActionRemovetagsfromresourceModel]: UnwrapSchema<
    (typeof ActionRemovetagsfromresourceModel)[k]
  >
}
