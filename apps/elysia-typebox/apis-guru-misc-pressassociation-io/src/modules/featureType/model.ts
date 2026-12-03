import { t, type UnwrapSchema } from 'elysia'

export const FeatureTypeModel = { listFeatureTypesResponse200: t.Object({}) } as const

export type FeatureTypeModel = {
  [k in keyof typeof FeatureTypeModel]: UnwrapSchema<(typeof FeatureTypeModel)[k]>
}
