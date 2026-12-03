import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'Code?': 'string',
                'Contents?': 'string',
                'Credits?': 'string',
                'Origin?': 'string',
                'PageResponseStatus?': 'string',
                'Seconds?': 'string',
              }),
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
  validator('query', type({ license: 'string', origin: 'string', url: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
