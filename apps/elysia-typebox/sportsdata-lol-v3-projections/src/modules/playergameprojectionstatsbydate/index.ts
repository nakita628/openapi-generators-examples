import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbydateModel } from './model'

export const playergameprojectionstatsbydate = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema })
  .get('/:format/PlayerGameProjectionStatsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergameprojectionstatsbydateModel.ProjectedPlayerGameStatsByDateParams,
    response: {
      200: PlayergameprojectionstatsbydateModel.ProjectedPlayerGameStatsByDateResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Date',
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByDate',
    },
  })
