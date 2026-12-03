import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema/',
  sValidator(
    'query',
    z.object({ format: FormatEnumSchema.exactOptional(), lang: LangEnumSchema.exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
