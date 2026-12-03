import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OpenAIChatCompletionRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/models', (c) => { throw new Error('Not implemented') })
  .post('/v1/chat/completions', tbValidator('json', OpenAIChatCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
