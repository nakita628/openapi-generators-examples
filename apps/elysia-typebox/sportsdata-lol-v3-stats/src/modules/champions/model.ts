import { t, type UnwrapSchema } from 'elysia'
import { ChampionSchema } from '../../components/schemas'

export const ChampionsModel = {
  ChampionsParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  ChampionsResponse200: t.Array(ChampionSchema),
} as const

export type ChampionsModel = {
  [k in keyof typeof ChampionsModel]: UnwrapSchema<(typeof ChampionsModel)[k]>
}
