import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const transactionHandler = new Hono()
  .post('/transaction', (c) => { throw new Error('Not implemented') })
  .options('/transaction', (c) => { throw new Error('Not implemented') })
  .get('/transaction/:hash', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .options('/transaction/:hash', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/transaction/:hash/receipt', sValidator('param', v.object({ hash: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/transaction/:hash/receipt',
    sValidator('param', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
