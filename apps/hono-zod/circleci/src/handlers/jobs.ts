import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jobsHandler = new Hono()
  .post('/jobs/:job-id/cancel', sValidator('param', z.object({ 'job-id': z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:job_id', sValidator('param', z.object({ job_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
