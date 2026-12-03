import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tokensHandler = new Hono()
  .get('/tokens/list/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/tokens/introspect',
    sValidator(
      'query',
      z.object({
        workspace: z.string().exactOptional(),
        path: z.string().exactOptional(),
        method: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/admin_reliance',
    sValidator(
      'json',
      z.object({
        workspace_ids: z.array(z.string()).exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        read_only: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
