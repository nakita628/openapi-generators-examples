import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        id: z
          .string()
          .meta({ description: 'Group id', examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
