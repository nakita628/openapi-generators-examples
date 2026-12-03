import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateChatCompletionRequestSchema } from '../components'

export const chatHandler = new Hono().post(
  '/chat/completions',
  tbValidator('json', CreateChatCompletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
