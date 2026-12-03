import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredValueLoadRequestSchema } from '../components'

export const loadHandler = new Hono().post(
  '/load',
  sValidator('json', Schema.toStandardSchemaV1(StoredValueLoadRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
