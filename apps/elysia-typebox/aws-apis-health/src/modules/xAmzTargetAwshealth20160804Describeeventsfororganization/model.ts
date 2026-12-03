import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshealth20160804DescribeeventsfororganizationModel = {
  DescribeEventsForOrganizationQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeEventsForOrganizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHealth_20160804.DescribeEventsForOrganization'),
  }),
} as const

export type XAmzTargetAwshealth20160804DescribeeventsfororganizationModel = {
  [k in keyof typeof XAmzTargetAwshealth20160804DescribeeventsfororganizationModel]: UnwrapSchema<
    (typeof XAmzTargetAwshealth20160804DescribeeventsfororganizationModel)[k]
  >
}
