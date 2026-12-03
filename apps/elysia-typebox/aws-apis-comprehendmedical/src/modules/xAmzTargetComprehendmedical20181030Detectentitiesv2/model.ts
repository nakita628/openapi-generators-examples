import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehendmedical20181030Detectentitiesv2Model = {
  DetectEntitiesV2Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComprehendMedical_20181030.DetectEntitiesV2'),
  }),
} as const

export type XAmzTargetComprehendmedical20181030Detectentitiesv2Model = {
  [k in keyof typeof XAmzTargetComprehendmedical20181030Detectentitiesv2Model]: UnwrapSchema<
    (typeof XAmzTargetComprehendmedical20181030Detectentitiesv2Model)[k]
  >
}
