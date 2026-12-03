import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TransferRequestSchema } from '../components'

export const transferHandler = new Hono().post(
  '/transfer',
  sValidator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  sValidator('json', TransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
