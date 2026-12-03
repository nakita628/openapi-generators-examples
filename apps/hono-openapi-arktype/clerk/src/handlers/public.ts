import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
