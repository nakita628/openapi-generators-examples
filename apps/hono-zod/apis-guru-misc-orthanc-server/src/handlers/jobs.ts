import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jobsHandler = new Hono()
  .get('/jobs', sValidator('query', z.object({ expand: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/cancel', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/pause', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/resubmit', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/resume', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/:id/:key',
    sValidator('param', z.object({ id: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
