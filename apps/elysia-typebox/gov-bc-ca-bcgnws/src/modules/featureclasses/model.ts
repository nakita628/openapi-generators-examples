import { t, type UnwrapSchema } from 'elysia'

export const FeatureclassesModel = {
  getFeatureClassesQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml'], { default: 'json' }),
  }),
} as const

export type FeatureclassesModel = {
  [k in keyof typeof FeatureclassesModel]: UnwrapSchema<(typeof FeatureclassesModel)[k]>
}
