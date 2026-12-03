import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const multipleTypesSingleExampleHandler = new Hono().post(
  '/multiple-types-single-example',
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
