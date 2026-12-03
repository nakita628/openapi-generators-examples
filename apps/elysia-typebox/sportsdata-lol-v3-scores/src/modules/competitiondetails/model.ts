import { t, type UnwrapSchema } from 'elysia'

export const CompetitiondetailsModel = {
  CompetitionFixturesLeagueDetailsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    competitionid: t.String(),
  }),
} as const

export type CompetitiondetailsModel = {
  [k in keyof typeof CompetitiondetailsModel]: UnwrapSchema<(typeof CompetitiondetailsModel)[k]>
}
