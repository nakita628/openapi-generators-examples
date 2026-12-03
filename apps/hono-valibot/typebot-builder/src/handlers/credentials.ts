import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    sValidator(
      'query',
      v.object({
        redirectUrl: v.optional(v.string()),
        workspaceId: v.string(),
        typebotId: v.optional(v.string()),
        blockId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    sValidator('query', v.object({ code: v.string(), state: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
