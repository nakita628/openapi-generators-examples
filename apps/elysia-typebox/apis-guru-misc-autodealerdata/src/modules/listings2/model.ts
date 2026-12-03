import { t, type UnwrapSchema } from 'elysia'

export const Listings2Model = {
  getListings2_listings2_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    dealerID: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Dealerid', default: 0 })),
    zipCode: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Zipcode', default: 0 })),
    latitude: t.Optional(t.Number({ title: 'Latitude', default: 0 })),
    longitude: t.Optional(t.Number({ title: 'Longitude', default: 0 })),
    radius: t.Optional(t.Number({ title: 'Radius', default: 0 })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    modelYear: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Modelyear', default: 0 })),
    mileageLow: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Mileagelow', default: 0 }),
    ),
    mileageHigh: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Mileagehigh', default: 0 }),
    ),
    startDate: t.Optional(t.Date({ title: 'Startdate' })),
    endDate: t.Optional(t.Date({ title: 'Enddate' })),
    daysBack: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Daysback', default: 45 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: true })),
    extendedSearch: t.Optional(t.Boolean({ title: 'Extendedsearch', default: false })),
  }),
} as const

export type Listings2Model = {
  [k in keyof typeof Listings2Model]: UnwrapSchema<(typeof Listings2Model)[k]>
}
