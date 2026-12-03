import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    sValidator('param', z.object({ idx_name: z.enum(['JobIndex', 'ServiceLogIndex']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexer/storage', (c) => { throw new Error('Not implemented') })
  .get('/indexer/status', (c) => { throw new Error('Not implemented') })
