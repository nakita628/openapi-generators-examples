import { t, type UnwrapSchema } from 'elysia'

export const FeaturetypesModel = {
  getFeatureTypesQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml'], { default: 'json' }),
  }),
} as const

export type FeaturetypesModel = {
  [k in keyof typeof FeaturetypesModel]: UnwrapSchema<(typeof FeaturetypesModel)[k]>
}
