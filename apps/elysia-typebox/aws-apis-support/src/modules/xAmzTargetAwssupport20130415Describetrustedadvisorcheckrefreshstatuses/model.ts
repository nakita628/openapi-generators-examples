import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwssupport20130415DescribetrustedadvisorcheckrefreshstatusesModel = {
  DescribeTrustedAdvisorCheckRefreshStatusesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses'),
  }),
} as const

export type XAmzTargetAwssupport20130415DescribetrustedadvisorcheckrefreshstatusesModel = {
  [
    k in keyof typeof XAmzTargetAwssupport20130415DescribetrustedadvisorcheckrefreshstatusesModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwssupport20130415DescribetrustedadvisorcheckrefreshstatusesModel)[k]
  >
}
