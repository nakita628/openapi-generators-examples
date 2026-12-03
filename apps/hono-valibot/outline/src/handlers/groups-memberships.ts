import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema } from '../components'

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Group id'),
          v.metadata({ examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter memberships by user names'),
            v.metadata({ examples: ['jenny'] }),
          ),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
