import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PermissionSchema, PaginationSchema } from '../components'

export const documentsGroupMembershipsHandler = new Hono().post(
  '/documents.group_memberships',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.description('Filter memberships by group names'))),
        permission: v.optional(PermissionSchema),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
