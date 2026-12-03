import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const facetsHandler = new Hono().get(
  '/Facets',
  describeRoute({
    description:
      'In the NSIDC Search and Arctic Data Explorer interfaces, this endpoint is used in conjunction with /OpenSearch whenever a user submits a new search. Consequently, it has the same parameters as /OpenSearch.',
    operationId: 'facets',
    responses: {
      '200': {
        content: { 'application/nsidcfacets+xml': { schema: resolver(v.string()) } },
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
    v.object({
      searchTerms: v.optional(v.string()),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '25',
        ),
        v.metadata({ default: 25 }),
      ),
      startIndex: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      spatial: v.optional(v.string(), '-180.0,-90.0,180.0,90.0'),
      sortKeys: v.optional(
        v.picklist([
          'score,,desc',
          'spatial_area,,asc',
          'spatial_area,,desc',
          'temporal_duration,,asc',
          'temporal_duration,,desc',
          'updated,,desc',
        ]),
        'score,,desc',
      ),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      facetFilters: v.optional(v.string()),
      source: v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
