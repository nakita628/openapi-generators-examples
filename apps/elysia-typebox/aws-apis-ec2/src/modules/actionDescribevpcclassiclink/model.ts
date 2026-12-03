import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribevpcclassiclinkModel = {
  GET_DescribeVpcClassicLinkQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    VpcId: t.Optional(t.Array(t.String())),
    Action: t.Literal('DescribeVpcClassicLink'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVpcClassicLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVpcClassicLinkQuery: t.Object({
    Action: t.Literal('DescribeVpcClassicLink'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVpcClassicLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevpcclassiclinkModel = {
  [k in keyof typeof ActionDescribevpcclassiclinkModel]: UnwrapSchema<
    (typeof ActionDescribevpcclassiclinkModel)[k]
  >
}
