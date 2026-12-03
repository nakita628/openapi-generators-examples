import { t, type UnwrapSchema } from 'elysia'
import { StandingSchema } from '../../components/schemas'

export const StandingsModel = {
  StandingsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    roundid: t.String(),
  }),
  StandingsResponse200: t.Array(StandingSchema),
} as const

export type StandingsModel = {
  [k in keyof typeof StandingsModel]: UnwrapSchema<(typeof StandingsModel)[k]>
}
