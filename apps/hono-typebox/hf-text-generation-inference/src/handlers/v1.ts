import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ChatRequestSchema, CompletionRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/chat/completions', tbValidator('json', ChatRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/completions', tbValidator('json', CompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/models', (c) => { throw new Error('Not implemented') })
