import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftDescribegamesessiondetailsModel = {
  DescribeGameSessionDetailsQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeGameSessionDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.DescribeGameSessionDetails'),
  }),
} as const

export type XAmzTargetGameliftDescribegamesessiondetailsModel = {
  [k in keyof typeof XAmzTargetGameliftDescribegamesessiondetailsModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftDescribegamesessiondetailsModel)[k]
  >
}
