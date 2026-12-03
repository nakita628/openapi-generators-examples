import { Elysia, t } from 'elysia'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../../components/schemas'
import { PlayerModel } from './model'

export const player = new Elysia()
  .model({
    PlayerSearchResult: PlayerSearchResultSchema,
    PlayerUsage: PlayerUsageSchema,
    PortalPlayer: PortalPlayerSchema,
    ReturningProduction: ReturningProductionSchema,
  })
  .get('/player/portal', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlayerModel.getTransferPortalQuery,
    response: { 200: PlayerModel.getTransferPortalResponse200, 400: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'Transfer portal by season',
      description: 'Transfer portal by season',
      operationId: 'getTransferPortal',
    },
  })
  .get('/player/returning', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlayerModel.getReturningProductionQuery,
    response: { 200: PlayerModel.getReturningProductionResponse200, 400: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'Team returning production metrics',
      description: 'Returning production metrics',
      operationId: 'getReturningProduction',
    },
  })
  .get('/player/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlayerModel.playerSearchQuery,
    response: { 200: PlayerModel.playerSearchResponse200, 400: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'Search for player information',
      description: 'Search for players',
      operationId: 'playerSearch',
    },
  })
  .get('/player/usage', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlayerModel.getPlayerUsageQuery,
    response: { 200: PlayerModel.getPlayerUsageResponse200, 400: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'Player usage metrics broken down by season',
      description: 'Player usage metrics by season',
      operationId: 'getPlayerUsage',
    },
  })
