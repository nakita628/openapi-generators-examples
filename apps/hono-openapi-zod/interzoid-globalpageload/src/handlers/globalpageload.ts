import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                Code: z.string().exactOptional(),
                Contents: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                Origin: z.string().exactOptional(),
                PageResponseStatus: z.string().exactOptional(),
                Seconds: z.string().exactOptional(),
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
  validator('query', z.object({ license: z.string(), origin: z.string(), url: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
