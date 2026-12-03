import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PerfectpdfApiBodySchema } from '../components'

export const perfectpdfHandler = new Hono().post(
  '/perfectpdf/api',
  sValidator('json', Schema.toStandardSchemaV1(PerfectpdfApiBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
