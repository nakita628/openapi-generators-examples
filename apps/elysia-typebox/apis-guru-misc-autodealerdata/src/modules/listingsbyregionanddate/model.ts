import { t, type UnwrapSchema } from 'elysia'

export const ListingsbyregionanddateModel = {
  getListingsByRegionAndDate_listingsByRegionAndDate_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    regionName: t.String({ title: 'Regionname' }),
    modelName: t.String({ title: 'Modelname' }),
    startDate: t.Date({ title: 'Startdate' }),
    endDate: t.Date({ title: 'Enddate' }),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: true })),
  }),
} as const

export type ListingsbyregionanddateModel = {
  [k in keyof typeof ListingsbyregionanddateModel]: UnwrapSchema<
    (typeof ListingsbyregionanddateModel)[k]
  >
}
