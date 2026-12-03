import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        id: type('string').describe('Group id'),
        'query?': type('string').describe('Filter memberships by user names'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
