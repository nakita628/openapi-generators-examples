import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const dataAttributesListHandler = new Hono().post(
  '/dataAttributes.list',
  sValidator('json', z.intersection(PaginationSchema, SortingSchema)),
  (c) => { throw new Error('Not implemented') },
)
