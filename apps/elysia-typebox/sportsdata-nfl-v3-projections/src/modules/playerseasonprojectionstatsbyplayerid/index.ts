import { Elysia } from 'elysia'
import { PlayerSeasonProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonprojectionstatsbyplayeridModel } from './model'

export const playerseasonprojectionstatsbyplayerid = new Elysia()
  .model({
    PlayerSeasonProjection: PlayerSeasonProjectionSchema,
    ScoringDetail: ScoringDetailSchema,
  })
  .get('/:format/PlayerSeasonProjectionStatsByPlayerID/:season/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonprojectionstatsbyplayeridModel.ProjectedPlayerSeasonStatsByPlayerWAdpParams,
    response: { 200: 'PlayerSeasonProjection' },
    detail: {
      tags: [],
      summary: 'Projected Player Season Stats by Player (w/ ADP)',
      operationId: 'ProjectedPlayerSeasonStatsByPlayerWAdp',
    },
  })
