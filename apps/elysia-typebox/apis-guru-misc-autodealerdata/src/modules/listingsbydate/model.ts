import { t, type UnwrapSchema } from 'elysia'

export const ListingsbydateModel = {
  getListingsByDealer_listingsByDate_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    dealerID: t.Integer({ maximum: 9007199254740991, title: 'Dealerid' }),
    startDate: t.Date({ title: 'Startdate' }),
    endDate: t.Date({ title: 'Enddate' }),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: true })),
  }),
} as const

export type ListingsbydateModel = {
  [k in keyof typeof ListingsbydateModel]: UnwrapSchema<(typeof ListingsbydateModel)[k]>
}
