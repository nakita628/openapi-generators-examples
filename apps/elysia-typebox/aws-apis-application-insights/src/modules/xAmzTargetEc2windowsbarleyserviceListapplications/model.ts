import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceListapplicationsModel = {
  ListApplicationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.ListApplications'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceListapplicationsModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceListapplicationsModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceListapplicationsModel)[k]
  >
}
