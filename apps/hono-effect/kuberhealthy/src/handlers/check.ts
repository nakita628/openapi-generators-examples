import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReportSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'kh-run-uuid': Schema.String }))),
  sValidator('json', Schema.toStandardSchemaV1(ReportSchema)),
  (c) => { throw new Error('Not implemented') },
)
