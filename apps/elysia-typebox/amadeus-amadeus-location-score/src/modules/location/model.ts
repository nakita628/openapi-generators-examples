import { t, type UnwrapSchema } from 'elysia'

export const LocationModel = {
  getCategoryRatedAreasQuery: t.Object({ latitude: t.Number(), longitude: t.Number() }),
} as const

export type LocationModel = {
  [k in keyof typeof LocationModel]: UnwrapSchema<(typeof LocationModel)[k]>
}
