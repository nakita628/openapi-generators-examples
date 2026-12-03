import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const RecordSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description: 'There will always be at least 1 human-readable category label in this field.',
    }),
  ),
  collection: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'In addition to the top level *"display_collection"* above, this field can also contain sub-collections or groupings within the main collection. \n',
    }),
  ),
  collection_title: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'For historic reasons this is a duplicate of the previous field ("collection").',
    }),
  ),
  content_partner: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Name of the organisation(s), institution(s), or individual(s) making content available through DigitalNZ. This metadata will be present on all records and is usually the name of the organisation that has agreed to the DigitalNZ Metadata Contribution Terms.',
    }),
  ),
  copyright: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'All rights reserved',
        'Some rights reserved',
        'No known copyright restrictions',
        'Unknown',
      ]),
    ).annotate({
      description:
        'A copyright statement applying to the object referenced by this record. This field may be empty.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date the record was initially harvested into DigitalNZ.',
      jsonSchemaExamples: ['2012-04-21T05:32:02.000+13:00'],
    }),
  ),
  creator: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The name's of the people, organisations, institutions, services etc. who created the content (eg. the photographer, artist, writer or author).",
    }),
  ),
  date: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Date information associated with this record (e.g. 1996-01-01T00:00:00.000Z). This field may be empty.',
      jsonSchemaExamples: ['1996-01-01T00:00:00.000Z'],
    }),
  ),
  dc_identifier: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Identifiers relating to the content from the content partner's system.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the record. Most records have a description.',
    }),
  ),
  display_collection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The single main collection or website that the item belongs to. This metadata will be present on all records.',
    }),
  ),
  display_content_partner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The main Content Partner, for cases when there are more than one. This metadata will be present on all records.',
    }),
  ),
  display_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Where provided, this field contains a human readable version of the date information.',
      jsonSchemaExamples: ['Circa 1996'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'All records have a unique identifier used within the DigitalNZ system.',
      jsonSchemaExamples: [1788754],
    }),
  ),
  landing_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field will always contain a URL of the item on the content partner's website.  \n*Note:* Please use the source_url when providing HTML links.\n",
    }),
  ),
  large_thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL for a larger thumbnail image with a width of up to 800px. NOTE - the API Terms do not extend rights to the use of images accessable throught the *large_thumbnail_url* field.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        comment: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Describes who provided this location metadata.',
            jsonSchemaExamples: ['Location provided by the Alexander Turnbull Library'],
          }),
        ),
        lat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [-37.508219086] })),
        lng: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [177.1802173] })),
        placename: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['White Island'] }),
        ),
      }),
    ).annotate({
      description:
        'Geographical location information including latitude and longitude co-ordinates, text based location information, and details about where the location information comes from (eg. "Location provided by Museum of New Zealand Te Papa Tongarewa")\n',
    }),
  ),
  primary_collection: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'In most cases this is the same as *display_collection*, but will occasionally a second value.',
    }),
  ),
  rights: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Rights information. Can be a rights statement explaining the rights of the record or a link to a webpage with more detailed rights information.',
    }),
  ),
  rights_url: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of HTTP URLs resolving to a rights statement or terms of use information for the resource.',
    }),
  ),
  source_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This URL will always be present and provides a redirect to the landing_url. This link should be used as the main click-through to the content. Passing users through this link allows DNZ to count the number of click-throughs, as well as trigger link-checking activities that help clean up stale links in DigitalNZ.',
      jsonSchemaExamples: ['https://api.digitalnz.org/records/1788754/source'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Keywords about the content.' }),
  ),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL for a thumbnail image of the content. The size varies depending on what is available but we aim for a width of 250px. This field is mostly populated on records with a 'category' of 'Images', but is also sometimes found on others (eg. \"Videos\").\n",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the record. All records should have a title.',
      jsonSchemaExamples: ['Election night crowd, Wellington, 1931'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date the record was last updated/re-harvested into DigitalNZ.',
      jsonSchemaExamples: ['2020-12-06T01:36:37.359+13:00'],
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['All rights reserved', 'Share', 'Modify', 'Use commercially', 'Unknown']),
    ).annotate({
      description:
        'This field is always present and contains human-understandable information about how the item may be used based on its copyright/license.',
    }),
  ),
}).annotate({
  description:
    '*NOTE:* There are a lot of fields that are very rarely used in DigitalNZ. For instance there are custom built fields that are only relevant, and only found on specific collections. The schema below focuses on the most common / well populated fields and does not show every possible field available for a single record. \n',
})

export type Record = Schema.Schema.Type<typeof RecordSchema>

export const ApiKeyParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const FormatParamsSchema = Schema.Literals(['json', 'xml'])

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const FieldErrorResponse = {
  content: {
    'application/json': {
      example: { errors: ['No field configured for Record with name *field_name*'] },
      schema: Schema.Struct({}),
    },
    'application/xml': {
      example:
        '<hash><errors><error>No field configured for Record with name *field_name*</error></errors></hash>',
      schema: Schema.Struct({}),
    },
  },
  description: 'Incorrect field specified in the request.',
}
export const KeyErrorResponse = {
  content: {
    'application/json': { example: { errors: 'Invalid API Key' }, schema: Schema.Struct({}) },
    'application/xml': {
      example: '<hash><errors>Invalid API Key</errors></hash>',
      schema: Schema.Struct({}),
    },
  },
  description: 'API Key (Authentication-Token) is invalid.',
}

export const getRecordsFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      'and[category][]': Schema.optionalKey(
        Schema.Literals([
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
      ),
      'and[content_partner][]': Schema.optionalKey(Schema.String),
      'and[primary_collection][]': Schema.optionalKey(Schema.String),
      'and[collection][]': Schema.optionalKey(Schema.String),
      'and[usage][]': Schema.optionalKey(
        Schema.Literals(['Share', 'Modify', 'Use commercially', 'All rights reserved', 'Unknown']),
      ),
      'and[subject][]': Schema.optionalKey(Schema.String),
      'and[dc_type][]': Schema.optionalKey(Schema.String),
      'and[format][]': Schema.optionalKey(Schema.String),
      'and[placename][]': Schema.optionalKey(Schema.String),
      'and[creator][]': Schema.optionalKey(Schema.String),
      'and[title][]': Schema.optionalKey(Schema.String),
      'and[date]': Schema.optionalKey(Schema.String),
      'and[year]': Schema.optionalKey(Schema.String),
      'and[decade]': Schema.optionalKey(Schema.String),
      'and[century]': Schema.optionalKey(Schema.String),
      'without[{filter_field}]': Schema.optionalKey(Schema.String),
      'and[or][{filter_field}][]': Schema.optionalKey(Schema.String),
      'and[is_commercial_use]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'and[has_large_thumbnail_url]': Schema.optionalKey(Schema.Literal('Y')),
      'and[has_lat_lng]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
      ),
      geo_bbox: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['syndication_date', 'date'])),
      direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      facets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
          ),
        ),
      ),
      facets_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      facets_per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(350))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      exclude_filters_from_facets: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'authentication-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      facets: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
        ).annotate({
          description:
            'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
          jsonSchemaExamples: [
            {
              display_collection: {
                'Canterbury Museum': 39109,
                'Figure.NZ': 40185,
                'Napier Public Libraries': 39343,
              },
              year: { '1997': 4, '1998': 10, '1999': 16 },
            },
          ],
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Current page.',
          jsonSchemaExamples: [3],
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Requested amount of records shown per page of results.',
          jsonSchemaExamples: [20],
        }),
      ),
      records: Schema.optionalKey(Schema.Array(RecordSchema)),
      request_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL of current page of results.',
          jsonSchemaExamples: [
            'https://api.digitalnz.org/v3/records.json?per_page=10&facets_per_page=100&facets=category&text=Wainuiomata',
          ],
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of matching search results.',
          jsonSchemaExamples: [8190],
        }),
      ),
    }),
  ),
})

export const getRecordsRecordIdFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      record_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      format: Schema.Literals(['json', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'authentication-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RecordSchema),
})

export const getRecordsRecordIdMoreLikeThisFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      record_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      format: Schema.Literals(['json', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(Schema.String),
      mlt_fields: Schema.optionalKey(Schema.String),
      filtering: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'authentication-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Current page.',
          jsonSchemaExamples: [1],
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Requested amount of records shown per page of results.',
          jsonSchemaExamples: [5],
        }),
      ),
      records: Schema.optionalKey(Schema.Array(RecordSchema)),
      request_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL of current page of results.',
          jsonSchemaExamples: [
            'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
          ],
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of matching search results.',
          jsonSchemaExamples: [1907],
        }),
      ),
    }),
  ),
})
