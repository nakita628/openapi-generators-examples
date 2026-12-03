import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema/',
  sValidator('query', v.partial(v.object({ format: FormatEnumSchema, lang: LangEnumSchema }))),
  (c) => { throw new Error('Not implemented') },
)
