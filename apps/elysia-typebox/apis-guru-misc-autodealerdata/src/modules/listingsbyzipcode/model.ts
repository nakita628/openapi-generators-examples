import { t, type UnwrapSchema } from 'elysia'

export const ListingsbyzipcodeModel = {
  listingsByZipCode_listingsByZipCode_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    zipCode: t.Integer({ maximum: 9007199254740991, title: 'Zipcode' }),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    newCars: t.Optional(t.Boolean({ title: 'Newcars', default: true })),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
  }),
} as const

export type ListingsbyzipcodeModel = {
  [k in keyof typeof ListingsbyzipcodeModel]: UnwrapSchema<(typeof ListingsbyzipcodeModel)[k]>
}
