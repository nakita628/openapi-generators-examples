import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jobsHandler = new Hono()
  .post('/jobs/:job-id/cancel', sValidator('param', type({ 'job-id': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:job_id', sValidator('param', type({ job_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
