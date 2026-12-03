import { t, type UnwrapSchema } from 'elysia'

export const ListingsbyzipcodeanddateModel = {
  listingsByZipCodeAndDate_listingsByZipCodeAndDate_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    zipCode: t.Integer({ maximum: 9007199254740991, title: 'Zipcode' }),
    startDate: t.Date({ title: 'Startdate' }),
    endDate: t.Date({ title: 'Enddate' }),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: true })),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
  }),
} as const

export type ListingsbyzipcodeanddateModel = {
  [k in keyof typeof ListingsbyzipcodeanddateModel]: UnwrapSchema<
    (typeof ListingsbyzipcodeanddateModel)[k]
  >
}
