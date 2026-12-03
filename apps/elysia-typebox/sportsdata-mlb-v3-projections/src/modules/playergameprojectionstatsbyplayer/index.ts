import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbyplayerModel } from './model'

export const playergameprojectionstatsbyplayer = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema })
  .get('/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PlayergameprojectionstatsbyplayerModel.ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalariesParams,
    response: {
      200: PlayergameprojectionstatsbyplayerModel.ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
      operationId: 'ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalaries',
    },
  })
