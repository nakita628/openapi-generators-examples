import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const transferReasonsHandler = new Hono().get(
  '/transfer-reasons',
  sValidator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
