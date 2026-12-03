import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonec2containerregistryV20150921DescribepullthroughcacherulesModel = {
  DescribePullThroughCacheRulesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribePullThroughCacheRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules'),
  }),
} as const

export type XAmzTargetAmazonec2containerregistryV20150921DescribepullthroughcacherulesModel = {
  [
    k in keyof typeof XAmzTargetAmazonec2containerregistryV20150921DescribepullthroughcacherulesModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAmazonec2containerregistryV20150921DescribepullthroughcacherulesModel)[k]
  >
}
