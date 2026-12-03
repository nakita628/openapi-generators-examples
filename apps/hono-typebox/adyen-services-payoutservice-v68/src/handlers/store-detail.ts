import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoreDetailRequestSchema } from '../components'

export const storeDetailHandler = new Hono().post(
  '/storeDetail',
  tbValidator('json', StoreDetailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
