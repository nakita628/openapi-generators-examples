import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDescribecompliancebyconfigruleModel = {
  DescribeComplianceByConfigRuleQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  DescribeComplianceByConfigRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DescribeComplianceByConfigRule'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDescribecompliancebyconfigruleModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceDescribecompliancebyconfigruleModel
  ]: UnwrapSchema<(typeof XAmzTargetStarlingdoveserviceDescribecompliancebyconfigruleModel)[k]>
}
