import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SendRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  tbValidator('json', SendRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
