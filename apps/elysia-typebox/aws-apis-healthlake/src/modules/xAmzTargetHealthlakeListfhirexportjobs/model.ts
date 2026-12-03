import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetHealthlakeListfhirexportjobsModel = {
  ListFHIRExportJobsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFHIRExportJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('HealthLake.ListFHIRExportJobs'),
  }),
} as const

export type XAmzTargetHealthlakeListfhirexportjobsModel = {
  [k in keyof typeof XAmzTargetHealthlakeListfhirexportjobsModel]: UnwrapSchema<
    (typeof XAmzTargetHealthlakeListfhirexportjobsModel)[k]
  >
}
