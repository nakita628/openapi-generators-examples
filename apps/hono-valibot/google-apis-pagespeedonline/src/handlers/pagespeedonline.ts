import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pagespeedonlineHandler = new Hono().get(
  '/pagespeedonline/v5/runPagespeed',
  sValidator(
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
