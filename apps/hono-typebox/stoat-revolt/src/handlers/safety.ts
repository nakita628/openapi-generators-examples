import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DataReportContentSchema } from '../components'

export const safetyHandler = new Hono().post(
  '/safety/report',
  tbValidator('json', DataReportContentSchema),
  (c) => { throw new Error('Not implemented') },
)
