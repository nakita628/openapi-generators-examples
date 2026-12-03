import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaginationSchema } from '../components'

export const userMembershipsListHandler = new Hono().post(
  '/userMemberships.list',
  tbValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
