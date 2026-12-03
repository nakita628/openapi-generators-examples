import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PredictRequestSchema } from '../components'

export const predictHandler = new Hono().post(
  '/predict',
  sValidator('json', Schema.toStandardSchemaV1(PredictRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
