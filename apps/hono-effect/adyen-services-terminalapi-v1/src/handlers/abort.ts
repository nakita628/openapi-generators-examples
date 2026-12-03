import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AbortRequestSchema } from '../components'

export const abortHandler = new Hono().post(
  '/abort',
  sValidator('json', Schema.toStandardSchemaV1(AbortRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
