import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbydateModel } from './model'

export const playergameprojectionstatsbydate = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema })
  .get('/:format/PlayerGameProjectionStatsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergameprojectionstatsbydateModel.ProjectedPlayerGameStatsByDateWDfsSalariesParams,
    response: {
      200: PlayergameprojectionstatsbydateModel.ProjectedPlayerGameStatsByDateWDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
      operationId: 'ProjectedPlayerGameStatsByDateWDfsSalaries',
    },
  })
