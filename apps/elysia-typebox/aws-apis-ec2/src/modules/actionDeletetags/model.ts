import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionDeletetagsModel = {
  GET_DeleteTagsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ResourceId: t.Array(t.String()),
    Tag: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('DeleteTags'),
    Version: t.Literal('2016-11-15'),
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
    Version: t.Literal('2016-11-15'),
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
