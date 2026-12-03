import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CloseStoresRequestSchema } from '../components'

export const closeStoresHandler = new Hono().post(
  '/closeStores',
  tbValidator('json', CloseStoresRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
