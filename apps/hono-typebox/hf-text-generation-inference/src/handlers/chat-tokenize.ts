import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ChatRequestSchema } from '../components'

export const chatTokenizeHandler = new Hono().post(
  '/chat_tokenize',
  tbValidator('json', ChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
