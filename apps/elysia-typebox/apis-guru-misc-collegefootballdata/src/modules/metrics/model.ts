import { t, type UnwrapSchema } from 'elysia'
import { PlayWPSchema, PregameWPSchema } from '../../components/schemas'

export const MetricsModel = {
  getWinProbabilityDataQuery: t.Object({ gameId: t.Integer({ maximum: 9007199254740991 }) }),
  getWinProbabilityDataResponse200: t.Array(PlayWPSchema),
  getPregameWinProbabilitiesQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2001, maximum: 9007199254740991 })),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    team: t.Optional(t.String()),
    seasonType: t.Optional(t.String()),
  }),
  getPregameWinProbabilitiesResponse200: t.Array(PregameWPSchema),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
