import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ParserequestSchema } from '../components'

export const parseHandler = new Hono().post(
  '/parse',
  sValidator('json', Schema.toStandardSchemaV1(ParserequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
