import { t, type UnwrapSchema } from 'elysia'

export const CancelsModel = {
  postCancelsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type CancelsModel = {
  [k in keyof typeof CancelsModel]: UnwrapSchema<(typeof CancelsModel)[k]>
}
