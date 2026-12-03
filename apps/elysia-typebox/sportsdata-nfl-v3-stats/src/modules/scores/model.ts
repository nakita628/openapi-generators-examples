import { t, type UnwrapSchema } from 'elysia'
import { ScoreSchema } from '../../components/schemas'

export const ScoresModel = {
  ScoresBySeasonParams: t.Object({ format: t.String(), season: t.String() }),
  ScoresBySeasonResponse200: t.Array(ScoreSchema),
} as const

export type ScoresModel = { [k in keyof typeof ScoresModel]: UnwrapSchema<(typeof ScoresModel)[k]> }
