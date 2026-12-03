import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AbortRequestSchema } from '../components'

export const abortHandler = new Hono().post(
  '/abort',
  sValidator('json', AbortRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
