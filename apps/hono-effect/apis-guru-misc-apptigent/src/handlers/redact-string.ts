import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputRedactStringSchema } from '../components'

export const redactStringHandler = new Hono().post(
  '/RedactString',
  sValidator('json', Schema.toStandardSchemaV1(InputRedactStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
