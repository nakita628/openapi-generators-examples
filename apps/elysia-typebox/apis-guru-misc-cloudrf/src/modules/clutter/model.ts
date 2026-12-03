import { t, type UnwrapSchema } from 'elysia'
import { FeatureSchema } from '../../components/schemas'

export const ClutterModel = {
  addClutterBody: t.Object({
    features: t.Optional(t.Array(FeatureSchema)),
    name: t.Optional(t.String({ default: 'Clutter' })),
    type: t.Optional(t.String({ default: 'FeatureCollection' })),
  }),
} as const

export type ClutterModel = {
  [k in keyof typeof ClutterModel]: UnwrapSchema<(typeof ClutterModel)[k]>
}
