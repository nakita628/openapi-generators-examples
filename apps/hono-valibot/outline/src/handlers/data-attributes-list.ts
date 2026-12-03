import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema, SortingSchema } from '../components'

export const dataAttributesListHandler = new Hono().post(
  '/dataAttributes.list',
  sValidator('json', v.intersect([PaginationSchema, SortingSchema])),
  (c) => { throw new Error('Not implemented') },
)
