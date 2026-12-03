import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53domainsV20140515GetoperationdetailModel = {
  GetOperationDetailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Domains_v20140515.GetOperationDetail'),
  }),
} as const

export type XAmzTargetRoute53domainsV20140515GetoperationdetailModel = {
  [k in keyof typeof XAmzTargetRoute53domainsV20140515GetoperationdetailModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53domainsV20140515GetoperationdetailModel)[k]
  >
}
