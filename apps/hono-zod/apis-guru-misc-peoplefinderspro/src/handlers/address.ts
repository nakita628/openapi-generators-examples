import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const addressHandler = new Hono().post(
  '/address/autocomplete',
  sValidator(
    'header',
    z.object({
      'galaxy-ap-name': z.string().exactOptional(),
      'galaxy-ap-password': z.string().exactOptional(),
      'galaxy-search-type': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({ Input: z.string().exactOptional() }).meta({ examples: [{ Input: '1821 Q' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
