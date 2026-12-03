import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PermissionSchema, PaginationSchema } from '../components'

export const collectionsGroupMembershipsHandler = new Hono().post(
  '/collections.group_memberships',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by group names', examples: ['developers'] })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
