import { Elysia } from 'elysia'
import { PlayerLineSchema, TeamLineSchema } from '../../components/schemas'
import { LinesbyseasonModel } from './model'

export const linesbyseason = new Elysia()
  .model({ PlayerLine: PlayerLineSchema, TeamLine: TeamLineSchema })
  .get('/:format/LinesBySeason/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: LinesbyseasonModel.LineCombinationsBySeasonParams,
    response: { 200: LinesbyseasonModel.LineCombinationsBySeasonResponse200 },
    detail: {
      tags: [],
      summary: 'Line Combinations by Season',
      operationId: 'LineCombinationsBySeason',
    },
  })
