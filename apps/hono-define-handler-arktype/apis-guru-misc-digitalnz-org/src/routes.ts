import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RecordSchema = type({
  'category?': type(
    type.enumerated(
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
  )
    .array()
    .describe('There will always be at least 1 human-readable category label in this field.'),
  'collection?': type('string[]').describe(
    'In addition to the top level *"display_collection"* above, this field can also contain sub-collections or groupings within the main collection. \n',
  ),
  'collection_title?': type('string[]').describe(
    'For historic reasons this is a duplicate of the previous field ("collection").',
  ),
  'content_partner?': type('string[]').describe(
    'Name of the organisation(s), institution(s), or individual(s) making content available through DigitalNZ. This metadata will be present on all records and is usually the name of the organisation that has agreed to the DigitalNZ Metadata Contribution Terms.',
  ),
  'copyright?': type(
    "'All rights reserved' | 'Some rights reserved' | 'No known copyright restrictions' | 'Unknown'",
  )
    .array()
    .describe(
      'A copyright statement applying to the object referenced by this record. This field may be empty.',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the record was initially harvested into DigitalNZ.'),
  'creator?': type('string[]').describe(
    "The name's of the people, organisations, institutions, services etc. who created the content (eg. the photographer, artist, writer or author).",
  ),
  'date?': type('string[]').describe(
    'Date information associated with this record (e.g. 1996-01-01T00:00:00.000Z). This field may be empty.',
  ),
  'dc_identifier?': type('string[]').describe(
    "Identifiers relating to the content from the content partner's system.",
  ),
  'description?': type('string').describe(
    'Description of the record. Most records have a description.',
  ),
  'display_collection?': type('string').describe(
    'The single main collection or website that the item belongs to. This metadata will be present on all records.',
  ),
  'display_content_partner?': type('string').describe(
    'The main Content Partner, for cases when there are more than one. This metadata will be present on all records.',
  ),
  'display_date?': type('string').describe(
    'Where provided, this field contains a human readable version of the date information.',
  ),
  'id?': type('number.integer').describe(
    'All records have a unique identifier used within the DigitalNZ system.',
  ),
  'landing_url?': type('string').describe(
    "This field will always contain a URL of the item on the content partner's website.  \n*Note:* Please use the source_url when providing HTML links.\n",
  ),
  'large_thumbnail_url?': type('string').describe(
    'URL for a larger thumbnail image with a width of up to 800px. NOTE - the API Terms do not extend rights to the use of images accessable throught the *large_thumbnail_url* field.',
  ),
  'locations?': type(
    type({
      'comment?': type('string').describe('Describes who provided this location metadata.'),
      'lat?': 'number',
      'lng?': 'number',
      'placename?': 'string',
    }),
  )
    .array()
    .describe(
      'Geographical location information including latitude and longitude co-ordinates, text based location information, and details about where the location information comes from (eg. "Location provided by Museum of New Zealand Te Papa Tongarewa")\n',
    ),
  'primary_collection?': type('string[]').describe(
    'In most cases this is the same as *display_collection*, but will occasionally a second value.',
  ),
  'rights?': type('string').describe(
    'Rights information. Can be a rights statement explaining the rights of the record or a link to a webpage with more detailed rights information.',
  ),
  'rights_url?': type('string[]').describe(
    'An array of HTTP URLs resolving to a rights statement or terms of use information for the resource.',
  ),
  'source_url?': type('string').describe(
    'This URL will always be present and provides a redirect to the landing_url. This link should be used as the main click-through to the content. Passing users through this link allows DNZ to count the number of click-throughs, as well as trigger link-checking activities that help clean up stale links in DigitalNZ.',
  ),
  'subject?': type('string[]').describe('Keywords about the content.'),
  'thumbnail_url?': type('string').describe(
    "URL for a thumbnail image of the content. The size varies depending on what is available but we aim for a width of 250px. This field is mostly populated on records with a 'category' of 'Images', but is also sometimes found on others (eg. \"Videos\").\n",
  ),
  'title?': type('string').describe('Title of the record. All records should have a title.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the record was last updated/re-harvested into DigitalNZ.'),
  'usage?': type("'All rights reserved' | 'Share' | 'Modify' | 'Use commercially' | 'Unknown'")
    .array()
    .describe(
      'This field is always present and contains human-understandable information about how the item may be used based on its copyright/license.',
    ),
}).describe(
  '*NOTE:* There are a lot of fields that are very rarely used in DigitalNZ. For instance there are custom built fields that are only relevant, and only found on specific collections. The schema below focuses on the most common / well populated fields and does not show every possible field available for a single record. \n',
)

export type Record = typeof RecordSchema.infer

export const ApiKeyParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const FormatParamsSchema = type("'json' | 'xml'")

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const FieldErrorResponse = {
  content: {
    'application/json': {
      example: { errors: ['No field configured for Record with name *field_name*'] },
      schema: type({}),
    },
    'application/xml': {
      example:
        '<hash><errors><error>No field configured for Record with name *field_name*</error></errors></hash>',
      schema: type({}),
    },
  },
  description: 'Incorrect field specified in the request.',
}
export const KeyErrorResponse = {
  content: {
    'application/json': { example: { errors: 'Invalid API Key' }, schema: type({}) },
    'application/xml': {
      example: '<hash><errors>Invalid API Key</errors></hash>',
      schema: type({}),
    },
  },
  description: 'API Key (Authentication-Token) is invalid.',
}

export const getRecordsFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'authentication-token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'facets?': type({ '[string]': type({ '[string]': 'number.integer' }) }).describe(
        'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
      ),
      'page?': type('number.integer').describe('Current page.'),
      'per_page?': type('number.integer').describe(
        'Requested amount of records shown per page of results.',
      ),
      'records?': type(RecordSchema).array(),
      'request_url?': type('string').describe('The URL of current page of results.'),
      'result_count?': type('number.integer').describe('Total number of matching search results.'),
    })['~standard'],
  },
})

export const getRecordsRecordIdFormatHandler = defineHandler({
  param: {
    '~standard': type({
      record_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: "'json' | 'xml'",
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: { '~standard': type({ 'authentication-token?': 'string' })['~standard'] },
  response: { '~standard': RecordSchema['~standard'] },
})

export const getRecordsRecordIdMoreLikeThisFormatHandler = defineHandler({
  param: {
    '~standard': type({
      record_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: "'json' | 'xml'",
    })['~standard'],
  },
  query: {
    '~standard': type({ 'fields?': 'string', 'mlt_fields?': 'string', 'filtering?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'authentication-token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'page?': type('number.integer').describe('Current page.'),
      'per_page?': type('number.integer').describe(
        'Requested amount of records shown per page of results.',
      ),
      'records?': type(RecordSchema).array(),
      'request_url?': type('string').describe('The URL of current page of results.'),
      'result_count?': type('number.integer').describe('Total number of matching search results.'),
    })['~standard'],
  },
})
