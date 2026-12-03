import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListSourceLocationsResponseSchema } from '../components'

export const sourceLocationsHandler = new Hono().get(
  '/sourceLocations',
  describeRoute({
    operationId: 'ListSourceLocations',
    description:
      'Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSourceLocationsResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        nextToken: v.string(),
        MaxResults: v.string(),
        NextToken: v.string(),
      }),
    ),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
