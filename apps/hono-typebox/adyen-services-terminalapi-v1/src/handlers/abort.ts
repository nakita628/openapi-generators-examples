import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AbortRequestSchema } from '../components'

export const abortHandler = new Hono().post(
  '/abort',
  tbValidator('json', AbortRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
