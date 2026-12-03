import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema, PaginationSchema } from '../components'

export const documentsGroupMembershipsHandler = new Hono().post(
  '/documents.group_memberships',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
