import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerUpdatetrialcomponentModel = {
  UpdateTrialComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.UpdateTrialComponent'),
  }),
} as const

export type XAmzTargetSagemakerUpdatetrialcomponentModel = {
  [k in keyof typeof XAmzTargetSagemakerUpdatetrialcomponentModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerUpdatetrialcomponentModel)[k]
  >
}
