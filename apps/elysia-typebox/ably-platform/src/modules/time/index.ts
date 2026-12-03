import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { TimeModel } from './model'

export const time = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/time', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TimeModel.getTimeQuery,
    headers: TimeModel.getTimeHeaders,
    response: { '2XX': TimeModel.getTimeResponse2XX, default: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'Get the service time',
      description: 'This returns the service time in milliseconds since the epoch.',
      operationId: 'getTime',
    },
  })
