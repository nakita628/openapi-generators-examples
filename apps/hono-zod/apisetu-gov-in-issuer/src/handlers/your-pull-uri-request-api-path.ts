import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const yourPullUriRequestApiPathHandler = new Hono().post(
  '/Your Pull URI Request API Path',
  sValidator(
    'header',
    z.object({
      'content-type': z.string().exactOptional(),
      'x-digilocker-hmac': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
