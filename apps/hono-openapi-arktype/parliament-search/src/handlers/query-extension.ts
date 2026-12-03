import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ extension: "'atom' | 'rss' | 'html' | 'json'" })),
  validator(
    'query',
    type({
      q: 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'subdomains?': 'string',
      'inUrlPrefixes?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
