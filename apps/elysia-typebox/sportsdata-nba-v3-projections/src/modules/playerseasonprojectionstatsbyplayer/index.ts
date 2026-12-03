import { Elysia } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'
import { PlayerseasonprojectionstatsbyplayerModel } from './model'

export const playerseasonprojectionstatsbyplayer = new Elysia()
  .model({ PlayerSeasonProjection: PlayerSeasonProjectionSchema })
  .get('/:format/PlayerSeasonProjectionStatsByPlayer/:season/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonprojectionstatsbyplayerModel.ProjectedPlayerSeasonStatsByPlayerParams,
    response: { 200: 'PlayerSeasonProjection' },
    detail: {
      tags: [],
      summary: 'Projected Player Season Stats by Player',
      operationId: 'ProjectedPlayerSeasonStatsByPlayer',
    },
  })
