import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { TestingTokenResponse } from '../components'

export const testingTokensHandler = new Hono().post(
  '/testing_tokens',
  describeRoute({
    operationId: 'CreateTestingToken',
    summary: 'Retrieve a new testing token',
    description: 'Retrieve a new testing token.',
    tags: ['Testing Tokens'],
    responses: { '200': TestingTokenResponse },
  }),
  (c) => { throw new Error('Not implemented') },
)
