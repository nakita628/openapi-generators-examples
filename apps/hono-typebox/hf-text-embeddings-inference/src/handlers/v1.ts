import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OpenAICompatRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/embeddings',
  tbValidator('json', OpenAICompatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
