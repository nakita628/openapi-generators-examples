import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.array(
            v.picklist([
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
          v.description(
            'There will always be at least 1 human-readable category label in this field.',
          ),
        ),
        collection: v.pipe(
          v.array(v.string()),
          v.description(
            'In addition to the top level *"display_collection"* above, this field can also contain sub-collections or groupings within the main collection. \n',
          ),
        ),
        collection_title: v.pipe(
          v.array(v.string()),
          v.description(
            'For historic reasons this is a duplicate of the previous field ("collection").',
          ),
        ),
        content_partner: v.pipe(
          v.array(v.string()),
          v.description(
            'Name of the organisation(s), institution(s), or individual(s) making content available through DigitalNZ. This metadata will be present on all records and is usually the name of the organisation that has agreed to the DigitalNZ Metadata Contribution Terms.',
          ),
        ),
        copyright: v.pipe(
          v.array(
            v.picklist([
              'All rights reserved',
              'Some rights reserved',
              'No known copyright restrictions',
              'Unknown',
            ]),
          ),
          v.description(
            'A copyright statement applying to the object referenced by this record. This field may be empty.',
          ),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the record was initially harvested into DigitalNZ.'),
          v.metadata({ examples: ['2012-04-21T05:32:02.000+13:00'] }),
        ),
        creator: v.pipe(
          v.array(v.string()),
          v.description(
            "The name's of the people, organisations, institutions, services etc. who created the content (eg. the photographer, artist, writer or author).",
          ),
        ),
        date: v.pipe(
          v.array(v.string()),
          v.description(
            'Date information associated with this record (e.g. 1996-01-01T00:00:00.000Z). This field may be empty.',
          ),
          v.metadata({ examples: ['1996-01-01T00:00:00.000Z'] }),
        ),
        dc_identifier: v.pipe(
          v.array(v.string()),
          v.description("Identifiers relating to the content from the content partner's system."),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description of the record. Most records have a description.'),
        ),
        display_collection: v.pipe(
          v.string(),
          v.description(
            'The single main collection or website that the item belongs to. This metadata will be present on all records.',
          ),
        ),
        display_content_partner: v.pipe(
          v.string(),
          v.description(
            'The main Content Partner, for cases when there are more than one. This metadata will be present on all records.',
          ),
        ),
        display_date: v.pipe(
          v.string(),
          v.description(
            'Where provided, this field contains a human readable version of the date information.',
          ),
          v.metadata({ examples: ['Circa 1996'] }),
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('All records have a unique identifier used within the DigitalNZ system.'),
          v.metadata({ examples: [1788754] }),
        ),
        landing_url: v.pipe(
          v.string(),
          v.description(
            "This field will always contain a URL of the item on the content partner's website.  \n*Note:* Please use the source_url when providing HTML links.\n",
          ),
        ),
        large_thumbnail_url: v.pipe(
          v.string(),
          v.description(
            'URL for a larger thumbnail image with a width of up to 800px. NOTE - the API Terms do not extend rights to the use of images accessable throught the *large_thumbnail_url* field.',
          ),
        ),
        locations: v.pipe(
          v.array(
            v.partial(
              v.object({
                comment: v.pipe(
                  v.string(),
                  v.description('Describes who provided this location metadata.'),
                  v.metadata({ examples: ['Location provided by the Alexander Turnbull Library'] }),
                ),
                lat: v.pipe(v.number(), v.metadata({ examples: [-37.508219086] })),
                lng: v.pipe(v.number(), v.metadata({ examples: [177.1802173] })),
                placename: v.pipe(v.string(), v.metadata({ examples: ['White Island'] })),
              }),
            ),
          ),
          v.description(
            'Geographical location information including latitude and longitude co-ordinates, text based location information, and details about where the location information comes from (eg. "Location provided by Museum of New Zealand Te Papa Tongarewa")\n',
          ),
        ),
        primary_collection: v.pipe(
          v.array(v.string()),
          v.description(
            'In most cases this is the same as *display_collection*, but will occasionally a second value.',
          ),
        ),
        rights: v.pipe(
          v.string(),
          v.description(
            'Rights information. Can be a rights statement explaining the rights of the record or a link to a webpage with more detailed rights information.',
          ),
        ),
        rights_url: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of HTTP URLs resolving to a rights statement or terms of use information for the resource.',
          ),
        ),
        source_url: v.pipe(
          v.string(),
          v.description(
            'This URL will always be present and provides a redirect to the landing_url. This link should be used as the main click-through to the content. Passing users through this link allows DNZ to count the number of click-throughs, as well as trigger link-checking activities that help clean up stale links in DigitalNZ.',
          ),
          v.metadata({ examples: ['https://api.digitalnz.org/records/1788754/source'] }),
        ),
        subject: v.pipe(v.array(v.string()), v.description('Keywords about the content.')),
        thumbnail_url: v.pipe(
          v.string(),
          v.description(
            "URL for a thumbnail image of the content. The size varies depending on what is available but we aim for a width of 250px. This field is mostly populated on records with a 'category' of 'Images', but is also sometimes found on others (eg. \"Videos\").\n",
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description('Title of the record. All records should have a title.'),
          v.metadata({ examples: ['Election night crowd, Wellington, 1931'] }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the record was last updated/re-harvested into DigitalNZ.'),
          v.metadata({ examples: ['2020-12-06T01:36:37.359+13:00'] }),
        ),
        usage: v.pipe(
          v.array(
            v.picklist(['All rights reserved', 'Share', 'Modify', 'Use commercially', 'Unknown']),
          ),
          v.description(
            'This field is always present and contains human-understandable information about how the item may be used based on its copyright/license.',
          ),
        ),
      }),
    ),
    v.description(
      '*NOTE:* There are a lot of fields that are very rarely used in DigitalNZ. For instance there are custom built fields that are only relevant, and only found on specific collections. The schema below focuses on the most common / well populated fields and does not show every possible field available for a single record. \n',
    ),
  ),
  v.metadata({ ref: 'record' }),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const ApiKeyParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const FormatParamsSchema = resolver(v.picklist(['json', 'xml']))

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const FieldErrorResponse = {
  content: {
    'application/json': {
      example: { errors: ['No field configured for Record with name *field_name*'] },
      schema: resolver(v.object({})),
    },
    'application/xml': {
      example:
        '<hash><errors><error>No field configured for Record with name *field_name*</error></errors></hash>',
      schema: resolver(v.object({})),
    },
  },
  description: 'Incorrect field specified in the request.',
}
export const KeyErrorResponse = {
  content: {
    'application/json': { example: { errors: 'Invalid API Key' }, schema: resolver(v.object({})) },
    'application/xml': {
      example: '<hash><errors>Invalid API Key</errors></hash>',
      schema: resolver(v.object({})),
    },
  },
  description: 'API Key (Authentication-Token) is invalid.',
}
