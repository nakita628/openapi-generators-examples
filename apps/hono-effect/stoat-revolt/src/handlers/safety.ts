import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DataReportContentSchema } from '../components'

export const safetyHandler = new Hono().post(
  '/safety/report',
  sValidator('json', Schema.toStandardSchemaV1(DataReportContentSchema)),
  (c) => { throw new Error('Not implemented') },
)
