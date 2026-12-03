import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionUpdatetagsforresourceModel = {
  GET_UpdateTagsForResourceQuery: t.Object({
    ResourceArn: t.String(),
    TagsToAdd: t.Optional(t.Array(TagSchema)),
    TagsToRemove: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 128 }))),
    Action: t.Literal('UpdateTagsForResource'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateTagsForResourceQuery: t.Object({
    Action: t.Literal('UpdateTagsForResource'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatetagsforresourceModel = {
  [k in keyof typeof ActionUpdatetagsforresourceModel]: UnwrapSchema<
    (typeof ActionUpdatetagsforresourceModel)[k]
  >
}
