import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SendRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  sValidator('json', SendRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
