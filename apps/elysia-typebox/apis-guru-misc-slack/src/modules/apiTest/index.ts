import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ApiTestModel } from './model'

export const apiTest = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/api.test', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiTestModel.api_testQuery,
    response: {
      200: ApiTestModel.api_testResponse200,
      default: ApiTestModel.api_testResponsedefault,
    },
    detail: {
      tags: ['api'],
      description: 'Checks API calling code.',
      operationId: 'api_test',
      security: [{ slackAuth: ['none'] }],
    },
  })
