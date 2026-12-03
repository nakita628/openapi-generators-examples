import { t, type UnwrapSchema } from 'elysia'

export const SendpasswordModel = {
  authSendpasswordQuery: t.Object({ email: t.String({ format: 'email' }) }),
} as const

export type SendpasswordModel = {
  [k in keyof typeof SendpasswordModel]: UnwrapSchema<(typeof SendpasswordModel)[k]>
}
