import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbydateModel = {
  ProjectedPlayerGameStatsByDateParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
  }),
  ProjectedPlayerGameStatsByDateResponse200: t.Array(PlayerGameProjectionSchema),
} as const

export type PlayergameprojectionstatsbydateModel = {
  [k in keyof typeof PlayergameprojectionstatsbydateModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbydateModel)[k]
  >
}
