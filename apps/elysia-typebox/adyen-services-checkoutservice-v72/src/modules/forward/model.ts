import { t, type UnwrapSchema } from 'elysia'

export const ForwardModel = {
  postForwardHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type ForwardModel = {
  [k in keyof typeof ForwardModel]: UnwrapSchema<(typeof ForwardModel)[k]>
}
