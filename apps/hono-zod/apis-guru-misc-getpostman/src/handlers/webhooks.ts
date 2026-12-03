import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhooksHandler = new Hono().post(
  '/webhooks',
  sValidator(
    'query',
    z.object({
      workspace: z
        .string()
        .meta({ examples: ['{{workspace_id}}'] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      webhook: z
        .object({
          collection: z
            .string()
            .meta({ examples: ['{{collection_id}}'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['{{webhook_name}}'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
