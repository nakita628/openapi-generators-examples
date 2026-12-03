import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateChatCompletionRequestSchema } from '../components'

export const chatHandler = new Hono().post(
  '/chat/completions',
  sValidator('json', Schema.toStandardSchemaV1(CreateChatCompletionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
