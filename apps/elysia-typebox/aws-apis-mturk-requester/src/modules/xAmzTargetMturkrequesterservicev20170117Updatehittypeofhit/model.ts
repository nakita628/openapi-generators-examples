import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMturkrequesterservicev20170117UpdatehittypeofhitModel = {
  UpdateHITTypeOfHITHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'),
  }),
} as const

export type XAmzTargetMturkrequesterservicev20170117UpdatehittypeofhitModel = {
  [k in keyof typeof XAmzTargetMturkrequesterservicev20170117UpdatehittypeofhitModel]: UnwrapSchema<
    (typeof XAmzTargetMturkrequesterservicev20170117UpdatehittypeofhitModel)[k]
  >
}
