import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftDescribematchmakingconfigurationsModel = {
  DescribeMatchmakingConfigurationsQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeMatchmakingConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.DescribeMatchmakingConfigurations'),
  }),
} as const

export type XAmzTargetGameliftDescribematchmakingconfigurationsModel = {
  [k in keyof typeof XAmzTargetGameliftDescribematchmakingconfigurationsModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftDescribematchmakingconfigurationsModel)[k]
  >
}
