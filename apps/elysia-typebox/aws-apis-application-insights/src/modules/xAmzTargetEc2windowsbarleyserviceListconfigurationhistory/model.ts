import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceListconfigurationhistoryModel = {
  ListConfigurationHistoryQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListConfigurationHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.ListConfigurationHistory'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceListconfigurationhistoryModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceListconfigurationhistoryModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceListconfigurationhistoryModel)[k]
  >
}
