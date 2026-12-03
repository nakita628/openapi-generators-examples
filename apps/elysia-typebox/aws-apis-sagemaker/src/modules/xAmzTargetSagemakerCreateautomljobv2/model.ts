import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerCreateautomljobv2Model = {
  CreateAutoMLJobV2Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.CreateAutoMLJobV2'),
  }),
} as const

export type XAmzTargetSagemakerCreateautomljobv2Model = {
  [k in keyof typeof XAmzTargetSagemakerCreateautomljobv2Model]: UnwrapSchema<
    (typeof XAmzTargetSagemakerCreateautomljobv2Model)[k]
  >
}
