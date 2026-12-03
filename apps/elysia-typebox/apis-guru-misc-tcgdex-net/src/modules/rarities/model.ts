import { t, type UnwrapSchema } from 'elysia'

export const RaritiesModel = {
  getRaritiesResponse200: t.Array(t.String()),
  getRaritiesByRarityParams: t.Object({ rarity: t.String() }),
} as const

export type RaritiesModel = {
  [k in keyof typeof RaritiesModel]: UnwrapSchema<(typeof RaritiesModel)[k]>
}
