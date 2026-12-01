import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CallbackRequestSchema } from '../components'

export const callbackHandler = new Hono().post(
  '/callback',
  tbValidator('json', CallbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
