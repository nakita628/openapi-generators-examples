import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribetagsModel = {
  GET_DescribeTagsQuery: t.Object({
    LoadBalancerNames: t.Array(t.String(), { minItems: 1, maxItems: 20 }),
    Action: t.Literal('DescribeTags'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DescribeTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTagsQuery: t.Object({
    Action: t.Literal('DescribeTags'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DescribeTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetagsModel = {
  [k in keyof typeof ActionDescribetagsModel]: UnwrapSchema<(typeof ActionDescribetagsModel)[k]>
}
