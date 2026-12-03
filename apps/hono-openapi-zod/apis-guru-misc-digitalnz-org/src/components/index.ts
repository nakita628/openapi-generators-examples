import { resolver } from 'hono-openapi'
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
  .meta({ ref: 'record' })

export type Record = z.infer<typeof RecordSchema>

export const ApiKeyParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const FormatParamsSchema = resolver(z.enum(['json', 'xml']))

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const FieldErrorResponse = {
  content: {
    'application/json': {
      example: { errors: ['No field configured for Record with name *field_name*'] },
      schema: resolver(z.object({})),
    },
    'application/xml': {
      example:
        '<hash><errors><error>No field configured for Record with name *field_name*</error></errors></hash>',
      schema: resolver(z.object({})),
    },
  },
  description: 'Incorrect field specified in the request.',
}
export const KeyErrorResponse = {
  content: {
    'application/json': { example: { errors: 'Invalid API Key' }, schema: resolver(z.object({})) },
    'application/xml': {
      example: '<hash><errors>Invalid API Key</errors></hash>',
      schema: resolver(z.object({})),
    },
  },
  description: 'API Key (Authentication-Token) is invalid.',
}
