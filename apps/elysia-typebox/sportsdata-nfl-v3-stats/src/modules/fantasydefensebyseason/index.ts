import { Elysia } from 'elysia'
import { FantasyDefenseSeasonSchema, ScoringDetailSchema } from '../../components/schemas'
import { FantasydefensebyseasonModel } from './model'

export const fantasydefensebyseason = new Elysia()
  .model({ FantasyDefenseSeason: FantasyDefenseSeasonSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/FantasyDefenseBySeason/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasydefensebyseasonModel.FantasyDefenseSeasonStatsParams,
    response: { 200: FantasydefensebyseasonModel.FantasyDefenseSeasonStatsResponse200 },
    detail: {
      tags: [],
      summary: 'Fantasy Defense Season Stats',
      operationId: 'FantasyDefenseSeasonStats',
    },
  })
