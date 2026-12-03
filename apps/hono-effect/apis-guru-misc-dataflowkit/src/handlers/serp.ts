import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SerprequestSchema } from '../components'

export const serpHandler = new Hono().post(
  '/serp',
  sValidator('json', Schema.toStandardSchemaV1(SerprequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
