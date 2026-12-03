import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribekeypairsModel = {
  GET_DescribeKeyPairsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    KeyName: t.Optional(t.Array(t.String())),
    KeyPairId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    IncludePublicKey: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeKeyPairs'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeKeyPairsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeKeyPairsQuery: t.Object({
    Action: t.Literal('DescribeKeyPairs'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeKeyPairsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribekeypairsModel = {
  [k in keyof typeof ActionDescribekeypairsModel]: UnwrapSchema<
    (typeof ActionDescribekeypairsModel)[k]
  >
}
