import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RecordSchema } from '../components'

const t = initTRPC.create()

export const recordsFormatRouter = t.router({
  getRecordsFormat: t.procedure
    .input(
      type({
        format: "'json' | 'xml'",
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
        'and[is_commercial_use]?': 'boolean',
        'and[has_large_thumbnail_url]?': "'Y'",
        'and[has_lat_lng]?': 'true | false',
        'geo_bbox?': 'string',
        'fields?': 'string',
        'sort?': "'syndication_date' | 'date'",
        'direction?': "'asc' | 'desc'",
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 100',
        'facets?': type(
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
        'facets_page?': 'number.integer >= 1',
        'facets_per_page?': 'number.integer <= 350',
        'exclude_filters_from_facets?': 'boolean',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
