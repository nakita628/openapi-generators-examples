import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JobSubmitRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/jobs', (c) => { throw new Error('Not implemented') })
  .post('/api/jobs', sValidator('json', JobSubmitRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:submission_id',
    sValidator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:submission_id',
    sValidator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:submission_id/stop',
    sValidator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs',
    sValidator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs/tail',
    sValidator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
