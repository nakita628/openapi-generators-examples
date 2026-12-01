import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CallbackRequestSchema } from '../components'

export const callbackHandler = new Hono().post(
  '/callback',
  sValidator('json', CallbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
