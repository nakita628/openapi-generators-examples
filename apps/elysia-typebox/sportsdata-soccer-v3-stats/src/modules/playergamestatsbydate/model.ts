import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const PlayergamestatsbydateModel = {
  PlayerGameStatsByDateParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
  }),
  PlayerGameStatsByDateResponse200: t.Array(PlayerGameSchema),
} as const

export type PlayergamestatsbydateModel = {
  [k in keyof typeof PlayergamestatsbydateModel]: UnwrapSchema<
    (typeof PlayergamestatsbydateModel)[k]
  >
}
