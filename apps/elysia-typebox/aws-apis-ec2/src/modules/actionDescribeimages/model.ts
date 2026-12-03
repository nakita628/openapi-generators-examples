import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeimagesModel = {
  GET_DescribeImagesQuery: t.Object({
    ExecutableBy: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    ImageId: t.Optional(t.Array(t.String())),
    Owner: t.Optional(t.Array(t.String())),
    IncludeDeprecated: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeImages'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeImagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeImagesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeImages'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeImagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeimagesModel = {
  [k in keyof typeof ActionDescribeimagesModel]: UnwrapSchema<(typeof ActionDescribeimagesModel)[k]>
}
