import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    sValidator('param', type({ idx_name: "'JobIndex' | 'ServiceLogIndex'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexer/storage', (c) => { throw new Error('Not implemented') })
  .get('/indexer/status', (c) => { throw new Error('Not implemented') })
