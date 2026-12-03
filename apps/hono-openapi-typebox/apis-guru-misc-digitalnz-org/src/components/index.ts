import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const RecordSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Newspapers'),
          Type.Literal('Images'),
          Type.Literal('Books'),
          Type.Literal('Articles'),
          Type.Literal('Journals'),
          Type.Literal('Archives'),
          Type.Literal('Audio'),
          Type.Literal('Other'),
          Type.Literal('Manuscripts'),
          Type.Literal('Reference sources'),
          Type.Literal('Research papers'),
          Type.Literal('Videos'),
          Type.Literal('Music Score'),
          Type.Literal('Groups'),
          Type.Literal('Data'),
          Type.Literal('Websites'),
          Type.Literal('Sets'),
        ]),
        {
          description:
            'There will always be at least 1 human-readable category label in this field.',
        },
      ),
    ),
    collection: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'In addition to the top level *"display_collection"* above, this field can also contain sub-collections or groupings within the main collection. \n',
      }),
    ),
    collection_title: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For historic reasons this is a duplicate of the previous field ("collection").',
      }),
    ),
    content_partner: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Name of the organisation(s), institution(s), or individual(s) making content available through DigitalNZ. This metadata will be present on all records and is usually the name of the organisation that has agreed to the DigitalNZ Metadata Contribution Terms.',
      }),
    ),
    copyright: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('All rights reserved'),
          Type.Literal('Some rights reserved'),
          Type.Literal('No known copyright restrictions'),
          Type.Literal('Unknown'),
        ]),
        {
          description:
            'A copyright statement applying to the object referenced by this record. This field may be empty.',
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the record was initially harvested into DigitalNZ.',
        examples: ['2012-04-21T05:32:02.000+13:00'],
      }),
    ),
    creator: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The name's of the people, organisations, institutions, services etc. who created the content (eg. the photographer, artist, writer or author).",
      }),
    ),
    date: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Date information associated with this record (e.g. 1996-01-01T00:00:00.000Z). This field may be empty.',
        examples: ['1996-01-01T00:00:00.000Z'],
      }),
    ),
    dc_identifier: Type.Optional(
      Type.Array(Type.String(), {
        description: "Identifiers relating to the content from the content partner's system.",
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of the record. Most records have a description.' }),
    ),
    display_collection: Type.Optional(
      Type.String({
        description:
          'The single main collection or website that the item belongs to. This metadata will be present on all records.',
      }),
    ),
    display_content_partner: Type.Optional(
      Type.String({
        description:
          'The main Content Partner, for cases when there are more than one. This metadata will be present on all records.',
      }),
    ),
    display_date: Type.Optional(
      Type.String({
        description:
          'Where provided, this field contains a human readable version of the date information.',
        examples: ['Circa 1996'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'All records have a unique identifier used within the DigitalNZ system.',
        examples: [1788754],
      }),
    ),
    landing_url: Type.Optional(
      Type.String({
        description:
          "This field will always contain a URL of the item on the content partner's website.  \n*Note:* Please use the source_url when providing HTML links.\n",
      }),
    ),
    large_thumbnail_url: Type.Optional(
      Type.String({
        description:
          'URL for a larger thumbnail image with a width of up to 800px. NOTE - the API Terms do not extend rights to the use of images accessable throught the *large_thumbnail_url* field.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(
        Type.Object({
          comment: Type.Optional(
            Type.String({
              description: 'Describes who provided this location metadata.',
              examples: ['Location provided by the Alexander Turnbull Library'],
            }),
          ),
          lat: Type.Optional(Type.Number({ examples: [-37.508219086] })),
          lng: Type.Optional(Type.Number({ examples: [177.1802173] })),
          placename: Type.Optional(Type.String({ examples: ['White Island'] })),
        }),
        {
          description:
            'Geographical location information including latitude and longitude co-ordinates, text based location information, and details about where the location information comes from (eg. "Location provided by Museum of New Zealand Te Papa Tongarewa")\n',
        },
      ),
    ),
    primary_collection: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'In most cases this is the same as *display_collection*, but will occasionally a second value.',
      }),
    ),
    rights: Type.Optional(
      Type.String({
        description:
          'Rights information. Can be a rights statement explaining the rights of the record or a link to a webpage with more detailed rights information.',
      }),
    ),
    rights_url: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of HTTP URLs resolving to a rights statement or terms of use information for the resource.',
      }),
    ),
    source_url: Type.Optional(
      Type.String({
        description:
          'This URL will always be present and provides a redirect to the landing_url. This link should be used as the main click-through to the content. Passing users through this link allows DNZ to count the number of click-throughs, as well as trigger link-checking activities that help clean up stale links in DigitalNZ.',
        examples: ['https://api.digitalnz.org/records/1788754/source'],
      }),
    ),
    subject: Type.Optional(
      Type.Array(Type.String(), { description: 'Keywords about the content.' }),
    ),
    thumbnail_url: Type.Optional(
      Type.String({
        description:
          "URL for a thumbnail image of the content. The size varies depending on what is available but we aim for a width of 250px. This field is mostly populated on records with a 'category' of 'Images', but is also sometimes found on others (eg. \"Videos\").\n",
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Title of the record. All records should have a title.',
        examples: ['Election night crowd, Wellington, 1931'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the record was last updated/re-harvested into DigitalNZ.',
        examples: ['2020-12-06T01:36:37.359+13:00'],
      }),
    ),
    usage: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('All rights reserved'),
          Type.Literal('Share'),
          Type.Literal('Modify'),
          Type.Literal('Use commercially'),
          Type.Literal('Unknown'),
        ]),
        {
          description:
            'This field is always present and contains human-understandable information about how the item may be used based on its copyright/license.',
        },
      ),
    ),
  },
  {
    ref: 'record',
    description:
      '*NOTE:* There are a lot of fields that are very rarely used in DigitalNZ. For instance there are custom built fields that are only relevant, and only found on specific collections. The schema below focuses on the most common / well populated fields and does not show every possible field available for a single record. \n',
  },
)

export type Record = Static<typeof RecordSchema>

export const ApiKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FormatParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
)

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const FieldErrorResponse = {
  content: {
    'application/json': {
      example: { errors: ['No field configured for Record with name *field_name*'] },
      schema: resolver(toStandardSchemaV1(Type.Object({}))),
    },
    'application/xml': {
      example:
        '<hash><errors><error>No field configured for Record with name *field_name*</error></errors></hash>',
      schema: resolver(toStandardSchemaV1(Type.Object({}))),
    },
  },
  description: 'Incorrect field specified in the request.',
}
export const KeyErrorResponse = {
  content: {
    'application/json': {
      example: { errors: 'Invalid API Key' },
      schema: resolver(toStandardSchemaV1(Type.Object({}))),
    },
    'application/xml': {
      example: '<hash><errors>Invalid API Key</errors></hash>',
      schema: resolver(toStandardSchemaV1(Type.Object({}))),
    },
  },
  description: 'API Key (Authentication-Token) is invalid.',
}
