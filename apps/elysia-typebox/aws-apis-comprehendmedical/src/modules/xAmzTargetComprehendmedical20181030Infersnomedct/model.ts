import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehendmedical20181030InfersnomedctModel = {
  InferSNOMEDCTHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComprehendMedical_20181030.InferSNOMEDCT'),
  }),
} as const

export type XAmzTargetComprehendmedical20181030InfersnomedctModel = {
  [k in keyof typeof XAmzTargetComprehendmedical20181030InfersnomedctModel]: UnwrapSchema<
    (typeof XAmzTargetComprehendmedical20181030InfersnomedctModel)[k]
  >
}
