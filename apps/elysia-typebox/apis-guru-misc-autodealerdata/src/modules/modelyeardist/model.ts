import { t, type UnwrapSchema } from 'elysia'

export const ModelyeardistModel = {
  getModelUsedDist_modelYearDist_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    modelName: t.String({ title: 'Modelname' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type ModelyeardistModel = {
  [k in keyof typeof ModelyeardistModel]: UnwrapSchema<(typeof ModelyeardistModel)[k]>
}
