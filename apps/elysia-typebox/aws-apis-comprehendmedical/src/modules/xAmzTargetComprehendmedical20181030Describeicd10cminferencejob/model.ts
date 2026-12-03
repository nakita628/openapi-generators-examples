import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehendmedical20181030Describeicd10cminferencejobModel = {
  DescribeICD10CMInferenceJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComprehendMedical_20181030.DescribeICD10CMInferenceJob'),
  }),
} as const

export type XAmzTargetComprehendmedical20181030Describeicd10cminferencejobModel = {
  [
    k in keyof typeof XAmzTargetComprehendmedical20181030Describeicd10cminferencejobModel
  ]: UnwrapSchema<(typeof XAmzTargetComprehendmedical20181030Describeicd10cminferencejobModel)[k]>
}
