import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
