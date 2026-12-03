import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema, PaginationSchema } from '../components'

export const collectionsGroupMembershipsHandler = new Hono().post(
  '/collections.group_memberships',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
