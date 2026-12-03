import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  sValidator(
    'query',
    z.object({
      frontendApi: z.string().exactOptional(),
      frontend_api: z.string().exactOptional(),
      publishable_key: z.string().exactOptional(),
      proxy_url: z.string().exactOptional(),
      domain: z.string().exactOptional(),
      sign_in_url: z.string().exactOptional(),
      use_domain_for_script: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
