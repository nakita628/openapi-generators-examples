import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntercomVersionSchema } from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/status/:job_id',
  sValidator('param', type({ job_id: 'string' })),
  sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
  (c) => { throw new Error('Not implemented') },
)
