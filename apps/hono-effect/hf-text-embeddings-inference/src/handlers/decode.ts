import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DecodeRequestSchema } from '../components'

export const decodeHandler = new Hono().post(
  '/decode',
  sValidator('json', Schema.toStandardSchemaV1(DecodeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
