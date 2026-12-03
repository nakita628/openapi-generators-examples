import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { SearchResponseResponse } from '../components'

export const queryExtensionHandler = new Hono().get(
  '/query.:extension',
  describeRoute({
    externalDocs: {
      description: 'OpenSearch github repository',
      url: 'https://github.com/dewitt/opensearch/blob/master/opensearch-1-1-draft-6.md#opensearch-response-elements',
    },
    responses: { '200': SearchResponseResponse },
    summary: 'Search results',
    tags: ['Query'],
  }),
  validator('param', z.object({ extension: z.enum(['atom', 'rss', 'html', 'json']) })),
  validator(
    'query',
    z.object({
      q: z.string(),
      start: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      subdomains: z.string().exactOptional(),
      inUrlPrefixes: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
