import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      url: v.string(),
      captchaToken: v.optional(v.string()),
      category: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'CATEGORY_UNSPECIFIED',
              'ACCESSIBILITY',
              'BEST_PRACTICES',
              'PERFORMANCE',
              'PWA',
              'SEO',
            ]),
          ),
        ),
      ),
      locale: v.optional(v.string()),
      strategy: v.optional(v.picklist(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE'])),
      utm_campaign: v.optional(v.string()),
      utm_source: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
