import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema/',
  sValidator('query', type({ 'format?': FormatEnumSchema, 'lang?': LangEnumSchema })),
  (c) => { throw new Error('Not implemented') },
)
