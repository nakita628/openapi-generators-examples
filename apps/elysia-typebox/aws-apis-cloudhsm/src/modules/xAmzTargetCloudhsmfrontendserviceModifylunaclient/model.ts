import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCloudhsmfrontendserviceModifylunaclientModel = {
  ModifyLunaClientHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CloudHsmFrontendService.ModifyLunaClient'),
  }),
} as const

export type XAmzTargetCloudhsmfrontendserviceModifylunaclientModel = {
  [k in keyof typeof XAmzTargetCloudhsmfrontendserviceModifylunaclientModel]: UnwrapSchema<
    (typeof XAmzTargetCloudhsmfrontendserviceModifylunaclientModel)[k]
  >
}
