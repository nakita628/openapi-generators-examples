import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categorizedObjectNamesHandler = new Hono().get(
  '/categorized_object_names',
  tbValidator(
    'query',
    Type.Object({ object_type: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
