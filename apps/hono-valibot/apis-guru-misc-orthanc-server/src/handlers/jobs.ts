import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const jobsHandler = new Hono()
  .get('/jobs', sValidator('query', v.partial(v.object({ expand: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/cancel', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/pause', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/resubmit', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/resume', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/:id/:key',
    sValidator('param', v.object({ id: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
