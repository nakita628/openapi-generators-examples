import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const groupMembershipsListHandler = new Hono().post(
  '/groupMemberships.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        groupId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to memberships for a specific group.',
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
