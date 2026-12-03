import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbydateModel = {
  ProjectedPlayerGameStatsByDateWDfsSalariesParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
  }),
  ProjectedPlayerGameStatsByDateWDfsSalariesResponse200: t.Array(PlayerGameProjectionSchema),
} as const

export type PlayergameprojectionstatsbydateModel = {
  [k in keyof typeof PlayergameprojectionstatsbydateModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbydateModel)[k]
  >
}
