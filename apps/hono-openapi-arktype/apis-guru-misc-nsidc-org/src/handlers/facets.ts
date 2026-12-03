import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const facetsHandler = new Hono().get(
  '/Facets',
  describeRoute({
    description:
      'In the NSIDC Search and Arctic Data Explorer interfaces, this endpoint is used in conjunction with /OpenSearch whenever a user submits a new search. Consequently, it has the same parameters as /OpenSearch.',
    operationId: 'facets',
    responses: {
      '200': {
        content: { 'application/nsidcfacets+xml': { schema: resolver(type('string')) } },
        description: 'OK',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'View the facet information corresponding to a search',
    tags: ['SwaggerDocs'],
  }),
  validator(
    'query',
    type({
      'searchTerms?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'spatial?': 'string',
      'sortKeys?':
        "'score,,desc' | 'spatial_area,,asc' | 'spatial_area,,desc' | 'temporal_duration,,asc' | 'temporal_duration,,desc' | 'updated,,desc'",
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'facetFilters?': 'string',
      'source?': "'NSIDC' | 'ADE'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
