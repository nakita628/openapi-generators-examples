import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const snapshotsHandler = new Hono()
  .get('/snapshots', (c) => { throw new Error('Not implemented') })
  .post(
    '/snapshots',
    sValidator('query', z.object({ wait: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:snapshot_name',
    sValidator('param', z.object({ snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:snapshot_name',
    sValidator('param', z.object({ snapshot_name: z.string() })),
    sValidator('query', z.object({ wait: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
