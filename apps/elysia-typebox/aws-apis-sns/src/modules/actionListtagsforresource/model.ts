import { t, type UnwrapSchema } from 'elysia'

export const ActionListtagsforresourceModel = {
  GET_ListTagsForResourceQuery: t.Object({
    ResourceArn: t.String({ minLength: 1, maxLength: 1011 }),
    Action: t.Literal('ListTagsForResource'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListTagsForResourceQuery: t.Object({
    Action: t.Literal('ListTagsForResource'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListtagsforresourceModel = {
  [k in keyof typeof ActionListtagsforresourceModel]: UnwrapSchema<
    (typeof ActionListtagsforresourceModel)[k]
  >
}
