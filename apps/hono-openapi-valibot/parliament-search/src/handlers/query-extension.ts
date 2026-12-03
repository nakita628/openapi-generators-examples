import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ extension: v.picklist(['atom', 'rss', 'html', 'json']) })),
  validator(
    'query',
    v.object({
      q: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      subdomains: v.optional(v.string()),
      inUrlPrefixes: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
