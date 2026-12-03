import { t, type UnwrapSchema } from 'elysia'
import { PlayByPlaySchema } from '../../components/schemas'

export const SimulatedplaybyplayModel = {
  PlayByPlaySimulationParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    numberofplays: t.String(),
  }),
  PlayByPlaySimulationResponse200: t.Array(PlayByPlaySchema),
} as const

export type SimulatedplaybyplayModel = {
  [k in keyof typeof SimulatedplaybyplayModel]: UnwrapSchema<(typeof SimulatedplaybyplayModel)[k]>
}
