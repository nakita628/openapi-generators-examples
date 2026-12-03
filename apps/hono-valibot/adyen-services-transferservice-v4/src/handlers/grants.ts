import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CapitalGrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    sValidator('query', v.partial(v.object({ counterpartyAccountHolderId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', CapitalGrantInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grants/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
