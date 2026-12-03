import { Elysia } from 'elysia'
import { GoaltenderSchema, StartingGoaltendersSchema } from '../../components/schemas'
import { StartinggoaltendersbydateModel } from './model'

export const startinggoaltendersbydate = new Elysia()
  .model({ Goaltender: GoaltenderSchema, StartingGoaltenders: StartingGoaltendersSchema })
  .get('/:format/StartingGoaltendersByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: StartinggoaltendersbydateModel.StartingGoaltendersByDateParams,
    response: { 200: StartinggoaltendersbydateModel.StartingGoaltendersByDateResponse200 },
    detail: {
      tags: [],
      summary: 'Starting Goaltenders by Date',
      description:
        'This endpoint provides the projected & confirmed starting goaltenders for NHL games on a given date.',
      operationId: 'StartingGoaltendersByDate',
    },
  })
