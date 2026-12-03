import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateorupdatetagsModel = {
  GET_CreateOrUpdateTagsQuery: t.Object({
    Tags: t.Array(TagSchema),
    Action: t.Literal('CreateOrUpdateTags'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_CreateOrUpdateTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateOrUpdateTagsQuery: t.Object({
    Action: t.Literal('CreateOrUpdateTags'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_CreateOrUpdateTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateorupdatetagsModel = {
  [k in keyof typeof ActionCreateorupdatetagsModel]: UnwrapSchema<
    (typeof ActionCreateorupdatetagsModel)[k]
  >
}
