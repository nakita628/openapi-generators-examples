import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateCounterpartyRequestSchema } from '../components'

export const counterpartyHandler = new Hono()
  .post(
    '/counterparty',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', CreateCounterpartyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/counterparty/:counterparty_id',
    sValidator('param', type({ counterparty_id: 'string.uuid' })),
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
  .delete(
    '/counterparty/:counterparty_id',
    sValidator('param', type({ counterparty_id: 'string.uuid' })),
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
