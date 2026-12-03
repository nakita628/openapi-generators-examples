import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetStoresUnderAccountRequestSchema } from '../components'

export const getStoresUnderAccountHandler = new Hono().post(
  '/getStoresUnderAccount',
  tbValidator('json', GetStoresUnderAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
