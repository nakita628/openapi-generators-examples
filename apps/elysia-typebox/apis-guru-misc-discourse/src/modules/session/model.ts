import { t, type UnwrapSchema } from 'elysia'

export const SessionModel = {
  sendPasswordResetEmailBody: t.Object({ login: t.String() }, { additionalProperties: false }),
  sendPasswordResetEmailResponse200: t.Object(
    { success: t.String(), user_found: t.Boolean() },
    { additionalProperties: false },
  ),
} as const

export type SessionModel = {
  [k in keyof typeof SessionModel]: UnwrapSchema<(typeof SessionModel)[k]>
}
