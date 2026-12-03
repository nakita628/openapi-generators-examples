import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    sValidator(
      'query',
      z.object({
        redirectUrl: z.string().exactOptional(),
        workspaceId: z.string(),
        typebotId: z.string().exactOptional(),
        blockId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    sValidator('query', z.object({ code: z.string(), state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
