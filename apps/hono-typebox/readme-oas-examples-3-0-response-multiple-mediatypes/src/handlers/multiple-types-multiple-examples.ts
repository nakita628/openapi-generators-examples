import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const multipleTypesMultipleExamplesHandler = new Hono().post(
  '/multiple-types-multiple-examples',
  tbValidator(
    'json',
    Type.Object({
      'string (format: date)': Type.Optional(Type.String({ format: 'date' })),
      'string (format: date-time)': Type.Optional(Type.String({ format: 'date-time' })),
      'string (format: string)': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
