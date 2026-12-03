import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetNetworkfirewall20201112ListtlsinspectionconfigurationsModel = {
  ListTLSInspectionConfigurationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTLSInspectionConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('NetworkFirewall_20201112.ListTLSInspectionConfigurations'),
  }),
} as const

export type XAmzTargetNetworkfirewall20201112ListtlsinspectionconfigurationsModel = {
  [
    k in keyof typeof XAmzTargetNetworkfirewall20201112ListtlsinspectionconfigurationsModel
  ]: UnwrapSchema<(typeof XAmzTargetNetworkfirewall20201112ListtlsinspectionconfigurationsModel)[k]>
}
