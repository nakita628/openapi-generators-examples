import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
