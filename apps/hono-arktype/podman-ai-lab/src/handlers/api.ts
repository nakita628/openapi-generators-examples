import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  PullRequestSchema,
  ShowRequestSchema,
  GenerateRequestSchema,
  ChatRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/tags', (c) => { throw new Error('Not implemented') })
  .post('/api/pull', sValidator('json', PullRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/show', sValidator('json', ShowRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/generate', sValidator('json', GenerateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/chat', sValidator('json', ChatRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/ps', (c) => { throw new Error('Not implemented') })
