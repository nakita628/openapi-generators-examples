import { t, type UnwrapSchema } from 'elysia'

export const ActionDeregisterimageModel = {
  GET_DeregisterImageQuery: t.Object({
    ImageId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeregisterImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeregisterImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeregisterImageQuery: t.Object({
    Action: t.Literal('DeregisterImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeregisterImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeregisterimageModel = {
  [k in keyof typeof ActionDeregisterimageModel]: UnwrapSchema<
    (typeof ActionDeregisterimageModel)[k]
  >
}
