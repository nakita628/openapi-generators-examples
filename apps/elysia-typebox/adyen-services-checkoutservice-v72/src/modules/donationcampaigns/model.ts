import { t, type UnwrapSchema } from 'elysia'

export const DonationcampaignsModel = {
  postDonationCampaignsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type DonationcampaignsModel = {
  [k in keyof typeof DonationcampaignsModel]: UnwrapSchema<(typeof DonationcampaignsModel)[k]>
}
