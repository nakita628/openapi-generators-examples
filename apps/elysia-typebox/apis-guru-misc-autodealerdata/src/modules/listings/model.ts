import { t, type UnwrapSchema } from 'elysia'

export const ListingsModel = {
  getListingsByDealer_listings_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    dealerID: t.Integer({ maximum: 9007199254740991, title: 'Dealerid' }),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: true })),
  }),
} as const

export type ListingsModel = {
  [k in keyof typeof ListingsModel]: UnwrapSchema<(typeof ListingsModel)[k]>
}
