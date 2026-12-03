import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CapitalGrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    sValidator('query', type({ 'counterpartyAccountHolderId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CapitalGrantInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grants/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
