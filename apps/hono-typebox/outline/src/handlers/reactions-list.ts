import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const reactionsListHandler = new Hono().post(
  '/reactions.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        commentId: Type.String({
          format: 'uuid',
          description: 'Identifier for the comment to list reactions for.',
        }),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
