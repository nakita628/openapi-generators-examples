import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TechnicalCancelRequestSchema } from '../components'

export const technicalCancelHandler = new Hono().post(
  '/technicalCancel',
  sValidator('json', Schema.toStandardSchemaV1(TechnicalCancelRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
