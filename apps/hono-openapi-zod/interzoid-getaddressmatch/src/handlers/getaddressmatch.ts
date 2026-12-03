import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  describeRoute({
    description: 'Gets a similarity key for matching purposes for street address data\n',
    operationId: 'getaddressmatch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                Code: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                Simkey: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'Generated similarity key for address data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for address data',
    tags: ['Street Address Similarity Key'],
  }),
  validator('query', z.object({ license: z.string(), address: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
