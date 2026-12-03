import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FormatEnumSchema } from '../components'

export const apiUsageHandler = new Hono().get(
  '/api_usage',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(FormatEnumSchema),
      delimiter: Type.Optional(Type.String({ default: ';' })),
      timezone: Type.Optional(Type.String({ default: 'UTC' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
