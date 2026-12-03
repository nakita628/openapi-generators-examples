import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TokenizeRequestSchema } from '../components'

export const tokenizeHandler = new Hono().post(
  '/tokenize',
  sValidator('json', Schema.toStandardSchemaV1(TokenizeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
