import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const groupMembershipsListHandler = new Hono().post(
  '/groupMemberships.list',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        'groupId?': type('string.uuid').describe('Filter to memberships for a specific group.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
