import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthAuthenticationsDeleteHandler = new Hono().post(
  '/oauthAuthentications.delete',
  sValidator(
    'json',
    z.object({ oauthClientId: z.uuid(), scope: z.array(z.string()).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
