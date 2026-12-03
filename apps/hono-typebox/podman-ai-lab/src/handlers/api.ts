import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  PullRequestSchema,
  ShowRequestSchema,
  GenerateRequestSchema,
  ChatRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/tags', (c) => { throw new Error('Not implemented') })
  .post('/api/pull', tbValidator('json', PullRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/show', tbValidator('json', ShowRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/generate', tbValidator('json', GenerateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/chat', tbValidator('json', ChatRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/ps', (c) => { throw new Error('Not implemented') })
