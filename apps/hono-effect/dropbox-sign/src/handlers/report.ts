import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReportCreateRequestSchema } from '../components'

export const reportHandler = new Hono().post(
  '/report/create',
  sValidator('json', Schema.toStandardSchemaV1(ReportCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
