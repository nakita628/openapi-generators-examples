import { t, type UnwrapSchema } from 'elysia'

export const DonationsModel = {
  postDonationsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type DonationsModel = {
  [k in keyof typeof DonationsModel]: UnwrapSchema<(typeof DonationsModel)[k]>
}
