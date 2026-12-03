import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ChatCompletionRequestSchema, ToolExecuteRequestSchema } from '../components'

export const chatHandler = new Hono()
  .get('/chat/tools', (c) => { throw new Error('Not implemented') })
  .post('/chat/execute', tbValidator('json', ToolExecuteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/chat/completion', tbValidator('json', ChatCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
