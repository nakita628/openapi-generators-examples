import { t, type UnwrapSchema } from 'elysia'

export const SeldonModel = {
  SendFeedbackParams: t.Object({
    namespace: t.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
    deployment: t.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
  }),
  PredictParams: t.Object({
    namespace: t.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
    deployment: t.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
  }),
} as const

export type SeldonModel = { [k in keyof typeof SeldonModel]: UnwrapSchema<(typeof SeldonModel)[k]> }
