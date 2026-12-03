import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    sValidator('param', v.object({ idx_name: v.picklist(['JobIndex', 'ServiceLogIndex']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexer/storage', (c) => { throw new Error('Not implemented') })
  .get('/indexer/status', (c) => { throw new Error('Not implemented') })
