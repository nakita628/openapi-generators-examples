import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ServerLogRequestSchema } from '../components'

export const debugHandler = new Hono().post(
  '/debug/log/',
  sValidator('json', ServerLogRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
