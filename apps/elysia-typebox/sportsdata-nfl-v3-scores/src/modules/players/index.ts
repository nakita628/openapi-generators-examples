import { Elysia } from 'elysia'
import {
  NewsSchema,
  PlayerSchema,
  PlayerDetailSchema,
  PlayerSeasonSchema,
  ScoringDetailSchema,
} from '../../components/schemas'
import { PlayersModel } from './model'

export const players = new Elysia()
  .model({
    News: NewsSchema,
    Player: PlayerSchema,
    PlayerDetail: PlayerDetailSchema,
    PlayerSeason: PlayerSeasonSchema,
    ScoringDetail: ScoringDetailSchema,
  })
  .get('/:format/Players', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PlayerDetailsByAvailableParams,
    response: { 200: PlayersModel.PlayerDetailsByAvailableResponse200 },
    detail: {
      tags: [],
      summary: 'Player Details by Available',
      operationId: 'PlayerDetailsByAvailable',
    },
  })
  .get('/:format/Players/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PlayerDetailsByTeamParams,
    response: { 200: PlayersModel.PlayerDetailsByTeamResponse200 },
    detail: { tags: [], summary: 'Player Details by Team', operationId: 'PlayerDetailsByTeam' },
  })
