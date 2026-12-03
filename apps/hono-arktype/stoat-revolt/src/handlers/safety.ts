import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DataReportContentSchema } from '../components'

export const safetyHandler = new Hono().post(
  '/safety/report',
  sValidator('json', DataReportContentSchema),
  (c) => { throw new Error('Not implemented') },
)
