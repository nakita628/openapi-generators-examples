import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhooksHandler = new Hono().post(
  '/webhooks',
  tbValidator(
    'query',
    Type.Object({ workspace: Type.Optional(Type.String({ examples: ['{{workspace_id}}'] })) }),
  ),
  tbValidator(
    'json',
    Type.Object({
      webhook: Type.Optional(
        Type.Object({
          collection: Type.Optional(Type.String({ examples: ['{{collection_id}}'] })),
          name: Type.Optional(Type.String({ examples: ['{{webhook_name}}'] })),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
