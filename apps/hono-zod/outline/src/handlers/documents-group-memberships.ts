import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PermissionSchema, PaginationSchema } from '../components'

export const documentsGroupMembershipsHandler = new Hono().post(
  '/documents.group_memberships',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by group names' })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
