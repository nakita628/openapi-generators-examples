import { Elysia } from 'elysia'
import { FantasyDefenseSeasonProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { FantasydefenseprojectionsbyseasonModel } from './model'

export const fantasydefenseprojectionsbyseason = new Elysia()
  .model({
    FantasyDefenseSeasonProjection: FantasyDefenseSeasonProjectionSchema,
    ScoringDetail: ScoringDetailSchema,
  })
  .get('/:format/FantasyDefenseProjectionsBySeason/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasydefenseprojectionsbyseasonModel.ProjectedFantasyDefenseSeasonStatsWAdpParams,
    response: {
      200: FantasydefenseprojectionsbyseasonModel.ProjectedFantasyDefenseSeasonStatsWAdpResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Fantasy Defense Season Stats (w/ ADP)',
      operationId: 'ProjectedFantasyDefenseSeasonStatsWAdp',
    },
  })
