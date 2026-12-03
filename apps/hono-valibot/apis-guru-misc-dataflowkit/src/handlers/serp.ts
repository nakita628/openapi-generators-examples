import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SerprequestSchema } from '../components'

export const serpHandler = new Hono().post(
  '/serp',
  sValidator('json', SerprequestSchema),
  (c) => { throw new Error('Not implemented') },
)
