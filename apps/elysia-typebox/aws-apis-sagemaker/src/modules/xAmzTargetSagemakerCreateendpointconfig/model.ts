import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerCreateendpointconfigModel = {
  CreateEndpointConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.CreateEndpointConfig'),
  }),
} as const

export type XAmzTargetSagemakerCreateendpointconfigModel = {
  [k in keyof typeof XAmzTargetSagemakerCreateendpointconfigModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerCreateendpointconfigModel)[k]
  >
}
