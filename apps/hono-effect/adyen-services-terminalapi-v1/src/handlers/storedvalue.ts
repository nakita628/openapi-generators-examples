import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredValueRequestSchema } from '../components'

export const storedvalueHandler = new Hono().post(
  '/storedvalue',
  sValidator('json', Schema.toStandardSchemaV1(StoredValueRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
