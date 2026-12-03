import { t, type UnwrapSchema } from 'elysia'

export const GetmodelsModel = {
  getModelNames_getModels_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
  }),
} as const

export type GetmodelsModel = {
  [k in keyof typeof GetmodelsModel]: UnwrapSchema<(typeof GetmodelsModel)[k]>
}
