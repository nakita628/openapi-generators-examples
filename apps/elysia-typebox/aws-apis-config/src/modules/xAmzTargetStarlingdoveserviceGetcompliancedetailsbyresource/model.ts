import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceGetcompliancedetailsbyresourceModel = {
  GetComplianceDetailsByResourceQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetComplianceDetailsByResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.GetComplianceDetailsByResource'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceGetcompliancedetailsbyresourceModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceGetcompliancedetailsbyresourceModel
  ]: UnwrapSchema<(typeof XAmzTargetStarlingdoveserviceGetcompliancedetailsbyresourceModel)[k]>
}
