import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FormatQueryPostInputBodySchema } from '../components'

export const formatQueryHandler = new Hono()
  .get(
    '/format_query',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/format_query',
    sValidator('form', Schema.toStandardSchemaV1(FormatQueryPostInputBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
