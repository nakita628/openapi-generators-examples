import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const basicHandler = new Hono().get(
  '/basic/:format',
  tbValidator(
    'param',
    Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      number: Type.String({ pattern: '^[0-9-+\\(\\)\\s]*$' }),
      country: Type.Optional(Type.String({ pattern: '[A-Z]{2}' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
