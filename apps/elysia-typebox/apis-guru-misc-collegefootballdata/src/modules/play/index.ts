import { Elysia, t } from 'elysia'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../../components/schemas'
import { PlayModel } from './model'

export const play = new Elysia()
  .model({ PlayStat: PlayStatSchema, PlayStatType: PlayStatTypeSchema, PlayType: PlayTypeSchema })
  .get('/play/stat/types', () => { throw new Error('Not implemented') }, {
    response: { 200: PlayModel.getPlayStatTypesResponse200, 400: t.Void() },
    detail: {
      tags: ['plays'],
      summary: 'Types of player play stats',
      description: 'Type of play stats',
      operationId: 'getPlayStatTypes',
    },
  })
  .get('/play/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlayModel.getPlayStatsQuery,
    response: { 200: PlayModel.getPlayStatsResponse200, 400: t.Void() },
    detail: {
      tags: ['plays'],
      summary: 'Play stats by play',
      description: 'Gets player stats associated by play (limit 1000)',
      operationId: 'getPlayStats',
    },
  })
  .get('/play/types', () => { throw new Error('Not implemented') }, {
    response: { 200: PlayModel.getPlayTypesResponse200 },
    detail: {
      tags: ['plays'],
      summary: 'Play types',
      description: 'Types of plays',
      operationId: 'getPlayTypes',
    },
  })
