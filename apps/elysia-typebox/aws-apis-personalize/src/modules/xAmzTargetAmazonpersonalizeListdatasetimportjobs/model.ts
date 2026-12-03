import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeListdatasetimportjobsModel = {
  ListDatasetImportJobsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListDatasetImportJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.ListDatasetImportJobs'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeListdatasetimportjobsModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeListdatasetimportjobsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeListdatasetimportjobsModel)[k]
  >
}
