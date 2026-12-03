import { Elysia } from 'elysia'
import { ProblemDetailSchema } from '../../components/schemas'
import { EnvironmentModel } from './model'

export const environment = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema })
  .get('/environment', () => { throw new Error('Not implemented') }, {
    response: {
      200: EnvironmentModel.get_environmentResponse200,
      400: 'ProblemDetail',
      401: 'ProblemDetail',
    },
    detail: {
      tags: [],
      summary: 'Environment: Get',
      description: 'pass rendering metadata to the client-side scripts',
      operationId: 'get_environment',
    },
  })
