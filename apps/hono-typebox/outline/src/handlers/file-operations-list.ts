import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const fileOperationsListHandler = new Hono().post(
  '/fileOperations.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        type: Type.Union([Type.Literal('export'), Type.Literal('import')], {
          description: 'The type of fileOperation',
          examples: ['export'],
        }),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
