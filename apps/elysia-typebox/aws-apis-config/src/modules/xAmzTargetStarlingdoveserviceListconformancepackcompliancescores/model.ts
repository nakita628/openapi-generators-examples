import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceListconformancepackcompliancescoresModel = {
  ListConformancePackComplianceScoresQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListConformancePackComplianceScoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.ListConformancePackComplianceScores'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceListconformancepackcompliancescoresModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceListconformancepackcompliancescoresModel
  ]: UnwrapSchema<(typeof XAmzTargetStarlingdoveserviceListconformancepackcompliancescoresModel)[k]>
}
