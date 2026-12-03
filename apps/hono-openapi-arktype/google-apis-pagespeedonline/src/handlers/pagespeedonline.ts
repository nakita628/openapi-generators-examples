import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PagespeedApiPagespeedResponseV5Schema } from '../components'

export const pagespeedonlineHandler = new Hono().get(
  '/pagespeedonline/v5/runPagespeed',
  describeRoute({
    description:
      'Runs PageSpeed analysis on the page at the specified URL, and returns PageSpeed scores, a list of suggestions to make that page faster, and other information.',
    operationId: 'pagespeedonline.pagespeedapi.runpagespeed',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(PagespeedApiPagespeedResponseV5Schema) },
        },
        description: 'Successful response',
      },
    },
    security: [{ Oauth2: ['openid'], Oauth2c: ['openid'] }],
    tags: ['pagespeedapi'],
  }),
  validator(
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
