import { Elysia } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'
import { PlayerseasonprojectionstatsModel } from './model'

export const playerseasonprojectionstats = new Elysia()
  .model({ PlayerSeasonProjection: PlayerSeasonProjectionSchema })
  .get('/:format/PlayerSeasonProjectionStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonprojectionstatsModel.ProjectedPlayerSeasonStatsWithAdpParams,
    response: {
      200: PlayerseasonprojectionstatsModel.ProjectedPlayerSeasonStatsWithAdpResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Season Stats (with ADP)',
      operationId: 'ProjectedPlayerSeasonStatsWithAdp',
    },
  })
