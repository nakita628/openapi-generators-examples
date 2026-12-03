import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RegressionApiBodySchema } from '../components'

export const regressionHandler = new Hono().post(
  '/regression/api',
  sValidator('json', Schema.toStandardSchemaV1(RegressionApiBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
