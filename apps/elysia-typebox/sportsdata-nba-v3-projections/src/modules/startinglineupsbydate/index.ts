import { Elysia } from 'elysia'
import { LineupSchema, StartingLineupsSchema } from '../../components/schemas'
import { StartinglineupsbydateModel } from './model'

export const startinglineupsbydate = new Elysia()
  .model({ Lineup: LineupSchema, StartingLineups: StartingLineupsSchema })
  .get('/:format/StartingLineupsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: StartinglineupsbydateModel.StartingLineupsByDateParams,
    response: { 200: StartinglineupsbydateModel.StartingLineupsByDateResponse200 },
    detail: {
      tags: [],
      summary: 'Starting Lineups by Date',
      description:
        'This endpoint provides the projected & confirmed starting lineups for NBA games on a given date.',
      operationId: 'StartingLineupsByDate',
    },
  })
