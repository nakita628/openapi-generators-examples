import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ChatRequestSchema, CompletionRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/chat/completions',
    sValidator('json', Schema.toStandardSchemaV1(ChatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/completions',
    sValidator('json', Schema.toStandardSchemaV1(CompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/models', (c) => { throw new Error('Not implemented') })
