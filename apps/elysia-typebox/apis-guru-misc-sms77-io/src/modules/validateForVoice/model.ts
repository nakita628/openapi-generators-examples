import { t, type UnwrapSchema } from 'elysia'

export const ValidateForVoiceModel = {
  ValidateForVoiceQuery: t.Object({
    number: t.String(),
    callback: t.Optional(t.String({ format: 'uri' })),
  }),
  ValidateForVoiceResponse200: t.Object({
    code: t.Optional(t.String()),
    error: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
} as const

export type ValidateForVoiceModel = {
  [k in keyof typeof ValidateForVoiceModel]: UnwrapSchema<(typeof ValidateForVoiceModel)[k]>
}
