import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehendmedical20181030Infericd10cmModel = {
  InferICD10CMHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComprehendMedical_20181030.InferICD10CM'),
  }),
} as const

export type XAmzTargetComprehendmedical20181030Infericd10cmModel = {
  [k in keyof typeof XAmzTargetComprehendmedical20181030Infericd10cmModel]: UnwrapSchema<
    (typeof XAmzTargetComprehendmedical20181030Infericd10cmModel)[k]
  >
}
