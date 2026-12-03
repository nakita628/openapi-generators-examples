import { t, type UnwrapSchema } from 'elysia'

export const ActionUntagresourceModel = {
  GET_UntagResourceQuery: t.Object({
    ResourceARN: t.String({ minLength: 1, maxLength: 1024 }),
    TagKeys: t.Array(t.String({ minLength: 1, maxLength: 128 })),
    Action: t.Literal('UntagResource'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UntagResourceQuery: t.Object({
    Action: t.Literal('UntagResource'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUntagresourceModel = {
  [k in keyof typeof ActionUntagresourceModel]: UnwrapSchema<(typeof ActionUntagresourceModel)[k]>
}
