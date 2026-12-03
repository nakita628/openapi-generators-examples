import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OpenAICompatRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/embeddings',
  sValidator('json', Schema.toStandardSchemaV1(OpenAICompatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
