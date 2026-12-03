import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'facets?': type({ '[string]': type({ '[string]': 'number.integer' }) }).describe(
                  'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
                ),
                'page?': type('number.integer').describe('Current page.'),
                'per_page?': type('number.integer').describe(
                  'Requested amount of records shown per page of results.',
                ),
                'records?': type(RecordSchema).array(),
                'request_url?': type('string').describe('The URL of current page of results.'),
                'result_count?': type('number.integer').describe(
                  'Total number of matching search results.',
                ),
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
  validator('param', type({ format: "'json' | 'xml'" })),
  validator(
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
  validator('header', type({ 'authentication-token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
