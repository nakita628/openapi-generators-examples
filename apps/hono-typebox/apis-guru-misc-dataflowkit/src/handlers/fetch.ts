import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FetchrequestSchema } from '../components'

export const fetchHandler = new Hono().post(
  '/fetch',
  tbValidator('json', FetchrequestSchema),
  (c) => { throw new Error('Not implemented') },
)
