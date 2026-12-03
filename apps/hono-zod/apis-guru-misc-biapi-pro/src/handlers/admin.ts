import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  sValidator(
    'form',
    z.object({
      duration: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
        })
        .exactOptional(),
      scope: z
        .string()
        .meta({ description: 'scope requested for the token (default: config)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
