import { t, type UnwrapSchema } from 'elysia'

export const GrantoffersModel = {
  getGrantOffersQuery: t.Object({ accountHolderId: t.String() }),
  getGrantOffersGrantOfferIdParams: t.Object({ grantOfferId: t.String() }),
} as const

export type GrantoffersModel = {
  [k in keyof typeof GrantoffersModel]: UnwrapSchema<(typeof GrantoffersModel)[k]>
}
