import { Elysia } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'
import { PlayerseasonprojectionstatsModel } from './model'

export const playerseasonprojectionstats = new Elysia()
  .model({ PlayerSeasonProjection: PlayerSeasonProjectionSchema })
  .get('/:format/PlayerSeasonProjectionStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonprojectionstatsModel.ProjectedPlayerSeasonStatsParams,
    response: { 200: PlayerseasonprojectionstatsModel.ProjectedPlayerSeasonStatsResponse200 },
    detail: {
      tags: [],
      summary: 'Projected Player Season Stats',
      operationId: 'ProjectedPlayerSeasonStats',
    },
  })
