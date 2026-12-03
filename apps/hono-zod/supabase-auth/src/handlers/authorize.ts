import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    z.object({
      provider: z.string().regex(/^[a-zA-Z0-9]+$/),
      scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
      invite_token: z.string().exactOptional(),
      redirect_to: z.url().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
