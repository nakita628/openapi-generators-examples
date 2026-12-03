import { t, type UnwrapSchema } from 'elysia'

export const GetinactivemodelsModel = {
  getModelNamesAll_getInactiveModels_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
  }),
} as const

export type GetinactivemodelsModel = {
  [k in keyof typeof GetinactivemodelsModel]: UnwrapSchema<(typeof GetinactivemodelsModel)[k]>
}
