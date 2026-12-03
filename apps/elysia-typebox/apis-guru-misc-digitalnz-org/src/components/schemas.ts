import { t } from 'elysia'

export const RecordSchema = t.Object(
  {
    category: t.Optional(
      t.Array(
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
        {
          description:
            'There will always be at least 1 human-readable category label in this field.',
        },
      ),
    ),
    collection: t.Optional(
      t.Array(t.String(), {
        description:
          'In addition to the top level *"display_collection"* above, this field can also contain sub-collections or groupings within the main collection. \n',
      }),
    ),
    collection_title: t.Optional(
      t.Array(t.String(), {
        description:
          'For historic reasons this is a duplicate of the previous field ("collection").',
      }),
    ),
    content_partner: t.Optional(
      t.Array(t.String(), {
        description:
          'Name of the organisation(s), institution(s), or individual(s) making content available through DigitalNZ. This metadata will be present on all records and is usually the name of the organisation that has agreed to the DigitalNZ Metadata Contribution Terms.',
      }),
    ),
    copyright: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'All rights reserved',
            'Some rights reserved',
            'No known copyright restrictions',
            'Unknown',
          ],
          { default: undefined },
        ),
        {
          description:
            'A copyright statement applying to the object referenced by this record. This field may be empty.',
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-04-21T05:32:02.000+13:00',
        description: 'The date the record was initially harvested into DigitalNZ.',
      }),
    ),
    creator: t.Optional(
      t.Array(t.String(), {
        description:
          "The name's of the people, organisations, institutions, services etc. who created the content (eg. the photographer, artist, writer or author).",
      }),
    ),
    date: t.Optional(
      t.Array(t.String(), {
        example: '1996-01-01T00:00:00.000Z',
        description:
          'Date information associated with this record (e.g. 1996-01-01T00:00:00.000Z). This field may be empty.',
      }),
    ),
    dc_identifier: t.Optional(
      t.Array(t.String(), {
        description: "Identifiers relating to the content from the content partner's system.",
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Description of the record. Most records have a description.' }),
    ),
    display_collection: t.Optional(
      t.String({
        description:
          'The single main collection or website that the item belongs to. This metadata will be present on all records.',
      }),
    ),
    display_content_partner: t.Optional(
      t.String({
        description:
          'The main Content Partner, for cases when there are more than one. This metadata will be present on all records.',
      }),
    ),
    display_date: t.Optional(
      t.String({
        example: 'Circa 1996',
        description:
          'Where provided, this field contains a human readable version of the date information.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1788754,
        description: 'All records have a unique identifier used within the DigitalNZ system.',
      }),
    ),
    landing_url: t.Optional(
      t.String({
        description:
          "This field will always contain a URL of the item on the content partner's website.  \n*Note:* Please use the source_url when providing HTML links.\n",
      }),
    ),
    large_thumbnail_url: t.Optional(
      t.String({
        description:
          'URL for a larger thumbnail image with a width of up to 800px. NOTE - the API Terms do not extend rights to the use of images accessable throught the *large_thumbnail_url* field.',
      }),
    ),
    locations: t.Optional(
      t.Array(
        t.Object({
          comment: t.Optional(
            t.String({
              example: 'Location provided by the Alexander Turnbull Library',
              description: 'Describes who provided this location metadata.',
            }),
          ),
          lat: t.Optional(t.Number({ example: -37.508219086 })),
          lng: t.Optional(t.Number({ example: 177.1802173 })),
          placename: t.Optional(t.String({ example: 'White Island' })),
        }),
        {
          description:
            'Geographical location information including latitude and longitude co-ordinates, text based location information, and details about where the location information comes from (eg. "Location provided by Museum of New Zealand Te Papa Tongarewa")\n',
        },
      ),
    ),
    primary_collection: t.Optional(
      t.Array(t.String(), {
        description:
          'In most cases this is the same as *display_collection*, but will occasionally a second value.',
      }),
    ),
    rights: t.Optional(
      t.String({
        description:
          'Rights information. Can be a rights statement explaining the rights of the record or a link to a webpage with more detailed rights information.',
      }),
    ),
    rights_url: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of HTTP URLs resolving to a rights statement or terms of use information for the resource.',
      }),
    ),
    source_url: t.Optional(
      t.String({
        example: 'https://api.digitalnz.org/records/1788754/source',
        description:
          'This URL will always be present and provides a redirect to the landing_url. This link should be used as the main click-through to the content. Passing users through this link allows DNZ to count the number of click-throughs, as well as trigger link-checking activities that help clean up stale links in DigitalNZ.',
      }),
    ),
    subject: t.Optional(t.Array(t.String(), { description: 'Keywords about the content.' })),
    thumbnail_url: t.Optional(
      t.String({
        description:
          "URL for a thumbnail image of the content. The size varies depending on what is available but we aim for a width of 250px. This field is mostly populated on records with a 'category' of 'Images', but is also sometimes found on others (eg. \"Videos\").\n",
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Election night crowd, Wellington, 1931',
        description: 'Title of the record. All records should have a title.',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2020-12-06T01:36:37.359+13:00',
        description: 'The date the record was last updated/re-harvested into DigitalNZ.',
      }),
    ),
    usage: t.Optional(
      t.Array(
        t.UnionEnum(['All rights reserved', 'Share', 'Modify', 'Use commercially', 'Unknown'], {
          default: undefined,
        }),
        {
          description:
            'This field is always present and contains human-understandable information about how the item may be used based on its copyright/license.',
        },
      ),
    ),
  },
  {
    description:
      '*NOTE:* There are a lot of fields that are very rarely used in DigitalNZ. For instance there are custom built fields that are only relevant, and only found on specific collections. The schema below focuses on the most common / well populated fields and does not show every possible field available for a single record. \n',
  },
)
