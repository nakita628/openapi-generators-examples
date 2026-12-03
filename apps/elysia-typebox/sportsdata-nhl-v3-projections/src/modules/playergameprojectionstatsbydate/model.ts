import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbydateModel = {
  ProjectedPlayerGameStatsByDateWInjuriesDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
  }),
  ProjectedPlayerGameStatsByDateWInjuriesDfsSalariesResponse200: t.Array(
    PlayerGameProjectionSchema,
  ),
} as const

export type PlayergameprojectionstatsbydateModel = {
  [k in keyof typeof PlayergameprojectionstatsbydateModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbydateModel)[k]
  >
}
