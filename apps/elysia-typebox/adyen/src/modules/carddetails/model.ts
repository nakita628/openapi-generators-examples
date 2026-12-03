import { t, type UnwrapSchema } from 'elysia'

export const CarddetailsModel = {
  postCardDetailsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type CarddetailsModel = {
  [k in keyof typeof CarddetailsModel]: UnwrapSchema<(typeof CarddetailsModel)[k]>
}
