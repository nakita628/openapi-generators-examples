import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  describeRoute({
    operationId: 'GetPublicInterstitial',
    security: [],
    summary: 'Returns the markup for the interstitial page',
    description:
      "The Clerk interstitial endpoint serves an html page that loads clerk.js in order to check the user's authentication state.\nIt is used by Clerk SDKs when the user's authentication state cannot be immediately determined.",
    tags: ['Miscellaneous'],
    responses: {
      '200': { description: 'The interstitial page markup' },
      '400': { description: 'A required query parameter is missing' },
      '500': { description: 'An infinite redirect loop was detected' },
    },
  }),
  validator(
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
