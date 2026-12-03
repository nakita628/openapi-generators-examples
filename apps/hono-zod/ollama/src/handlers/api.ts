import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/api/blobs/:digest', sValidator('param', z.object({ digest: z.string() })), (c) => { throw new Error('Not implemented') })
  .on(
    'HEAD',
    '/api/blobs/:digest',
    sValidator('param', z.object({ digest: z.string() })),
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
      z.object({
        range: z.enum(['24h', '7d', '30d']).default('7d').exactOptional(),
        scope: z.enum(['self', 'team']).default('self').exactOptional(),
        group_by: z.literal('model').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/balance', (c) => { throw new Error('Not implemented') })
