import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntercomVersionSchema } from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/status/:job_id',
  tbValidator('param', Type.Object({ job_id: Type.String() })),
  tbValidator('header', Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  (c) => { throw new Error('Not implemented') },
)
