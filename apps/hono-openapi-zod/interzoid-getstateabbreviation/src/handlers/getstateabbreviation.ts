import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  describeRoute({
    description:
      'Gets a two-letter abbreviation for a state or province given a permutation of state or province data.',
    operationId: 'getstateabbreviation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                Abbreviation: z.string().exactOptional(),
                Code: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                State: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'State (or province) standardized two-letter abbreviation',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a two-letter abbreviation for a state or province name data',
    tags: ['State Data Standardization'],
  }),
  validator('query', z.object({ license: z.string(), state: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
