import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaginationSchema } from '../components'

export const starsListHandler = new Hono().post(
  '/stars.list',
  tbValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
