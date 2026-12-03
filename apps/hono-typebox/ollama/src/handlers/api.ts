import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  .post('/api/generate', tbValidator('json', GenerateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/chat', tbValidator('json', ChatRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/embed', tbValidator('json', EmbedRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/tags', (c) => { throw new Error('Not implemented') })
  .get('/api/ps', (c) => { throw new Error('Not implemented') })
  .post('/api/show', tbValidator('json', ShowRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/create', tbValidator('json', CreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/blobs/:digest',
    tbValidator('param', Type.Object({ digest: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/blobs/:digest',
    tbValidator('param', Type.Object({ digest: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/copy', tbValidator('json', CopyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/pull', tbValidator('json', PullRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/push', tbValidator('json', PushRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', tbValidator('json', DeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/usage',
    tbValidator(
      'query',
      Type.Object({
        range: Type.Optional(
          Type.Union([Type.Literal('24h'), Type.Literal('7d'), Type.Literal('30d')], {
            default: '7d',
          }),
        ),
        scope: Type.Optional(
          Type.Union([Type.Literal('self'), Type.Literal('team')], { default: 'self' }),
        ),
        group_by: Type.Optional(Type.Literal('model')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/balance', (c) => { throw new Error('Not implemented') })
