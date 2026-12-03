import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ParseQueryPostInputBodySchema } from '../components'

export const parseQueryHandler = new Hono()
  .get(
    '/parse_query',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parse_query',
    sValidator('form', Schema.toStandardSchemaV1(ParseQueryPostInputBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
