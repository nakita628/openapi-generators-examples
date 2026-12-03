import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FederatedSearchSchema } from '../components'

export const multiSearchHandler = new Hono().post(
  '/multi-search',
  tbValidator('json', FederatedSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
