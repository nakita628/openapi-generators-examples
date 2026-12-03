import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletefpgaimageModel = {
  GET_DeleteFpgaImageQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    FpgaImageId: t.String(),
    Action: t.Literal('DeleteFpgaImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteFpgaImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteFpgaImageQuery: t.Object({
    Action: t.Literal('DeleteFpgaImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteFpgaImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletefpgaimageModel = {
  [k in keyof typeof ActionDeletefpgaimageModel]: UnwrapSchema<
    (typeof ActionDeletefpgaimageModel)[k]
  >
}
