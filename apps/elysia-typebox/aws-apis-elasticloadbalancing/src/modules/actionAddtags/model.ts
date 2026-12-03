import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionAddtagsModel = {
  GET_AddTagsQuery: t.Object({
    LoadBalancerNames: t.Array(t.String()),
    Tags: t.Array(TagSchema, { minItems: 1 }),
    Action: t.Literal('AddTags'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_AddTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AddTagsQuery: t.Object({ Action: t.Literal('AddTags'), Version: t.Literal('2012-06-01') }),
  POST_AddTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAddtagsModel = {
  [k in keyof typeof ActionAddtagsModel]: UnwrapSchema<(typeof ActionAddtagsModel)[k]>
}
