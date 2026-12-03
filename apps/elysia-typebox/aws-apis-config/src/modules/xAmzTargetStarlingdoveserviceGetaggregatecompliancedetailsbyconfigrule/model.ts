import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigruleModel = {
  GetAggregateComplianceDetailsByConfigRuleQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetAggregateComplianceDetailsByConfigRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.GetAggregateComplianceDetailsByConfigRule'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigruleModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigruleModel
  ]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigruleModel)[k]
  >
}
