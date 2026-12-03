import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshealth20160804DescribehealthservicestatusfororganizationModel = {
  DescribeHealthServiceStatusForOrganizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHealth_20160804.DescribeHealthServiceStatusForOrganization'),
  }),
} as const

export type XAmzTargetAwshealth20160804DescribehealthservicestatusfororganizationModel = {
  [
    k in keyof typeof XAmzTargetAwshealth20160804DescribehealthservicestatusfororganizationModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwshealth20160804DescribehealthservicestatusfororganizationModel)[k]
  >
}
