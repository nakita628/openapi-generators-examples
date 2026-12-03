import { Elysia } from 'elysia'
import { OpponentSeasonSchema, TeamSeasonSchema } from '../../components/schemas'
import { TeamseasonstatsModel } from './model'

export const teamseasonstats = new Elysia()
  .model({ OpponentSeason: OpponentSeasonSchema, TeamSeason: TeamSeasonSchema })
  .get('/:format/TeamSeasonStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamseasonstatsModel.TeamSeasonStatsParams,
    response: { 200: TeamseasonstatsModel.TeamSeasonStatsResponse200 },
    detail: { tags: [], summary: 'Team Season Stats', operationId: 'TeamSeasonStats' },
  })
