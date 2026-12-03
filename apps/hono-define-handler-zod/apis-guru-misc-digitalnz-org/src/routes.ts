import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RecordSchema = z
  .object({
    category: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description: 'There will always be at least 1 human-readable category label in this field.',
      })
      .exactOptional(),
    collection: z
      .array(z.string())
      .meta({
        description:
          'In addition to the top level *"display_collection"* above, this field can also contain sub-collections or groupings within the main collection. \n',
      })
      .exactOptional(),
    collection_title: z
      .array(z.string())
      .meta({
        description:
          'For historic reasons this is a duplicate of the previous field ("collection").',
      })
      .exactOptional(),
    content_partner: z
      .array(z.string())
      .meta({
        description:
          'Name of the organisation(s), institution(s), or individual(s) making content available through DigitalNZ. This metadata will be present on all records and is usually the name of the organisation that has agreed to the DigitalNZ Metadata Contribution Terms.',
      })
      .exactOptional(),
    copyright: z
      .array(
        z.enum([
          'All rights reserved',
          'Some rights reserved',
          'No known copyright restrictions',
          'Unknown',
        ]),
      )
      .meta({
        description:
          'A copyright statement applying to the object referenced by this record. This field may be empty.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date the record was initially harvested into DigitalNZ.',
        examples: ['2012-04-21T05:32:02.000+13:00'],
      })
      .exactOptional(),
    creator: z
      .array(z.string())
      .meta({
        description:
          "The name's of the people, organisations, institutions, services etc. who created the content (eg. the photographer, artist, writer or author).",
      })
      .exactOptional(),
    date: z
      .array(z.string())
      .meta({
        description:
          'Date information associated with this record (e.g. 1996-01-01T00:00:00.000Z). This field may be empty.',
        examples: ['1996-01-01T00:00:00.000Z'],
      })
      .exactOptional(),
    dc_identifier: z
      .array(z.string())
      .meta({
        description: "Identifiers relating to the content from the content partner's system.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the record. Most records have a description.' })
      .exactOptional(),
    display_collection: z
      .string()
      .meta({
        description:
          'The single main collection or website that the item belongs to. This metadata will be present on all records.',
      })
      .exactOptional(),
    display_content_partner: z
      .string()
      .meta({
        description:
          'The main Content Partner, for cases when there are more than one. This metadata will be present on all records.',
      })
      .exactOptional(),
    display_date: z
      .string()
      .meta({
        description:
          'Where provided, this field contains a human readable version of the date information.',
        examples: ['Circa 1996'],
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'All records have a unique identifier used within the DigitalNZ system.',
        examples: [1788754],
      })
      .exactOptional(),
    landing_url: z
      .string()
      .meta({
        description:
          "This field will always contain a URL of the item on the content partner's website.  \n*Note:* Please use the source_url when providing HTML links.\n",
      })
      .exactOptional(),
    large_thumbnail_url: z
      .string()
      .meta({
        description:
          'URL for a larger thumbnail image with a width of up to 800px. NOTE - the API Terms do not extend rights to the use of images accessable throught the *large_thumbnail_url* field.',
      })
      .exactOptional(),
    locations: z
      .array(
        z.object({
          comment: z
            .string()
            .meta({
              description: 'Describes who provided this location metadata.',
              examples: ['Location provided by the Alexander Turnbull Library'],
            })
            .exactOptional(),
          lat: z
            .number()
            .meta({ examples: [-37.508219086] })
            .exactOptional(),
          lng: z
            .number()
            .meta({ examples: [177.1802173] })
            .exactOptional(),
          placename: z
            .string()
            .meta({ examples: ['White Island'] })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Geographical location information including latitude and longitude co-ordinates, text based location information, and details about where the location information comes from (eg. "Location provided by Museum of New Zealand Te Papa Tongarewa")\n',
      })
      .exactOptional(),
    primary_collection: z
      .array(z.string())
      .meta({
        description:
          'In most cases this is the same as *display_collection*, but will occasionally a second value.',
      })
      .exactOptional(),
    rights: z
      .string()
      .meta({
        description:
          'Rights information. Can be a rights statement explaining the rights of the record or a link to a webpage with more detailed rights information.',
      })
      .exactOptional(),
    rights_url: z
      .array(z.string())
      .meta({
        description:
          'An array of HTTP URLs resolving to a rights statement or terms of use information for the resource.',
      })
      .exactOptional(),
    source_url: z
      .string()
      .meta({
        description:
          'This URL will always be present and provides a redirect to the landing_url. This link should be used as the main click-through to the content. Passing users through this link allows DNZ to count the number of click-throughs, as well as trigger link-checking activities that help clean up stale links in DigitalNZ.',
        examples: ['https://api.digitalnz.org/records/1788754/source'],
      })
      .exactOptional(),
    subject: z
      .array(z.string())
      .meta({ description: 'Keywords about the content.' })
      .exactOptional(),
    thumbnail_url: z
      .string()
      .meta({
        description:
          "URL for a thumbnail image of the content. The size varies depending on what is available but we aim for a width of 250px. This field is mostly populated on records with a 'category' of 'Images', but is also sometimes found on others (eg. \"Videos\").\n",
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Title of the record. All records should have a title.',
        examples: ['Election night crowd, Wellington, 1931'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date the record was last updated/re-harvested into DigitalNZ.',
        examples: ['2020-12-06T01:36:37.359+13:00'],
      })
      .exactOptional(),
    usage: z
      .array(z.enum(['All rights reserved', 'Share', 'Modify', 'Use commercially', 'Unknown']))
      .meta({
        description:
          'This field is always present and contains human-understandable information about how the item may be used based on its copyright/license.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '*NOTE:* There are a lot of fields that are very rarely used in DigitalNZ. For instance there are custom built fields that are only relevant, and only found on specific collections. The schema below focuses on the most common / well populated fields and does not show every possible field available for a single record. \n',
  })

export type Record = z.infer<typeof RecordSchema>

export const ApiKeyParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const FormatParamsSchema = z.enum(['json', 'xml'])

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const FieldErrorResponse = {
  content: {
    'application/json': {
      example: { errors: ['No field configured for Record with name *field_name*'] },
      schema: z.object({}),
    },
    'application/xml': {
      example:
        '<hash><errors><error>No field configured for Record with name *field_name*</error></errors></hash>',
      schema: z.object({}),
    },
  },
  description: 'Incorrect field specified in the request.',
}
export const KeyErrorResponse = {
  content: {
    'application/json': { example: { errors: 'Invalid API Key' }, schema: z.object({}) },
    'application/xml': {
      example: '<hash><errors>Invalid API Key</errors></hash>',
      schema: z.object({}),
    },
  },
  description: 'API Key (Authentication-Token) is invalid.',
}

export const getRecordsFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  query: z.object({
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
  header: z.object({ 'authentication-token': z.string().exactOptional() }),
  response: z.object({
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
      .meta({ description: 'Total number of matching search results.', examples: [8190] })
      .exactOptional(),
  }),
})

export const getRecordsRecordIdFormatHandler = defineHandler({
  param: z.object({
    record_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    format: z.enum(['json', 'xml']),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({ 'authentication-token': z.string().exactOptional() }),
  response: RecordSchema,
})

export const getRecordsRecordIdMoreLikeThisFormatHandler = defineHandler({
  param: z.object({
    record_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    format: z.enum(['json', 'xml']),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    mlt_fields: z.string().exactOptional(),
    filtering: z.string().exactOptional(),
  }),
  header: z.object({ 'authentication-token': z.string().exactOptional() }),
  response: z.object({
    page: z
      .int()
      .meta({ description: 'Current page.', examples: [1] })
      .exactOptional(),
    per_page: z
      .int()
      .meta({
        description: 'Requested amount of records shown per page of results.',
        examples: [5],
      })
      .exactOptional(),
    records: z.array(RecordSchema).exactOptional(),
    request_url: z
      .string()
      .meta({
        description: 'The URL of current page of results.',
        examples: [
          'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
        ],
      })
      .exactOptional(),
    result_count: z
      .int()
      .meta({ description: 'Total number of matching search results.', examples: [1907] })
      .exactOptional(),
  }),
})
