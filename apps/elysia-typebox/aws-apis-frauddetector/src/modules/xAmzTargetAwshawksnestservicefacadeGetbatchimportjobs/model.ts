import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshawksnestservicefacadeGetbatchimportjobsModel = {
  GetBatchImportJobsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetBatchImportJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHawksNestServiceFacade.GetBatchImportJobs'),
  }),
} as const

export type XAmzTargetAwshawksnestservicefacadeGetbatchimportjobsModel = {
  [k in keyof typeof XAmzTargetAwshawksnestservicefacadeGetbatchimportjobsModel]: UnwrapSchema<
    (typeof XAmzTargetAwshawksnestservicefacadeGetbatchimportjobsModel)[k]
  >
}
