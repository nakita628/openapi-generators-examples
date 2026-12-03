import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const dataAttributesListHandler = new Hono().post(
  '/dataAttributes.list',
  sValidator('json', type(PaginationSchema).and(SortingSchema)),
  (c) => { throw new Error('Not implemented') },
)
