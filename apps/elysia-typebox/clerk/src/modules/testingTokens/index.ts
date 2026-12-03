import { Elysia } from 'elysia'
import { TestingTokenSchema } from '../../components/schemas'
import { TestingTokensModel } from './model'

export const testingTokens = new Elysia()
  .model({ TestingToken: TestingTokenSchema })
  .post('/testing_tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TestingToken' },
    detail: {
      tags: ['Testing Tokens'],
      summary: 'Retrieve a new testing token',
      description: 'Retrieve a new testing token.',
      operationId: 'CreateTestingToken',
    },
  })
