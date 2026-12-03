import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionTagresourceModel = {
  GET_TagResourceQuery: t.Object({
    ResourceArn: t.String({ minLength: 1, maxLength: 1011 }),
    Tags: t.Array(TagSchema),
    Action: t.Literal('TagResource'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TagResourceQuery: t.Object({
    Action: t.Literal('TagResource'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTagresourceModel = {
  [k in keyof typeof ActionTagresourceModel]: UnwrapSchema<(typeof ActionTagresourceModel)[k]>
}
