import { Elysia } from 'elysia'
import { TeamSeasonSchema } from '../../components/schemas'
import { TeamseasonstatsModel } from './model'

export const teamseasonstats = new Elysia()
  .model({ TeamSeason: TeamSeasonSchema })
  .get('/:format/TeamSeasonStats/:roundid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamseasonstatsModel.TeamSeasonStatsParams,
    response: { 200: TeamseasonstatsModel.TeamSeasonStatsResponse200 },
    detail: { tags: [], summary: 'Team Season Stats', operationId: 'TeamSeasonStats' },
  })
