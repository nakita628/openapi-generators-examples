import { t, type UnwrapSchema } from 'elysia'

export const ValuationModel = {
  getMarket4_valuation_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    vin: t.String({ title: 'Vin' }),
    dealerID: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Dealerid', default: 0 })),
    zipCode: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Zipcode', default: 0 })),
    latitude: t.Optional(t.Number({ title: 'Latitude', default: 0 })),
    longitude: t.Optional(t.Number({ title: 'Longitude', default: 0 })),
    radius: t.Optional(t.Number({ title: 'Radius', default: 0 })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
    mileageLow: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Mileagelow', default: 0 }),
    ),
    mileageHigh: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Mileagehigh', default: 0 }),
    ),
    startDate: t.Optional(t.Date({ title: 'Startdate' })),
    endDate: t.Optional(t.Date({ title: 'Enddate' })),
    daysBack: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Daysback', default: 45 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: false })),
    extendedSearch: t.Optional(t.Boolean({ title: 'Extendedsearch', default: false })),
    sameYear: t.Optional(t.Boolean({ title: 'Sameyear', default: false })),
  }),
} as const

export type ValuationModel = {
  [k in keyof typeof ValuationModel]: UnwrapSchema<(typeof ValuationModel)[k]>
}
