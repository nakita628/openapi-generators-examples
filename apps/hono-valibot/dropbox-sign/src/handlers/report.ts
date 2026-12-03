import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReportCreateRequestSchema } from '../components'

export const reportHandler = new Hono().post(
  '/report/create',
  sValidator('json', ReportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
