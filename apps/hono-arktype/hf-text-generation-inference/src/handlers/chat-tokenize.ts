import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ChatRequestSchema } from '../components'

export const chatTokenizeHandler = new Hono().post(
  '/chat_tokenize',
  sValidator('json', ChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
