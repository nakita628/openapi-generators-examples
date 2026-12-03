import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webauthHandler = new Hono().get(
  '/webauth',
  sValidator(
    'form',
    z.object({
      client_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Client Application ID' })
        .exactOptional(),
      id_transfer: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'ID of the transfer' })
        .exactOptional(),
      redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
      state: z.string().meta({ description: 'Optional state' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
