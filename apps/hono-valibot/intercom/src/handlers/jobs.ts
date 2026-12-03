import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntercomVersionSchema } from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/status/:job_id',
  sValidator('param', v.object({ job_id: v.string() })),
  sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
  (c) => { throw new Error('Not implemented') },
)
