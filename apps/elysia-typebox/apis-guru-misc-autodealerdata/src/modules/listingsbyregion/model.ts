import { t, type UnwrapSchema } from 'elysia'

export const ListingsbyregionModel = {
  getListingsByRegion_listingsByRegion_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    regionName: t.String({ title: 'Regionname' }),
    modelName: t.String({ title: 'Modelname' }),
    daysBack: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Daysback', default: 10 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: true })),
  }),
} as const

export type ListingsbyregionModel = {
  [k in keyof typeof ListingsbyregionModel]: UnwrapSchema<(typeof ListingsbyregionModel)[k]>
}
