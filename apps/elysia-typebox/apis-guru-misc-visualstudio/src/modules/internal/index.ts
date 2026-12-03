import { Elysia } from 'elysia'
import { ProblemDetailsSchema } from '../../components/schemas'
import { InternalModel } from './model'

export const internal = new Elysia()
  .model({ ProblemDetails: ProblemDetailsSchema })
  .get('/internal/Netmon/correlation', ({ query }) => { throw new Error('Not implemented') }, {
    query: InternalModel.getInternalNetmonCorrelationQuery,
    response: { 200: InternalModel.getInternalNetmonCorrelationResponse200, 404: 'ProblemDetails' },
    detail: { tags: ['Netmon'], operationId: 'getInternalNetmonCorrelation' },
  })
