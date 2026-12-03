import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    z.object({
      response_type: z.literal('code'),
      client_id: z.string(),
      redirect_uri: z.url().exactOptional(),
      state: z.string().exactOptional(),
      scope: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
