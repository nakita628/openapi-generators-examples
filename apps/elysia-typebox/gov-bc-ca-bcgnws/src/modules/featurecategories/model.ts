import { t, type UnwrapSchema } from 'elysia'

export const FeaturecategoriesModel = {
  getFeatureCategoriesQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml'], { default: 'json' }),
  }),
} as const

export type FeaturecategoriesModel = {
  [k in keyof typeof FeaturecategoriesModel]: UnwrapSchema<(typeof FeaturecategoriesModel)[k]>
}
