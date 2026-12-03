import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recordsFormatHandler = new Hono().get(
  '/records.:format',
  sValidator('param', type({ format: "'json' | 'xml'" })),
  sValidator(
    'query',
    type({
      'text?': 'string',
      'and[category][]?': type.enumerated(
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
      ),
      'and[content_partner][]?': 'string',
      'and[primary_collection][]?': 'string',
      'and[collection][]?': 'string',
      'and[usage][]?':
        "'Share' | 'Modify' | 'Use commercially' | 'All rights reserved' | 'Unknown'",
      'and[subject][]?': 'string',
      'and[dc_type][]?': 'string',
      'and[format][]?': 'string',
      'and[placename][]?': 'string',
      'and[creator][]?': 'string',
      'and[title][]?': 'string',
      'and[date]?': 'string',
      'and[year]?': 'string',
      'and[decade]?': 'string',
      'and[century]?': 'string',
      'without[{filter_field}]?': 'string',
      'and[or][{filter_field}][]?': 'string',
      'and[is_commercial_use]?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'and[has_large_thumbnail_url]?': "'Y'",
      'and[has_lat_lng]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'geo_bbox?': 'string',
      'fields?': 'string',
      'sort?': "'syndication_date' | 'date'",
      'direction?': "'asc' | 'desc'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'facets?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'facets_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'facets_per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 350'),
      'exclude_filters_from_facets?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  sValidator('header', type({ 'authentication-token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
