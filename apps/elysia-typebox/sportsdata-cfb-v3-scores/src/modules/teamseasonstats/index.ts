import { Elysia } from 'elysia'
import { TeamSeasonSchema } from '../../components/schemas'
import { TeamseasonstatsModel } from './model'

export const teamseasonstats = new Elysia()
  .model({ TeamSeason: TeamSeasonSchema })
  .get('/:format/TeamSeasonStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamseasonstatsModel.TeamSeasonStatsStandingsParams,
    response: { 200: TeamseasonstatsModel.TeamSeasonStatsStandingsResponse200 },
    detail: {
      tags: [],
      summary: 'Team Season Stats & Standings',
      operationId: 'TeamSeasonStatsStandings',
    },
  })
