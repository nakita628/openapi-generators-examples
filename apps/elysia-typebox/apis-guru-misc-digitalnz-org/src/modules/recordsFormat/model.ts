import { t, type UnwrapSchema } from 'elysia'
import { RecordSchema } from '../../components/schemas'

export const RecordsFormatModel = {
  getRecordsByFormatParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
  }),
  getRecordsByFormatQuery: t.Object({
    text: t.Optional(t.String()),
    'and[category][]': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    'and[content_partner][]': t.Optional(t.String()),
    'and[primary_collection][]': t.Optional(t.String()),
    'and[collection][]': t.Optional(t.String()),
    'and[usage][]': t.Optional(
      t.UnionEnum(['Share', 'Modify', 'Use commercially', 'All rights reserved', 'Unknown'], {
        default: undefined,
      }),
    ),
    'and[subject][]': t.Optional(t.String()),
    'and[dc_type][]': t.Optional(t.String()),
    'and[format][]': t.Optional(t.String()),
    'and[placename][]': t.Optional(t.String()),
    'and[creator][]': t.Optional(t.String()),
    'and[title][]': t.Optional(t.String()),
    'and[date]': t.Optional(t.String()),
    'and[year]': t.Optional(t.String()),
    'and[decade]': t.Optional(t.String()),
    'and[century]': t.Optional(t.String()),
    'without[{filter_field}]': t.Optional(t.String()),
    'and[or][{filter_field}][]': t.Optional(t.String()),
    'and[is_commercial_use]': t.Optional(t.Boolean()),
    'and[has_large_thumbnail_url]': t.Optional(t.Literal('Y')),
    'and[has_lat_lng]': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    geo_bbox: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['syndication_date', 'date'], { default: undefined })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 0, maximum: 100, default: 20 })),
    facets: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
    facets_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: null })),
    facets_per_page: t.Optional(t.Integer({ maximum: 350, default: 10 })),
    exclude_filters_from_facets: t.Optional(t.Boolean({ default: false })),
  }),
  getRecordsByFormatHeaders: t.Object({ 'authentication-token': t.Optional(t.String()) }),
  getRecordsByFormatResponse200: t.Object({
    facets: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })), {
        example: {
          display_collection: {
            'Canterbury Museum': 39109,
            'Figure.NZ': 40185,
            'Napier Public Libraries': 39343,
          },
          year: { '1997': 4, '1998': 10, '1999': 16 },
        },
        description:
          'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
      }),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 3, description: 'Current page.' }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 20,
        description: 'Requested amount of records shown per page of results.',
      }),
    ),
    records: t.Optional(t.Array(RecordSchema)),
    request_url: t.Optional(
      t.String({
        example:
          'https://api.digitalnz.org/v3/records.json?per_page=10&facets_per_page=100&facets=category&text=Wainuiomata',
        description: 'The URL of current page of results.',
      }),
    ),
    result_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 8190,
        description: 'Total number of matching search results.',
      }),
    ),
  }),
  getRecordsByFormatResponse400: t.Object({}),
  getRecordsByFormatResponse403: t.Object({}),
} as const

export type RecordsFormatModel = {
  [k in keyof typeof RecordsFormatModel]: UnwrapSchema<(typeof RecordsFormatModel)[k]>
}
