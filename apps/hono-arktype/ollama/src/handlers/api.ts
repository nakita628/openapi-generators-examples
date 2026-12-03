import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GenerateRequestSchema,
  ChatRequestSchema,
  EmbedRequestSchema,
  CreateRequestSchema,
  CopyRequestSchema,
  DeleteRequestSchema,
  PullRequestSchema,
  PushRequestSchema,
  ShowRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post('/api/generate', sValidator('json', GenerateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/chat', sValidator('json', ChatRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/embed', sValidator('json', EmbedRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/tags', (c) => { throw new Error('Not implemented') })
  .get('/api/ps', (c) => { throw new Error('Not implemented') })
  .post('/api/show', sValidator('json', ShowRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/create', sValidator('json', CreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/blobs/:digest', sValidator('param', type({ digest: 'string' })), (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/api/blobs/:digest', sValidator('param', type({ digest: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/copy', sValidator('json', CopyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/pull', sValidator('json', PullRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/push', sValidator('json', PushRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', sValidator('json', DeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/usage',
    sValidator(
      'query',
      type({
        'range?': "'24h' | '7d' | '30d'",
        'scope?': "'self' | 'team'",
        'group_by?': "'model'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/balance', (c) => { throw new Error('Not implemented') })
