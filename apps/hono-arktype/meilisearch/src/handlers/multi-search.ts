import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FederatedSearchSchema } from '../components'

export const multiSearchHandler = new Hono().post(
  '/multi-search',
  sValidator('json', FederatedSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
