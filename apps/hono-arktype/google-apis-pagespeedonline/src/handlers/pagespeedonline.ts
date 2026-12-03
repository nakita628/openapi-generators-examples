import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pagespeedonlineHandler = new Hono().get(
  '/pagespeedonline/v5/runPagespeed',
  sValidator(
    'query',
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      url: 'string',
      'captchaToken?': 'string',
      'category?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'CATEGORY_UNSPECIFIED' | 'ACCESSIBILITY' | 'BEST_PRACTICES' | 'PERFORMANCE' | 'PWA' | 'SEO'",
        ).array(),
      ),
      'locale?': 'string',
      'strategy?': "'STRATEGY_UNSPECIFIED' | 'DESKTOP' | 'MOBILE'",
      'utm_campaign?': 'string',
      'utm_source?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
