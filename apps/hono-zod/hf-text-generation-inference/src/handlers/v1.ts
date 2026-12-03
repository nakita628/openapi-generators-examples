import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ChatRequestSchema, CompletionRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/chat/completions', sValidator('json', ChatRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/completions', sValidator('json', CompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/models', (c) => { throw new Error('Not implemented') })
