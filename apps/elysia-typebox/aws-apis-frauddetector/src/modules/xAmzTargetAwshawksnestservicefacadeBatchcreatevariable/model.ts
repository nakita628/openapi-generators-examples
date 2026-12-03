import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshawksnestservicefacadeBatchcreatevariableModel = {
  BatchCreateVariableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHawksNestServiceFacade.BatchCreateVariable'),
  }),
} as const

export type XAmzTargetAwshawksnestservicefacadeBatchcreatevariableModel = {
  [k in keyof typeof XAmzTargetAwshawksnestservicefacadeBatchcreatevariableModel]: UnwrapSchema<
    (typeof XAmzTargetAwshawksnestservicefacadeBatchcreatevariableModel)[k]
  >
}
