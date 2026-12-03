import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetStoresUnderAccountRequestSchema } from '../components'

export const getStoresUnderAccountHandler = new Hono().post(
  '/getStoresUnderAccount',
  sValidator('json', GetStoresUnderAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
