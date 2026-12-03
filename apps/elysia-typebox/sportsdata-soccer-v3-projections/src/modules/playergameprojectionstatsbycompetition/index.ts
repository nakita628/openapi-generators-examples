import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbycompetitionModel } from './model'

export const playergameprojectionstatsbycompetition = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema })
  .get('/:format/PlayerGameProjectionStatsByCompetition/:competition/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PlayergameprojectionstatsbycompetitionModel.ProjectedPlayerGameStatsByCompetitionWDfsSalariesParams,
    response: {
      200: PlayergameprojectionstatsbycompetitionModel.ProjectedPlayerGameStatsByCompetitionWDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
      operationId: 'ProjectedPlayerGameStatsByCompetitionWDfsSalaries',
    },
  })
