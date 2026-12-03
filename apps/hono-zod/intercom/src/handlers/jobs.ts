import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/status/:job_id',
  sValidator('param', z.object({ job_id: z.string() })),
  sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
