import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const openSearchHandler = new Hono().get(
  '/OpenSearch',
  describeRoute({
    description:
      'This endpoint uses parameters from the OpenSearch 1.1 specification, as well as parameters from the OpenSearch Geo (1.0) and SRU (1.0) extensions.',
    operationId: 'open search',
    responses: {
      '200': {
        content: { 'application/atom+xml': { schema: resolver(z.string()) } },
        description: 'OK',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Search documents using the OpenSearch 1.1 Specification',
    tags: ['SwaggerDocs'],
  }),
  validator(
    'query',
    z.object({
      searchTerms: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      spatial: z.string().default('-180.0,-90.0,180.0,90.0').exactOptional(),
      sortKeys: z
        .enum([
          'score,,desc',
          'spatial_area,,asc',
          'spatial_area,,desc',
          'temporal_duration,,asc',
          'temporal_duration,,desc',
          'updated,,desc',
        ])
        .default('score,,desc')
        .exactOptional(),
      startDate: z.iso.date().exactOptional(),
      endDate: z.iso.date().exactOptional(),
      facetFilters: z.string().exactOptional(),
      source: z.enum(['NSIDC', 'ADE']).default('NSIDC').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
