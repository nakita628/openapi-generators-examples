import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema, PaginationSchema } from '../components'

export const collectionsGroupMembershipsHandler = new Hono().post(
  '/collections.group_memberships',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'Identifier for the collection' }),
        query: Type.Optional(
          Type.String({
            description: 'Filter memberships by group names',
            examples: ['developers'],
          }),
        ),
        permission: Type.Optional(PermissionSchema),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
