import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema/',
  tbValidator(
    'query',
    Type.Object({ format: Type.Optional(FormatEnumSchema), lang: Type.Optional(LangEnumSchema) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
