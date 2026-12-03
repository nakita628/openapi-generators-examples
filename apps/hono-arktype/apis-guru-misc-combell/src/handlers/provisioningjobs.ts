import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  sValidator('param', type({ jobId: 'string' })),
  sValidator('query', type({ job_id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
