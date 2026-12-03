import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputTrimStringSchema } from '../components'

export const trimStringHandler = new Hono().post(
  '/TrimString',
  sValidator('json', Schema.toStandardSchemaV1(InputTrimStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
