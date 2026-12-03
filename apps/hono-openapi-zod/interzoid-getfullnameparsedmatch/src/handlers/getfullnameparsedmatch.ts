import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  describeRoute({
    description:
      'Gets a similarity key for matching purposes for parsed full name data, where the first name and last name are split into separate fields in the source data rather than combined.',
    operationId: 'getfullnameparsedmatch',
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
        description: 'Generated similarity key for parsed full name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for parsed full name data',
    tags: ['Full Name Parsed Similarity Key'],
  }),
  validator(
    'query',
    z.object({ license: z.string(), firstname: z.string(), lastname: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
