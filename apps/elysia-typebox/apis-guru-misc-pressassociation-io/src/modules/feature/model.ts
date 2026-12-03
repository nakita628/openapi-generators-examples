import { t, type UnwrapSchema } from 'elysia'

export const FeatureModel = {
  listFeaturesQuery: t.Object({
    type: t.Optional(t.String({ default: 'netflix-monthly' })),
    date: t.Optional(t.String({ pattern: 'date', default: '2018-09-15' })),
    start: t.Optional(t.String({ pattern: 'date', default: '2018-09-15' })),
    end: t.Optional(t.String({ pattern: 'date', default: '2018-10-15' })),
  }),
  listFeaturesResponse200: t.Object({}),
  getFeatureParams: t.Object({ featureId: t.String() }),
  getFeatureResponse200: t.Object({}),
} as const

export type FeatureModel = {
  [k in keyof typeof FeatureModel]: UnwrapSchema<(typeof FeatureModel)[k]>
}
