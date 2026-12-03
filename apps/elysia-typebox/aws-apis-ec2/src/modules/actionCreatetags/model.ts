import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatetagsModel = {
  GET_CreateTagsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ResourceId: t.Array(t.String()),
    Tag: t.Array(t.Intersect([TagSchema, t.Unknown()])),
    Action: t.Literal('CreateTags'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTagsQuery: t.Object({
    Action: t.Literal('CreateTags'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetagsModel = {
  [k in keyof typeof ActionCreatetagsModel]: UnwrapSchema<(typeof ActionCreatetagsModel)[k]>
}
