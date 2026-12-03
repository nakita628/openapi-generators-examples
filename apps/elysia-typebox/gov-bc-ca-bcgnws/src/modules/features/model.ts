import { t, type UnwrapSchema } from 'elysia'

export const FeaturesModel = {
  getFeaturesByFeatureIdParams: t.Object({ featureId: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type FeaturesModel = {
  [k in keyof typeof FeaturesModel]: UnwrapSchema<(typeof FeaturesModel)[k]>
}
