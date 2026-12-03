import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  PullRequestSchema,
  ShowRequestSchema,
  GenerateRequestSchema,
  ChatRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/tags', (c) => { throw new Error('Not implemented') })
  .post('/api/pull', sValidator('json', Schema.toStandardSchemaV1(PullRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post('/api/show', sValidator('json', Schema.toStandardSchemaV1(ShowRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/generate',
    sValidator('json', Schema.toStandardSchemaV1(GenerateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/chat', sValidator('json', Schema.toStandardSchemaV1(ChatRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get('/api/ps', (c) => { throw new Error('Not implemented') })
