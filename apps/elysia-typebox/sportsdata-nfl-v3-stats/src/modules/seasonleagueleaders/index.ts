import { Elysia } from 'elysia'
import { PlayerSeasonSchema, ScoringDetailSchema } from '../../components/schemas'
import { SeasonleagueleadersModel } from './model'

export const seasonleagueleaders = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/SeasonLeagueLeaders/:season/:position/:column', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeasonleagueleadersModel.LeagueLeadersBySeasonParams,
    response: { 200: SeasonleagueleadersModel.LeagueLeadersBySeasonResponse200 },
    detail: { tags: [], summary: 'League Leaders by Season', operationId: 'LeagueLeadersBySeason' },
  })
