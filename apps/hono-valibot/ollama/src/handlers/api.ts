import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .post('/api/blobs/:digest', sValidator('param', v.object({ digest: v.string() })), (c) => { throw new Error('Not implemented') })
  .on(
    'HEAD',
    '/api/blobs/:digest',
    sValidator('param', v.object({ digest: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/copy', sValidator('json', CopyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/pull', sValidator('json', PullRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/push', sValidator('json', PushRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', sValidator('json', DeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/usage',
    sValidator(
      'query',
      v.object({
        range: v.optional(v.picklist(['24h', '7d', '30d']), '7d'),
        scope: v.optional(v.picklist(['self', 'team']), 'self'),
        group_by: v.optional(v.literal('model')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/balance', (c) => { throw new Error('Not implemented') })
