import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const GamesbydateModel = {
  GamesByDateParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
  }),
  GamesByDateResponse200: t.Array(GameSchema),
} as const

export type GamesbydateModel = {
  [k in keyof typeof GamesbydateModel]: UnwrapSchema<(typeof GamesbydateModel)[k]>
}
