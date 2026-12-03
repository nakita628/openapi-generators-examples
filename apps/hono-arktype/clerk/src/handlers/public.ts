import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  sValidator(
    'query',
    type({
      'frontendApi?': 'string',
      'frontend_api?': 'string',
      'publishable_key?': 'string',
      'proxy_url?': 'string',
      'domain?': 'string',
      'sign_in_url?': 'string',
      'use_domain_for_script?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
