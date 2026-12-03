import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhooksHandler = new Hono().post(
  '/webhooks',
  sValidator(
    'query',
    v.partial(
      v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        webhook: v.partial(
          v.object({
            collection: v.pipe(v.string(), v.metadata({ examples: ['{{collection_id}}'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['{{webhook_name}}'] })),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
