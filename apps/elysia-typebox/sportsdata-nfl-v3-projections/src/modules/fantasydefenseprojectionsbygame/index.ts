import { Elysia } from 'elysia'
import { FantasyDefenseGameProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { FantasydefenseprojectionsbygameModel } from './model'

export const fantasydefenseprojectionsbygame = new Elysia()
  .model({
    FantasyDefenseGameProjection: FantasyDefenseGameProjectionSchema,
    ScoringDetail: ScoringDetailSchema,
  })
  .get('/:format/FantasyDefenseProjectionsByGame/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasydefenseprojectionsbygameModel.ProjectedFantasyDefenseGameStatsWDfsSalariesParams,
    response: {
      200: FantasydefenseprojectionsbygameModel.ProjectedFantasyDefenseGameStatsWDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Fantasy Defense Game Stats (w/ DFS Salaries)',
      operationId: 'ProjectedFantasyDefenseGameStatsWDfsSalaries',
    },
  })
