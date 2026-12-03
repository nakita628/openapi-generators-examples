import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { QueryRequestSchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  sValidator('json', Schema.toStandardSchemaV1(QueryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
