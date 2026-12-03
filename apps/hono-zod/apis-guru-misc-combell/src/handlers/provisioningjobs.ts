import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  sValidator('param', z.object({ jobId: z.string() })),
  sValidator('query', z.object({ job_id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
