import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JobSubmitRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/jobs', (c) => { throw new Error('Not implemented') })
  .post('/api/jobs', sValidator('json', JobSubmitRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:submission_id',
    sValidator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:submission_id',
    sValidator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:submission_id/stop',
    sValidator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs',
    sValidator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs/tail',
    sValidator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
