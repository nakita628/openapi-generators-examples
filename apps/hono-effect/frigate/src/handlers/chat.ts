import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ChatCompletionRequestSchema, ToolExecuteRequestSchema } from '../components'

export const chatHandler = new Hono()
  .get('/chat/tools', (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/execute',
    sValidator('json', Schema.toStandardSchemaV1(ToolExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/completion',
    sValidator('json', Schema.toStandardSchemaV1(ChatCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
