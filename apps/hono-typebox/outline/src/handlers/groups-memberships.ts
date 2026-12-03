import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        id: Type.String({
          description: 'Group id',
          examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'],
        }),
        query: Type.Optional(
          Type.String({ description: 'Filter memberships by user names', examples: ['jenny'] }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
