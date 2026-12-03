import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrulesModel = {
  DescribeAggregateComplianceByConfigRulesQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeAggregateComplianceByConfigRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DescribeAggregateComplianceByConfigRules'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrulesModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrulesModel
  ]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrulesModel)[k]
  >
}
