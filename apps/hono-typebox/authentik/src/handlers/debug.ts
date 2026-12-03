import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ServerLogRequestSchema } from '../components'

export const debugHandler = new Hono().post(
  '/debug/log/',
  tbValidator('json', ServerLogRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
