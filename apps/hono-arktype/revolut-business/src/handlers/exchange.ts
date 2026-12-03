import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExchangeRequestSchema } from '../components'

export const exchangeHandler = new Hono().post(
  '/exchange',
  sValidator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  sValidator('json', ExchangeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
