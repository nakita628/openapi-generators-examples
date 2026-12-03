import { Elysia } from 'elysia'
import { PlayerSeasonSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonstatsModel } from './model'

export const playerseasonstats = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerSeasonStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatsModel.PlayerSeasonStatsParams,
    response: { 200: PlayerseasonstatsModel.PlayerSeasonStatsResponse200 },
    detail: { tags: [], summary: 'Player Season Stats', operationId: 'PlayerSeasonStats' },
  })
