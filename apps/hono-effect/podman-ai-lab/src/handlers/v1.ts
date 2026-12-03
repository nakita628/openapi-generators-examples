import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OpenAIChatCompletionRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/models', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/chat/completions',
    sValidator('json', Schema.toStandardSchemaV1(OpenAIChatCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
