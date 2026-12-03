import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const groupsListHandler = new Hono().post(
  '/groups.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe('Filter to groups including a specific user'),
        'externalId?': type('string.uuid').describe('Filter to groups matching an external ID'),
        'query?': type('string.uuid').describe('Filter to groups matching a search query'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
