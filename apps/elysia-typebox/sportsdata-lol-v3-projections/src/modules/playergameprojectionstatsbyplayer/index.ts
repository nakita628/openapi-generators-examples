import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbyplayerModel } from './model'

export const playergameprojectionstatsbyplayer = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema })
  .get('/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergameprojectionstatsbyplayerModel.ProjectedPlayerGameStatsByPlayerParams,
    response: {
      200: PlayergameprojectionstatsbyplayerModel.ProjectedPlayerGameStatsByPlayerResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Player',
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByPlayer',
    },
  })
