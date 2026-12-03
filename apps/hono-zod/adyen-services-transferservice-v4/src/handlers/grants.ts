import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CapitalGrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    sValidator('query', z.object({ counterpartyAccountHolderId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CapitalGrantInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grants/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
