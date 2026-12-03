import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondmsv20160101DescribereplicationtaskindividualassessmentsModel = {
  DescribeReplicationTaskIndividualAssessmentsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeReplicationTaskIndividualAssessmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'),
  }),
} as const

export type XAmzTargetAmazondmsv20160101DescribereplicationtaskindividualassessmentsModel = {
  [
    k in keyof typeof XAmzTargetAmazondmsv20160101DescribereplicationtaskindividualassessmentsModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAmazondmsv20160101DescribereplicationtaskindividualassessmentsModel)[k]
  >
}
