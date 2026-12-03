import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ReportCreateRequestSchema } from '../components'

export const reportHandler = new Hono().post(
  '/report/create',
  tbValidator('json', ReportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
