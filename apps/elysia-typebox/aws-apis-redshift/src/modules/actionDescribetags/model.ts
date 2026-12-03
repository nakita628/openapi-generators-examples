import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribetagsModel = {
  GET_DescribeTagsQuery: t.Object({
    ResourceName: t.Optional(t.String({ maxLength: 2147483647 })),
    ResourceType: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    TagKeys: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    TagValues: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Action: t.Literal('DescribeTags'),
    Version: t.Literal('2012-12-01'),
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
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeTags'),
    Version: t.Literal('2012-12-01'),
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
