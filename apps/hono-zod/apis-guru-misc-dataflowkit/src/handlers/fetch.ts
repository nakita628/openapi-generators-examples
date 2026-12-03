import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FetchrequestSchema } from '../components'

export const fetchHandler = new Hono().post(
  '/fetch',
  sValidator('json', FetchrequestSchema),
  (c) => { throw new Error('Not implemented') },
)
