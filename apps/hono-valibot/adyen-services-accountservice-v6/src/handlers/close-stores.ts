import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CloseStoresRequestSchema } from '../components'

export const closeStoresHandler = new Hono().post(
  '/closeStores',
  sValidator('json', CloseStoresRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
