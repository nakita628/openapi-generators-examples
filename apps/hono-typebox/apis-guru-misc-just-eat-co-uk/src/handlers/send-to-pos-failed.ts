import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SendToPosFailedSchema } from '../components'

export const sendToPosFailedHandler = new Hono().post(
  '/send-to-pos-failed',
  tbValidator('json', SendToPosFailedSchema),
  (c) => { throw new Error('Not implemented') },
)
