import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  describeRoute({
    description: 'Gets page load performance from a specified geography\n',
    operationId: 'globalpageload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  Code: v.string(),
                  Contents: v.string(),
                  Credits: v.string(),
                  Origin: v.string(),
                  PageResponseStatus: v.string(),
                  Seconds: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'Page load performance measurement response',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'origin or url note found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary:
      'Gets page load (or an API call) performance from a specified global geography such as Paris, Tokyo, Virginia, Mumbai, Frankfurt, London, Seoul, California, Sao Paolo, and many more.',
    tags: ['Page Load Performance Time'],
  }),
  validator('query', v.object({ license: v.string(), origin: v.string(), url: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
