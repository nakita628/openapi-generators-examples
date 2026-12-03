import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  sValidator(
    'query',
    v.partial(
      v.object({
        frontendApi: v.string(),
        frontend_api: v.string(),
        publishable_key: v.string(),
        proxy_url: v.string(),
        domain: v.string(),
        sign_in_url: v.string(),
        use_domain_for_script: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
