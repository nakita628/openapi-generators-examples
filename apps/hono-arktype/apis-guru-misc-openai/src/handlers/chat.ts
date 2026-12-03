import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateChatCompletionRequestSchema } from '../components'

export const chatHandler = new Hono().post(
  '/chat/completions',
  sValidator('json', CreateChatCompletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
