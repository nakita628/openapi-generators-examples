import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono().get(
  '/oauth',
  sValidator(
    'query',
    z.object({
      response_type: z.literal('code'),
      client_id: z.string(),
      redirect_uri: z.string(),
      code_challenge_method: z.literal('S256'),
      code_challenge: z.string(),
      scope: z.string().exactOptional(),
      username: z.string().exactOptional(),
      state: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
