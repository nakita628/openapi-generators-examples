import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailHandler = new Hono().post(
  '/email/enrich',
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
    z.object({ Email: z.string().exactOptional() }).meta({ examples: [{ Email: '' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
