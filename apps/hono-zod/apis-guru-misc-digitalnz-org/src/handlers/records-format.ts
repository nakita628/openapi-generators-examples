import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recordsFormatHandler = new Hono().get(
  '/records.:format',
  sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
  sValidator(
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
  sValidator('header', z.object({ 'authentication-token': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
