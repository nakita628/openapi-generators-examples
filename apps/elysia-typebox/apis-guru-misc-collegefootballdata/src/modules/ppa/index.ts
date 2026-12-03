import { Elysia, t } from 'elysia'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../../components/schemas'
import { PpaModel } from './model'

export const ppa = new Elysia()
  .model({
    GamePPA: GamePPASchema,
    PlayerGamePPA: PlayerGamePPASchema,
    PlayerSeasonPPA: PlayerSeasonPPASchema,
    PredictedPoints: PredictedPointsSchema,
    TeamPPA: TeamPPASchema,
  })
  .get('/ppa/games', ({ query }) => { throw new Error('Not implemented') }, {
    query: PpaModel.getGamePPAQuery,
    response: { 200: PpaModel.getGamePPAResponse200, 400: t.Void() },
    detail: {
      tags: ['metrics'],
      summary: 'Team Predicated Points Added (PPA/EPA) by game',
      description: 'Predicted Points Added (PPA) by game',
      operationId: 'getGamePPA',
    },
  })
  .get('/ppa/players/games', ({ query }) => { throw new Error('Not implemented') }, {
    query: PpaModel.getPlayerGamePPAQuery,
    response: { 200: PpaModel.getPlayerGamePPAResponse200, 400: t.Void() },
    detail: {
      tags: ['metrics'],
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by game',
      description: 'Predicted Points Added (PPA) by player game',
      operationId: 'getPlayerGamePPA',
    },
  })
  .get('/ppa/players/season', ({ query }) => { throw new Error('Not implemented') }, {
    query: PpaModel.getPlayerSeasonPPAQuery,
    response: { 200: PpaModel.getPlayerSeasonPPAResponse200, 400: t.Void() },
    detail: {
      tags: ['metrics'],
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by season',
      description: 'Predicted Points Added (PPA) by player season',
      operationId: 'getPlayerSeasonPPA',
    },
  })
  .get('/ppa/predicted', ({ query }) => { throw new Error('Not implemented') }, {
    query: PpaModel.getPredictedPointsQuery,
    response: { 200: PpaModel.getPredictedPointsResponse200, 400: t.Void() },
    detail: {
      tags: ['metrics'],
      summary: 'Predicted Points (i.e. Expected Points or EP)',
      description: 'Predicted Points',
      operationId: 'getPredictedPoints',
    },
  })
  .get('/ppa/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: PpaModel.getTeamPPAQuery,
    response: { 200: PpaModel.getTeamPPAResponse200, 400: t.Void() },
    detail: {
      tags: ['metrics'],
      summary: 'Predicted Points Added (PPA/EPA) data by team',
      description: 'Predicted Points Added (PPA)',
      operationId: 'getTeamPPA',
    },
  })
