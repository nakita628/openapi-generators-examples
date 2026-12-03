import { t, type UnwrapSchema } from 'elysia'
import { RaceSchema } from '../../components/schemas'

export const RacesModel = {
  RacesScheduleParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    season: t.String(),
  }),
  RacesScheduleResponse200: t.Array(RaceSchema),
} as const

export type RacesModel = { [k in keyof typeof RacesModel]: UnwrapSchema<(typeof RacesModel)[k]> }
