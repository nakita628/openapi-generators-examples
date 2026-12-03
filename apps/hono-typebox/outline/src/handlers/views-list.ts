import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const viewsListHandler = new Hono().post(
  '/views.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        documentId: Type.String({
          format: 'uuid',
          description: 'The document ID to retrieve views for',
        }),
        includeSuspended: Type.Optional(
          Type.Boolean({
            description: 'Whether to include views from suspended users',
            default: false,
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
