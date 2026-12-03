import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbydateModel } from './model'

export const playergameprojectionstatsbydate = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema })
  .get('/:format/PlayerGameProjectionStatsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PlayergameprojectionstatsbydateModel.ProjectedPlayerGameStatsByDateWInjuriesDfsSalariesParams,
    response: {
      200: PlayergameprojectionstatsbydateModel.ProjectedPlayerGameStatsByDateWInjuriesDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
      operationId: 'ProjectedPlayerGameStatsByDateWInjuriesDfsSalaries',
    },
  })
