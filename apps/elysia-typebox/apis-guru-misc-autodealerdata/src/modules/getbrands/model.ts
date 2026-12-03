import { t, type UnwrapSchema } from 'elysia'

export const GetbrandsModel = {
  getBrandNames_getBrands_getQuery: t.Object({ jwt: t.String({ title: 'Jwt' }) }),
} as const

export type GetbrandsModel = {
  [k in keyof typeof GetbrandsModel]: UnwrapSchema<(typeof GetbrandsModel)[k]>
}
