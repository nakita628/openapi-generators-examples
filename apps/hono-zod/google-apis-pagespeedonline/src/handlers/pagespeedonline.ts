import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pagespeedonlineHandler = new Hono().get(
  '/pagespeedonline/v5/runPagespeed',
  sValidator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      url: z.string(),
      captchaToken: z.string().exactOptional(),
      category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'CATEGORY_UNSPECIFIED',
              'ACCESSIBILITY',
              'BEST_PRACTICES',
              'PERFORMANCE',
              'PWA',
              'SEO',
            ]),
          ),
        )
        .exactOptional(),
      locale: z.string().exactOptional(),
      strategy: z.enum(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE']).exactOptional(),
      utm_campaign: z.string().exactOptional(),
      utm_source: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
