import { Elysia } from 'elysia'
import { FantasyDefenseGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { FantasydefensebygameModel } from './model'

export const fantasydefensebygame = new Elysia()
  .model({ FantasyDefenseGame: FantasyDefenseGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/FantasyDefenseByGame/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasydefensebygameModel.FantasyDefenseGameStatsParams,
    response: { 200: FantasydefensebygameModel.FantasyDefenseGameStatsResponse200 },
    detail: {
      tags: [],
      summary: 'Fantasy Defense Game Stats',
      operationId: 'FantasyDefenseGameStats',
    },
  })
