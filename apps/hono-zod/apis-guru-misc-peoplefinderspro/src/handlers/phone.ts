import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const phoneHandler = new Hono().post(
  '/phone/enrich',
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
    z.object({ Phone: z.string().exactOptional() }).meta({ examples: [{ Phone: '' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
