import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaginationSchema } from '../components'

export const userMembershipsListHandler = new Hono().post(
  '/userMemberships.list',
  sValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
