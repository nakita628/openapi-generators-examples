import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })),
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
    v.object({ license: v.string(), firstname: v.string(), lastname: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
