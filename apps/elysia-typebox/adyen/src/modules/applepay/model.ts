import { t, type UnwrapSchema } from 'elysia'

export const ApplepayModel = {
  postApplePaySessionsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type ApplepayModel = {
  [k in keyof typeof ApplepayModel]: UnwrapSchema<(typeof ApplepayModel)[k]>
}
