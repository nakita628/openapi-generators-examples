import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsorganizationsv20161128DescribecreateaccountstatusModel = {
  DescribeCreateAccountStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSOrganizationsV20161128.DescribeCreateAccountStatus'),
  }),
} as const

export type XAmzTargetAwsorganizationsv20161128DescribecreateaccountstatusModel = {
  [
    k in keyof typeof XAmzTargetAwsorganizationsv20161128DescribecreateaccountstatusModel
  ]: UnwrapSchema<(typeof XAmzTargetAwsorganizationsv20161128DescribecreateaccountstatusModel)[k]>
}
