import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonstatsModel } from './model'

export const playerseasonstats = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonStats/:roundid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatsModel.PlayerSeasonStatsParams,
    response: { 200: PlayerseasonstatsModel.PlayerSeasonStatsResponse200 },
    detail: { tags: [], summary: 'Player Season Stats', operationId: 'PlayerSeasonStats' },
  })
