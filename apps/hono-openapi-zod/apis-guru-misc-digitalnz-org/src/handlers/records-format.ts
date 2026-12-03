import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RecordSchema, FieldErrorResponse, KeyErrorResponse } from '../components'

export const recordsFormatHandler = new Hono().get(
  '/records.:format',
  describeRoute({
    description: 'This is the main search endpoint allowing queries against the records database.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                facets: z
                  .record(z.string(), z.record(z.string(), z.int()))
                  .meta({
                    description:
                      'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
                    examples: [
                      {
                        display_collection: {
                          'Canterbury Museum': 39109,
                          'Figure.NZ': 40185,
                          'Napier Public Libraries': 39343,
                        },
                        year: { '1997': 4, '1998': 10, '1999': 16 },
                      },
                    ],
                  })
                  .exactOptional(),
                page: z
                  .int()
                  .meta({ description: 'Current page.', examples: [3] })
                  .exactOptional(),
                per_page: z
                  .int()
                  .meta({
                    description: 'Requested amount of records shown per page of results.',
                    examples: [20],
                  })
                  .exactOptional(),
                records: z.array(RecordSchema).exactOptional(),
                request_url: z
                  .string()
                  .meta({
                    description: 'The URL of current page of results.',
                    examples: [
                      'https://api.digitalnz.org/v3/records.json?per_page=10&facets_per_page=100&facets=category&text=Wainuiomata',
                    ],
                  })
                  .exactOptional(),
                result_count: z
                  .int()
                  .meta({
                    description: 'Total number of matching search results.',
                    examples: [8190],
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'search results matching criteria',
      },
      '400': FieldErrorResponse,
      '403': KeyErrorResponse,
    },
    summary: 'Run queries against DigitalNZ metadata search service.',
    tags: ['API calls'],
  }),
  validator('param', z.object({ format: z.enum(['json', 'xml']) })),
  validator(
    'query',
    z.object({
      text: z.string().exactOptional(),
      'and[category][]': z
        .enum([
          'Newspapers',
          'Images',
          'Books',
          'Articles',
          'Journals',
          'Archives',
          'Audio',
          'Other',
          'Manuscripts',
          'Reference sources',
          'Research papers',
          'Videos',
          'Music Score',
          'Groups',
          'Data',
          'Websites',
          'Sets',
        ])
        .exactOptional(),
      'and[content_partner][]': z.string().exactOptional(),
      'and[primary_collection][]': z.string().exactOptional(),
      'and[collection][]': z.string().exactOptional(),
      'and[usage][]': z
        .enum(['Share', 'Modify', 'Use commercially', 'All rights reserved', 'Unknown'])
        .exactOptional(),
      'and[subject][]': z.string().exactOptional(),
      'and[dc_type][]': z.string().exactOptional(),
      'and[format][]': z.string().exactOptional(),
      'and[placename][]': z.string().exactOptional(),
      'and[creator][]': z.string().exactOptional(),
      'and[title][]': z.string().exactOptional(),
      'and[date]': z.string().exactOptional(),
      'and[year]': z.string().exactOptional(),
      'and[decade]': z.string().exactOptional(),
      'and[century]': z.string().exactOptional(),
      'without[{filter_field}]': z.string().exactOptional(),
      'and[or][{filter_field}][]': z.string().exactOptional(),
      'and[is_commercial_use]': z.stringbool().exactOptional(),
      'and[has_large_thumbnail_url]': z.literal('Y').exactOptional(),
      'and[has_lat_lng]': z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
      geo_bbox: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      sort: z.enum(['syndication_date', 'date']).exactOptional(),
      direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(20)
        .exactOptional(),
      facets: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'category',
              'content_partner',
              'display_collection',
              'collection',
              'creator',
              'placename',
              'date',
              'year',
              'decade',
              'century',
              'language',
              'rights',
              'usage',
              'copyright',
              'subject',
              'format',
              'dc_type',
            ]),
          ),
        )
        .exactOptional(),
      facets_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      facets_per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(350),
        )
        .default(10)
        .exactOptional(),
      exclude_filters_from_facets: z.stringbool().default(false).exactOptional(),
    }),
  ),
  validator('header', z.object({ 'authentication-token': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
