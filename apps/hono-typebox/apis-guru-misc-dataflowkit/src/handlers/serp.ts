import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SerprequestSchema } from '../components'

export const serpHandler = new Hono().post(
  '/serp',
  tbValidator('json', SerprequestSchema),
  (c) => { throw new Error('Not implemented') },
)
