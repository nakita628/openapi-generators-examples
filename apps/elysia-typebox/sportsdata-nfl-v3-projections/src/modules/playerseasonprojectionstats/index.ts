import { Elysia } from 'elysia'
import { PlayerSeasonProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonprojectionstatsModel } from './model'

export const playerseasonprojectionstats = new Elysia()
  .model({
    PlayerSeasonProjection: PlayerSeasonProjectionSchema,
    ScoringDetail: ScoringDetailSchema,
  })
  .get('/:format/PlayerSeasonProjectionStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonprojectionstatsModel.ProjectedPlayerSeasonStatsWAdpParams,
    response: { 200: PlayerseasonprojectionstatsModel.ProjectedPlayerSeasonStatsWAdpResponse200 },
    detail: {
      tags: [],
      summary: 'Projected Player Season Stats (w/ ADP)',
      operationId: 'ProjectedPlayerSeasonStatsWAdp',
    },
  })
