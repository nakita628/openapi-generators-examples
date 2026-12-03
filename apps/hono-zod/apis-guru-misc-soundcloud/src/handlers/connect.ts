import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const connectHandler = new Hono().get(
  '/connect',
  sValidator(
    'query',
    z.object({
      client_id: z.string(),
      redirect_uri: z.string(),
      response_type: z.enum(['code', 'token', 'code_and_token']),
      scope: z.string(),
      state: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
