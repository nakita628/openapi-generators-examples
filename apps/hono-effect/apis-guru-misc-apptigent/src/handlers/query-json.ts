import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputDataQuerySchema } from '../components'

export const queryJsonHandler = new Hono().post(
  '/QueryJSON',
  sValidator('json', Schema.toStandardSchemaV1(InputDataQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
