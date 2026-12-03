import { Elysia } from 'elysia'
import {
  NewsSchema,
  PlayerDetailSchema,
  PlayerSeasonSchema,
  ScoringDetailSchema,
} from '../../components/schemas'
import { PlayerModel } from './model'

export const player = new Elysia()
  .model({
    News: NewsSchema,
    PlayerDetail: PlayerDetailSchema,
    PlayerSeason: PlayerSeasonSchema,
    ScoringDetail: ScoringDetailSchema,
  })
  .get('/:format/Player/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerModel.PlayerDetailsByPlayerParams,
    response: { 200: 'PlayerDetail' },
    detail: { tags: [], summary: 'Player Details by Player', operationId: 'PlayerDetailsByPlayer' },
  })
