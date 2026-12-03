import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const fileOperationsListHandler = new Hono().post(
  '/fileOperations.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({ type: type("'export' | 'import'").describe('The type of fileOperation') }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
