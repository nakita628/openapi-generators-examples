import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SendToPosFailedSchema } from '../components'

export const sendToPosFailedHandler = new Hono().post(
  '/send-to-pos-failed',
  sValidator('json', SendToPosFailedSchema),
  (c) => { throw new Error('Not implemented') },
)
