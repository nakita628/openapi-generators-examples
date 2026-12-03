import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const transactionHandler = new Hono().get(
  '/transaction/:id',
  sValidator('param', type({ id: 'string' })),
  sValidator('query', type({ 'id_type?': "'request_id'" })),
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
