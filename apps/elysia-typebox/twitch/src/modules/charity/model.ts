import { t, type UnwrapSchema } from 'elysia'

export const CharityModel = {
  getCharityCampaignQuery: t.Object({ broadcaster_id: t.String() }),
  getCharityCampaignDonationsQuery: t.Object({
    broadcaster_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
} as const

export type CharityModel = {
  [k in keyof typeof CharityModel]: UnwrapSchema<(typeof CharityModel)[k]>
}
