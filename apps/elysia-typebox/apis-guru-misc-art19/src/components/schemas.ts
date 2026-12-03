import { t } from 'elysia'

export const ClassificationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        created_at: t.Optional(t.Date()),
        display_name: t.Optional(
          t.String({ description: 'Human readable representation of the classification' }),
        ),
        metadata: t.Optional(
          t.Object(
            {},
            {
              description:
                'An object with more detailed information about the classification.\nThe possible members are different per type of classification.\n',
            },
          ),
        ),
        parent_id: t.Optional(
          t.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `parent` in a future update.<br/>\nFor hierarchical classifications, this is the ID of the parent classification\n',
            deprecated: true,
          }),
        ),
        tree_path: t.Optional(
          t.Array(t.String({ format: 'uuid' }), {
            example: [
              'cf6cfcd6-6221-4b63-b068-14d885193a8e',
              '6172c736-8d9e-4d40-8c43-8bf7070c0c94',
            ],
            description:
              'For hierarchical classifications this is the list of IDs reflecting the hierarchy starting\nwith the root level node.\n',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'], {
            example: 'Genre',
            description:
              'The type of classification. The type of retrievable classifications depends on the privileges\nof the credential being used.\n',
            default: undefined,
          }),
        ),
        updated_at: t.Optional(t.Date()),
        value: t.Optional(
          t.String({
            description:
              'The value the classification represents. The meaning of this attribute depends on the type of classification.\n',
          }),
        ),
        value_path: t.Optional(
          t.String({
            example: 'Comedy: Standup',
            description:
              'For hierarchical classifications this is a concatenated string of all the classification\nvalues from the root to this classification using a `: ` as separator.\n',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
    type: t.Optional(
      t.String({
        example: 'classifications',
        description: 'The type of resource. This is always `classifications`',
      }),
    ),
  },
  {
    description:
      "A classification, in general, is something that can describe other resources, such as countries, genres or\nlanguages. How they're described (included or excluded, and whether they're the primary classification\nof this type) is handled using other resources. Different functions of ART19 rely on classifications differently,\nand could have an effect only on directory information, or may have an effect on ad decisioning.\n",
  },
)

export const ResourceIdentifierSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '2d7e9be5-0b5a-43d3-9b75-04ec0c0edae8',
      description: 'The ID of the resource',
    }),
  ),
  type: t.Optional(t.String({ description: 'The type of the resource' })),
})

export const ClassificationInclusionSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        classification_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '497aad13-1c96-41d8-80e2-9a5aa7bc96fa',
            description:
              'This will be replaced by the relationship `classification` in a future update.<br/>\nThe ID of the classification linked to the entity\n',
            deprecated: true,
          }),
        ),
        classification_type: t.Optional(
          t.UnionEnum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'], {
            description:
              'This will be replaced by the relationship `classification` in a future update.<br/>',
            deprecated: true,
            default: undefined,
          }),
        ),
        classified_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '8e9dc5d8-8a16-424e-ba96-6a7261a9a23b',
            description:
              'This will be replaced by the relationship `classified` in a future update.<br/>\nThe ID of the entity linked to the classification\n',
            deprecated: true,
          }),
        ),
        classified_type: t.Optional(
          t.UnionEnum(['Series', 'Season', 'Episode'], {
            description:
              'This will be replaced by the relationship `classified` in a future update.<br/>',
            deprecated: true,
            default: undefined,
          }),
        ),
        created_at: t.Optional(t.Date()),
        position: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The position or order of the linked classification within the classified resource',
          }),
        ),
        primary: t.Optional(
          t.Boolean({
            description:
              'When `true` it describes the best classification of a specific type for a given\nclassified item\n',
          }),
        ),
        updated_at: t.Optional(t.Date()),
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
    relationships: t.Optional(
      t.Object({
        classification: t.Optional(t.Object({ data: t.Optional(ResourceIdentifierSchema) })),
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'classification_inclusion',
        description: 'The type of resource. This is always `classification_inclusion`',
      }),
    ),
  },
  {
    description:
      'Connects a Classification with a classified item like a Series, Season or Episode.\n',
  },
)

export const CreditSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        created_at: t.Optional(t.Date()),
        position: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The order of this credit within all credits of the referenced creditable entity',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(
            [
              'AnchorCredit',
              'AssociateProducerCredit',
              'AuthorCredit',
              'CastCredit',
              'CoHostCredit',
              'ComposerCredit',
              'CreatorCredit',
              'Credit',
              'DirectorCredit',
              'EditorCredit',
              'EngineerCredit',
              'ExecutiveProducerCredit',
              'GuestCoHostCredit',
              'GuestCredit',
              'GuestHostCredit',
              'HeadWriterCredit',
              'HostCredit',
              'ProducerCredit',
              'ReporterCredit',
              'SeniorProducerCredit',
              'SidekickCredit',
              'VideoProducerCredit',
              'WriterCredit',
            ],
            {
              description: 'The type of credit the linked person has on the referenced entity',
              default: undefined,
            },
          ),
        ),
        updated_at: t.Optional(t.Date()),
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
    relationships: t.Optional(
      t.Object({
        creditable: t.Optional(t.Object({ data: t.Optional(ResourceIdentifierSchema) })),
        person: t.Optional(t.Object({ data: t.Optional(ResourceIdentifierSchema) })),
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'credits',
        description: 'The type of resource. This is always `credits`',
      }),
    ),
  },
  {
    description:
      'A credit links a specific person to a series, season, or episode in a specific role.\n',
  },
)

export const EpisodeSchema = t.Object({
  attributes: t.Optional(
    t.Object({
      allow_user_comments: t.Optional(
        t.Boolean({
          description: 'Only visible to credentials having write privileges for the series.\n',
        }),
      ),
      cascaded_cover_image_id: t.Optional(
        t.String({
          format: 'uuid',
          example: 'ec8f13bf-77c0-40fe-933a-8c088c16bc17',
          description:
            'This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode. This is the preferred image ID to use.\nIf there is no specific cover for the episode, the image ID of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
          deprecated: true,
        }),
      ),
      cover_image_id: t.Optional(
        t.String({
          format: 'uuid',
          example: 'ec8f13bf-77c0-40fe-933a-8c088c16bc17',
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
          deprecated: true,
        }),
      ),
      created_at: t.Optional(t.Date()),
      description: t.Optional(
        t.String({
          example: '<p><strong>Some</strong> funny example.</p>',
          description: 'The description of the episode, possibly in HTML format',
        }),
      ),
      description_is_html: t.Optional(
        t.Boolean({ description: 'Determines whether `description` is in HTML format or plain.' }),
      ),
      description_plain: t.Optional(
        t.String({
          example: 'Some funny example.',
          description:
            'The description with all HTML markup removed. If the description does not contain markup,\nthis is identical to `description`.\n',
        }),
      ),
      file_name: t.Optional(
        t.String({
          description:
            'The file name, without extension, to present users when downloading the episode',
        }),
      ),
      itunes_type: t.Optional(
        t.UnionEnum(['full', 'bonus', 'trailer'], {
          description: "The type of the episode according to Apple's type categorization",
          default: undefined,
        }),
      ),
      listen_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of total downloads all time for this episode.\nOnly visible if the credential has the right privilege on the series.\n',
        }),
      ),
      premium_status: t.Optional(
        t.UnionEnum(['active', 'inactive', 'force-active', 'force-inactive'], {
          description: 'The current premium status of the episode',
          default: undefined,
        }),
      ),
      published: t.Optional(
        t.Boolean({
          description:
            'If `true`, the episode will be available for download and included in the feed as soon as its\nrelease time is reached, provided it has a valid media file, and `release_end_at` is in the future (if applicable).\n',
        }),
      ),
      release_end_at: t.Optional(
        t.Date({
          description:
            'The date and time when an episode will no longer be included in the feed, or available for download.\n`Published` will remain `true` unless the episode is manually unpublished.\n',
        }),
      ),
      release_immediately: t.Optional(
        t.Boolean({
          description:
            "If `true`, the episode's release time is set in a way it is considered released right away.\nOnly visible if the credential has write privileges on the series.\n",
          deprecated: true,
        }),
      ),
      released_at: t.Optional(
        t.Date({
          description:
            'The date and time when an episode will be released. It will be available for download and included\nin the feed if this time is reached, `published` is set to `true`, and the episode has a media file.\n',
        }),
      ),
      rss_guid: t.Optional(
        t.String({
          description:
            'A globally unique identifier describing the episode. This ID is commonly used by podcast applications\nto determine whether an episode has already been downloaded or not.\n',
        }),
      ),
      season_id: t.Optional(
        t.String({
          format: 'uuid',
          example: 'eba5523d-e73a-43ec-bfd9-140ce9db76ac',
          description:
            'Use the relationship `season` instead.<br />\nThe ID of the season an episode belongs to. This can be `null`. A series can have episodes with and\nwithout seasons at the same time.\n',
          deprecated: true,
        }),
      ),
      series_id: t.Optional(
        t.String({
          format: 'uuid',
          example: '9897f8cb-ffa7-4674-9529-c6037826c738',
          description:
            'Use the relationship `series` instead.<br />\nThe ID of the series an episode belongs to.\n',
          deprecated: true,
        }),
      ),
      sort_title: t.Optional(
        t.String({
          example: 'big hit',
          description:
            'The title of the episode modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'inactive'], {
          description: 'The status of an episode',
          default: undefined,
        }),
      ),
      title: t.Optional(
        t.String({ example: 'The Big Hit', description: 'The title of the episode' }),
      ),
      updated_at: t.Optional(t.Date()),
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
  relationships: t.Optional(
    t.Object({
      cascaded_cover_image: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          {
            description:
              'The cover art for this episode. This is the preferred image to use.\nIf there is no specific cover image for the episode, the cover of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
          },
        ),
      ),
      classification_inclusions: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of classifications associated with the episode' },
        ),
      ),
      cover_image: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          {
            description:
              'The cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
          },
        ),
      ),
      credits: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of credits given to people in the episode' },
        ),
      ),
      default_marker_points: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          {
            title: 'A list of default (WarpFeed) marker points',
            description: 'Only visible if the credential has write privileges on the series',
          },
        ),
      ),
      episode_versions: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          {
            title: 'A list of episode versions for this episode',
            description: 'Only visible if the credential has write privileges on the series',
          },
        ),
      ),
      images: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'Both the cover image and the cascaded cover image for the season' },
        ),
      ),
      season: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { title: 'The season the episode belongs to' },
        ),
      ),
      segment_lists: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          {
            title: 'A list of segment lists directly attached to the episode',
            description: 'Only visible if the credential has write privileges on the series',
          },
        ),
      ),
      series: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { title: 'The series an episode belongs to' },
        ),
      ),
      taggings: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of associations linking tags to the episodes.', deprecated: true },
        ),
      ),
      tags: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of tags associated with the episodes', deprecated: true },
        ),
      ),
    }),
  ),
  type: t.Optional(
    t.String({
      example: 'episodes',
      description: 'The type of resource. This is always `episodes`',
    }),
  ),
})

export const ImageSchema = t.Object({
  attributes: t.Optional(
    t.Object({
      bucket_id: t.Optional(
        t.String({
          format: 'uuid',
          example: '687282a1-faf7-4d37-8f4a-cbddedf6db8f',
          description:
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe ID of the owning entity\n',
          deprecated: true,
        }),
      ),
      bucket_type: t.Optional(
        t.UnionEnum(['AdRepAccount', 'Agency', 'Network', 'Series', 'User'], {
          description:
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe type of the owning entity\n',
          deprecated: true,
          default: undefined,
        }),
      ),
      created_at: t.Optional(t.Date()),
      crop_data: t.Optional(
        t.Object(
          {
            height: t.Optional(
              t.Number({
                format: 'float',
                example: 3000,
                description: 'The height of the crop area',
              }),
            ),
            left: t.Optional(
              t.Number({
                format: 'float',
                example: 100,
                description: 'The left coordinate of the crop area',
              }),
            ),
            top: t.Optional(
              t.Number({
                format: 'float',
                example: 150,
                description: 'The top coordinate of the crop area',
              }),
            ),
            width: t.Optional(
              t.Number({
                format: 'float',
                example: 3000,
                description: 'The width of the crop area',
              }),
            ),
          },
          { title: 'The crop area within the original media asset' },
        ),
      ),
      status: t.Optional(
        t.UnionEnum(['invalid', 'processing', 'uploaded', 'valid'], {
          description:
            'The current value of the image state machine. It starts with `uploaded` and\ntransitions to `processing` once a worker has picked it up. If all variations and\nstyles of an image have been successfully created, the status becomes `valid`. In\ncase of a problem during the processing it changes to `invalid`.\n',
          default: undefined,
        }),
      ),
      updated_at: t.Optional(t.Date()),
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
  relationships: t.Optional(
    t.Object({
      media_assets: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'All media assets available for this image' },
        ),
      ),
    }),
  ),
  type: t.Optional(
    t.String({ example: 'images', description: 'The type of resource. This is always `images`' }),
  ),
})

export const LinksSchema = t.Object({
  first: t.Optional(
    t.String({
      description: 'A URL to retrieve the first page of data keeping the provided page size',
    }),
  ),
  last: t.Optional(
    t.String({
      description: 'A URL to retrieve the last page of data keeping the provided page size',
    }),
  ),
  next: t.Optional(
    t.String({
      description: 'A URL to retrieve the next page of data keeping the provided page size',
    }),
  ),
  prev: t.Optional(
    t.String({
      description: 'A URL to retrieve the previous page of keeping using the provided page size',
    }),
  ),
  self: t.Optional(
    t.String({ description: 'A URL to retrieve the collection as the primary data' }),
  ),
})

export const MediaAssetSchema = t.Object({
  attributes: t.Optional(
    t.Object({
      attachment_id: t.Optional(
        t.String({
          format: 'uuid',
          example: '09a93847-d5bf-47b4-90d6-854e95011951',
          description:
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe ID of the entity this media asset is attached to\n',
          deprecated: true,
        }),
      ),
      attachment_type: t.Optional(
        t.UnionEnum(['Image', 'Segment', 'SegmentList'], {
          description:
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe type of the entity this media asset is attached to\n',
          deprecated: true,
          default: undefined,
        }),
      ),
      cdn_url: t.Optional(
        t.String({ description: 'The CDN-URL where the media asset is available' }),
      ),
      content_type: t.Optional(
        t.String({ example: 'image/jpeg', description: 'The MIME type of the media asset' }),
      ),
      created_at: t.Optional(t.Date()),
      file_name: t.Optional(
        t.String({ description: 'The filename of the media asset without any path components.\n' }),
      ),
      file_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2544307,
          description: 'The size in bytes of the media asset',
        }),
      ),
      size_height: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1839,
          description: 'The height in pixels of the media asset, if the media asset is an image',
        }),
      ),
      size_width: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1839,
          description: 'The width in pixels of the media asset, if the media asset is an image',
        }),
      ),
      style: t.Optional(
        t.UnionEnum(
          [
            'info',
            'itunes',
            'medium',
            'original',
            'regular',
            'square-400',
            'square-640',
            'square-888',
            'square-3000',
            'stripped-original',
            'thumb',
            'waveform_data',
          ],
          {
            example: 'regular',
            description:
              'The style of the media asset. A media asset is part of a collection of related media files,\nfor example an image or an episode (audio). Images usually have differently sized versions,\nand episodes can have different audio formats.\n',
            default: undefined,
          },
        ),
      ),
      updated_at: t.Optional(t.Date()),
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
  type: t.Optional(
    t.String({
      example: 'media_assets',
      description: 'The type of resource. This is always `media_assets`',
    }),
  ),
})

export const NetworkSchema = t.Object({
  attributes: t.Optional(
    t.Object({
      copyright: t.Optional(t.String({ description: 'The copyright of the network' })),
      created_at: t.Optional(t.Date()),
      description: t.Optional(
        t.String({
          example: '<p><strong>Some</strong> funny example.</p>',
          description: 'The description of the network eventually in HTML format',
        }),
      ),
      description_is_html: t.Optional(
        t.Boolean({ description: 'Determines whether `description` is in HTML format or plain.' }),
      ),
      description_plain: t.Optional(
        t.String({
          example: 'Some funny example.',
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
        }),
      ),
      facebook_url: t.Optional(t.String({ description: 'Where to find this network on Facebook' })),
      instagram_url: t.Optional(
        t.String({ description: 'Where to find this network on Instagram' }),
      ),
      linkedin_url: t.Optional(t.String({ description: 'Where to find the network on LinkedIn' })),
      name: t.Optional(t.String({ description: 'The name of the network' })),
      public_email: t.Optional(
        t.String({ description: 'A public point of contact through email' }),
      ),
      public_page_enabled: t.Optional(
        t.Boolean({
          description:
            "If this is `true`, a public web page for this network is available under\n`https://art19.com/networks/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the network as well as descriptive links to all its\nseries' public pages. If this is `false`, no such public page is available.\n",
        }),
      ),
      slug: t.Optional(
        t.String({
          description:
            'The unique slug for the network also used on its public page for example.\nThis value is unique system-wide amongst all networks _and_ series.\n',
        }),
      ),
      tumblr_url: t.Optional(t.String({ description: 'Where to find the network on Tumblr' })),
      twitter_url: t.Optional(t.String({ description: 'Where to find the network on Twitter' })),
      updated_at: t.Optional(t.Date()),
      website_url: t.Optional(t.String({ description: 'A public website for the network' })),
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
  relationships: t.Optional(
    t.Object({
      cover_image: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { description: 'The cover image for the network' },
        ),
      ),
      images: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          {
            description:
              'A collection of images linked to the network. This currently only includes\nthe cover image for the network.\n',
          },
        ),
      ),
      parent: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { description: 'The parent network of the network' },
        ),
      ),
      series: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { description: 'List of series within the network which are accessible to you' },
        ),
      ),
    }),
  ),
  type: t.Optional(
    t.String({
      example: 'networks',
      description: 'The type of resource. This is always `networks`',
    }),
  ),
})

export const PersonSchema = t.Object({
  attributes: t.Optional(
    t.Object({
      avatar_id: t.Optional(
        t.String({
          format: 'uuid',
          example: '686ae786-6bbe-42f4-9a51-9e1cf207fc8b',
          description:
            'This will be replaced by the relationship `avatar` in a future update.<br/>\nThe image ID of an avatar or head shot of the person. Details can be\nretrieved using the `/images` endpoint.\n',
          deprecated: true,
        }),
      ),
      biography: t.Optional(
        t.String({ description: 'The biography of the person without markup.' }),
      ),
      born: t.Optional(t.Date({ description: 'The birthday of the person' })),
      created_at: t.Optional(t.Date()),
      died: t.Optional(t.Date({ description: 'The day of death of the person' })),
      first_name: t.Optional(t.String({ description: 'The first name of the person' })),
      from_country: t.Optional(t.String({ description: 'The country the person is from' })),
      from_locality: t.Optional(
        t.String({ description: 'The locality or city the person is from' }),
      ),
      from_region: t.Optional(
        t.String({ description: 'The region/state/province the person is from' }),
      ),
      last_name: t.Optional(t.String({ description: 'The last name of the person' })),
      public_email: t.Optional(
        t.String({ description: 'The public email contact for the person' }),
      ),
      updated_at: t.Optional(t.Date()),
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
  relationships: t.Optional(
    t.Object({
      avatar: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          {
            description:
              'The avatar or head shot of the person. Details can be retrieved using the `/images` endpoint.\n',
          },
        ),
      ),
    }),
  ),
  type: t.Optional(
    t.String({ example: 'people', description: 'The type of resource. This is always `people`' }),
  ),
})

export const ResourceLinkSchema = t.Object(
  {
    self: t.Optional(
      t.String({ description: 'A URL to retrieve the resource as the primary data' }),
    ),
  },
  { title: 'Links', description: 'Links related to the retrieved resource' },
)

export const SeasonSchema = t.Object({
  attributes: t.Optional(
    t.Object({
      cascaded_cover_image_id: t.Optional(
        t.String({
          format: 'uuid',
          example: 'ec8f13bf-77c0-40fe-933a-8c088c16bc17',
          description:
            "This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. If there is no specific cover for the season,\nthe image ID of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
          deprecated: true,
        }),
      ),
      cover_image_id: t.Optional(
        t.String({
          format: 'uuid',
          example: 'ec8f13bf-77c0-40fe-933a-8c088c16bc17',
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. The `/images` endpoint provideds details to the image.\n',
          deprecated: true,
        }),
      ),
      created_at: t.Optional(t.Date()),
      description: t.Optional(
        t.String({
          example: '<p><strong>Some</strong> funny example.</p>',
          description: 'The description of the season eventually in HTML format',
        }),
      ),
      description_is_html: t.Optional(
        t.Boolean({ description: 'Determines whether `description` is in HTML format or plain.' }),
      ),
      description_plain: t.Optional(
        t.String({
          example: 'Some funny example.',
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
        }),
      ),
      first_released_episode_id: t.Optional(
        t.String({
          format: 'uuid',
          example: '73a97f1a-5c3c-4226-8ab3-1d7f9e486e4d',
          description:
            'This will be replaced by the relationship `first_released_episode` in a future update.<br/>\nThe ID of the first released episode within the season\n',
          deprecated: true,
        }),
      ),
      last_released_episode_id: t.Optional(
        t.String({
          format: 'uuid',
          example: 'a50b7a22-2128-46d7-b3df-2b308df21bf0',
          description:
            'This will be replaced by the relationship `last_released_episode` in a future update.<br/>\nThe ID of the most recently released episode within the season\n',
          deprecated: true,
        }),
      ),
      season_number: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The number of the season. This could be `null` as well.',
        }),
      ),
      sort_title: t.Optional(
        t.String({
          example: 'awesome season',
          description:
            'The title of the season modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'inactive'], {
          description: 'The current status of the season',
          default: undefined,
        }),
      ),
      title: t.Optional(
        t.String({ example: 'The Aweseom Season', description: 'The title of the season' }),
      ),
      updated_at: t.Optional(t.Date()),
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
  relationships: t.Optional(
    t.Object({
      cascaded_cover_image: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          {
            description:
              "The cover art for this season. If there is no specific cover for the season,\nthe cover image of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
          },
        ),
      ),
      classification_inclusions: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of classifications associated with the season' },
        ),
      ),
      cover_image: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { description: 'The cover image for the season' },
        ),
      ),
      credits: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of credits given to people in the season' },
        ),
      ),
      episodes: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          {
            title:
              'A list of published and released episodes with an actual media file within the season',
          },
        ),
      ),
      first_released_episode: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { description: 'The first released episode within the season' },
        ),
      ),
      images: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'Both the cover image and the cascaded cover image for the season' },
        ),
      ),
      last_released_episode: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { description: 'The most recently released episode within the season' },
        ),
      ),
      series: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { title: 'The series the season belongs to' },
        ),
      ),
      taggings: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of associations linking tags to the season.', deprecated: true },
        ),
      ),
      tags: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of tags associated with the season', deprecated: true },
        ),
      ),
    }),
  ),
  type: t.Optional(
    t.String({ example: 'seasons', description: 'The type of resource. This is always `seasons`' }),
  ),
})

export const SeriesSchema = t.Object({
  attributes: t.Optional(
    t.Object({
      amazon_subscription_url: t.Optional(
        t.String({ description: 'The Amazon Music subscription URL' }),
      ),
      castbox_subscription_url: t.Optional(
        t.String({ description: 'The CastBox subscription URL' }),
      ),
      cover_image_id: t.Optional(
        t.String({
          format: 'uuid',
          example: 'ec8f13bf-77c0-40fe-933a-8c088c16bc17',
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this series. The `/images` endpoint provideds details to the image.\n',
          deprecated: true,
        }),
      ),
      created_at: t.Optional(t.Date()),
      description: t.Optional(
        t.String({
          example: '<p><strong>Some</strong> funny example.</p>',
          description: 'The description of the series eventually in HTML format',
        }),
      ),
      description_is_html: t.Optional(
        t.Boolean({ description: 'Determines whether `description` is in HTML format or plain.' }),
      ),
      description_plain: t.Optional(
        t.String({
          example: 'Some funny example.',
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
        }),
      ),
      facebook_url: t.Optional(t.String({ description: 'The URL of the series on Facebook' })),
      google_subscription_url: t.Optional(t.String({ description: 'The Google subscription URL' })),
      iheart_subscription_url: t.Optional(
        t.String({ description: 'The iHeartRadio subscription URL' }),
      ),
      instagram_url: t.Optional(t.String({ description: 'The URL of the series on Instagram' })),
      itunes_subscription_badge_enabled: t.Optional(
        t.Boolean({
          description:
            'If `null` or `true`, the ART19 web player will render an iTunes subscription badge',
        }),
      ),
      itunes_subscription_url: t.Optional(
        t.String({ description: 'The Apple iTunes subscription URL' }),
      ),
      linkedin_url: t.Optional(t.String({ description: 'The URL of the series on LinkedIn' })),
      pocket_casts_subscription_url: t.Optional(
        t.String({ description: 'The Pocket Casts subscription URL' }),
      ),
      podcast_subscription_url: t.Optional(
        t.String({
          example: 'https://rss.art19.com/greatest-show-ever',
          description: 'The URL of the RSS feed',
        }),
      ),
      public_page_enabled: t.Optional(
        t.Boolean({
          description:
            'If this is `true`, a public web page for this series is available under\n`https://art19.com/shows/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the series as well as descriptive links to all its\nepisodes. If this is `false`, no such public page is available.\n',
        }),
      ),
      public_title: t.Optional(
        t.String({
          description: 'If present, this is the preferred title for the series in the RSS Feed',
        }),
      ),
      radio_public_subscription_url: t.Optional(
        t.String({ description: 'The RadioPublic subscription URL' }),
      ),
      rss_author: t.Optional(t.String({ description: 'The author responsible for the RSS feed' })),
      rss_copyright: t.Optional(
        t.String({
          description:
            'The copyright disclaimer for the contents of the show, appearing after a © symbol, e.g. `2020 ART19, Inc.`',
        }),
      ),
      rss_email: t.Optional(t.String({ description: 'The pubic point of contact for the show' })),
      rss_owner: t.Optional(t.String({ description: 'The name of the contact for the show' })),
      slug: t.Optional(
        t.String({
          example: 'greatest-show-ever',
          description:
            "This slug is unique over all series and networks system wide and is used to access the series' feed\nas well as its eventually enabled public page on ART19.\n",
        }),
      ),
      sort_title: t.Optional(
        t.String({
          example: 'greatest show ever',
          description:
            'The title of the series modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
        }),
      ),
      spotify_subscription_badge_enabled: t.Optional(
        t.Boolean({
          description:
            'If `null` or `true`, the ART19 web player will render a Spotify subscription badge',
        }),
      ),
      spotify_subscription_url: t.Optional(
        t.String({ description: 'The Spotify subscription URL' }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'inactive'], {
          description: 'The status of the series',
          default: undefined,
        }),
      ),
      stitcher_subscription_badge_enabled: t.Optional(
        t.Boolean({
          description:
            'If `null` or `true`, the ART19 web player will render a Stitcher subscription badge',
        }),
      ),
      stitcher_subscription_url: t.Optional(
        t.String({ description: 'The Stitcher subscription URL' }),
      ),
      title: t.Optional(
        t.String({ example: 'The greatest show ever', description: 'The title of the series' }),
      ),
      tumblr_url: t.Optional(t.String({ description: 'The URL of the series on Tumblr' })),
      tune_in_subscription_url: t.Optional(
        t.String({ description: 'The TuneIn subscription URL' }),
      ),
      twitter_url: t.Optional(t.String({ description: 'The URL of the series on Twitter' })),
      type: t.Optional(t.Literal('Series', { description: 'The type of the series' })),
      updated_at: t.Optional(t.Date()),
      website_url: t.Optional(t.String({ description: 'The custom website URL for the series' })),
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'c1fbb1bf-45b1-4803-986e-123166f7f427' })),
  relationships: t.Optional(
    t.Object({
      classification_inclusions: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of classifications associated with the series' },
        ),
      ),
      cover_image: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { description: 'The cover image for the series' },
        ),
      ),
      credits: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of credits given to people in the series' },
        ),
      ),
      episodes: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of published and released episodes with an actual media file' },
        ),
      ),
      images: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'The cover image for the series' },
        ),
      ),
      network: t.Optional(
        t.Object(
          { data: t.Optional(ResourceIdentifierSchema) },
          { title: 'The network the series belongs to' },
        ),
      ),
      seasons: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of seasons in the series' },
        ),
      ),
      taggings: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of associations linking tags to the series', deprecated: true },
        ),
      ),
      tags: t.Optional(
        t.Object(
          { data: t.Optional(t.Array(ResourceIdentifierSchema)) },
          { title: 'A list of tags associated with the series', deprecated: true },
        ),
      ),
    }),
  ),
  type: t.Optional(
    t.String({ example: 'series', description: 'The type of resource. This is always `series`' }),
  ),
})
