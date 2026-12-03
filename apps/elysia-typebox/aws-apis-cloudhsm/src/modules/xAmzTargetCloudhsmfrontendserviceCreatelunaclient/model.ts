import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCloudhsmfrontendserviceCreatelunaclientModel = {
  CreateLunaClientHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CloudHsmFrontendService.CreateLunaClient'),
  }),
} as const

export type XAmzTargetCloudhsmfrontendserviceCreatelunaclientModel = {
  [k in keyof typeof XAmzTargetCloudhsmfrontendserviceCreatelunaclientModel]: UnwrapSchema<
    (typeof XAmzTargetCloudhsmfrontendserviceCreatelunaclientModel)[k]
  >
}
