import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaginationSchema } from '../components'

export const starsListHandler = new Hono().post(
  '/stars.list',
  sValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
