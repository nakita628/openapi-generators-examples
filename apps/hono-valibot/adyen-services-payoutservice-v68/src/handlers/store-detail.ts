import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoreDetailRequestSchema } from '../components'

export const storeDetailHandler = new Hono().post(
  '/storeDetail',
  sValidator('json', StoreDetailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
