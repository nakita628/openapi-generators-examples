import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthAccessHandler = new Hono().get(
  '/oauth.access',
  sValidator(
    'query',
    z.object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      code: z.string().exactOptional(),
      redirect_uri: z.string().exactOptional(),
      single_channel: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
