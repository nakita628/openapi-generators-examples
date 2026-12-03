import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  sValidator(
    'query',
    z.object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      code: z.string(),
      redirect_uri: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
