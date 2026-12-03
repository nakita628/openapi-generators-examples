import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ClassificationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Human readable representation of the classification',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'An object with more detailed information about the classification.\nThe possible members are different per type of classification.\n',
        }),
      ),
      parent_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `parent` in a future update.<br/>\nFor hierarchical classifications, this is the ID of the parent classification\n',
          jsonSchemaDeprecated: true,
        }),
      ),
      tree_path: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'For hierarchical classifications this is the list of IDs reflecting the hierarchy starting\nwith the root level node.\n',
          jsonSchemaExamples: [
            ['cf6cfcd6-6221-4b63-b068-14d885193a8e', '6172c736-8d9e-4d40-8c43-8bf7070c0c94'],
          ],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
          'AlternateFeedType',
          'Genre',
          'Industry',
          'Language',
          'MediaRating',
        ]).annotate({
          description:
            'The type of classification. The type of retrievable classifications depends on the privileges\nof the credential being used.\n',
          jsonSchemaExamples: ['Genre'],
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The value the classification represents. The meaning of this attribute depends on the type of classification.\n',
        }),
      ),
      value_path: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For hierarchical classifications this is a concatenated string of all the classification\nvalues from the root to this classification using a `: ` as separator.\n',
          jsonSchemaExamples: ['Comedy: Standup'],
        }),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `classifications`',
      jsonSchemaExamples: ['classifications'],
    }),
  ),
}).annotate({
  description:
    "A classification, in general, is something that can describe other resources, such as countries, genres or\nlanguages. How they're described (included or excluded, and whether they're the primary classification\nof this type) is handled using other resources. Different functions of ART19 rely on classifications differently,\nand could have an effect only on directory information, or may have an effect on ad decisioning.\n",
})

export type Classification = Schema.Schema.Type<typeof ClassificationSchema>

export const ResourceIdentifierSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the resource',
      jsonSchemaExamples: ['2d7e9be5-0b5a-43d3-9b75-04ec0c0edae8'],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the resource' })),
})

export type ResourceIdentifier = Schema.Schema.Type<typeof ResourceIdentifierSchema>

export const ClassificationInclusionSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      classification_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `classification` in a future update.<br/>\nThe ID of the classification linked to the entity\n',
          jsonSchemaExamples: ['497aad13-1c96-41d8-80e2-9a5aa7bc96fa'],
          jsonSchemaDeprecated: true,
        }),
      ),
      classification_type: Schema.optionalKey(
        Schema.Literals([
          'AlternateFeedType',
          'Genre',
          'Industry',
          'Language',
          'MediaRating',
        ]).annotate({
          description:
            'This will be replaced by the relationship `classification` in a future update.<br/>',
          jsonSchemaDeprecated: true,
        }),
      ),
      classified_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `classified` in a future update.<br/>\nThe ID of the entity linked to the classification\n',
          jsonSchemaExamples: ['8e9dc5d8-8a16-424e-ba96-6a7261a9a23b'],
          jsonSchemaDeprecated: true,
        }),
      ),
      classified_type: Schema.optionalKey(
        Schema.Literals(['Series', 'Season', 'Episode']).annotate({
          description:
            'This will be replaced by the relationship `classified` in a future update.<br/>',
          jsonSchemaDeprecated: true,
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position or order of the linked classification within the classified resource',
        }),
      ),
      primary: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When `true` it describes the best classification of a specific type for a given\nclassified item\n',
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      classification: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `classification_inclusion`',
      jsonSchemaExamples: ['classification_inclusion'],
    }),
  ),
}).annotate({
  description:
    'Connects a Classification with a classified item like a Series, Season or Episode.\n',
})

export type ClassificationInclusion = Schema.Schema.Type<typeof ClassificationInclusionSchema>

export const CreditSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The order of this credit within all credits of the referenced creditable entity',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description: 'The type of credit the linked person has on the referenced entity',
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      creditable: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }),
      ),
      person: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `credits`',
      jsonSchemaExamples: ['credits'],
    }),
  ),
}).annotate({
  description:
    'A credit links a specific person to a series, season, or episode in a specific role.\n',
})

export type Credit = Schema.Schema.Type<typeof CreditSchema>

export const EpisodeSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      allow_user_comments: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Only visible to credentials having write privileges for the series.\n',
        }),
      ),
      cascaded_cover_image_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode. This is the preferred image ID to use.\nIf there is no specific cover for the episode, the image ID of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
          jsonSchemaExamples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          jsonSchemaDeprecated: true,
        }),
      ),
      cover_image_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
          jsonSchemaExamples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          jsonSchemaDeprecated: true,
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the episode, possibly in HTML format',
          jsonSchemaExamples: ['<p><strong>Some</strong> funny example.</p>'],
        }),
      ),
      description_is_html: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Determines whether `description` is in HTML format or plain.',
        }),
      ),
      description_plain: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The description with all HTML markup removed. If the description does not contain markup,\nthis is identical to `description`.\n',
          jsonSchemaExamples: ['Some funny example.'],
        }),
      ),
      file_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The file name, without extension, to present users when downloading the episode',
        }),
      ),
      itunes_type: Schema.optionalKey(
        Schema.Literals(['full', 'bonus', 'trailer']).annotate({
          description: "The type of the episode according to Apple's type categorization",
        }),
      ),
      listen_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of total downloads all time for this episode.\nOnly visible if the credential has the right privilege on the series.\n',
        }),
      ),
      premium_status: Schema.optionalKey(
        Schema.Literals(['active', 'inactive', 'force-active', 'force-inactive']).annotate({
          description: 'The current premium status of the episode',
        }),
      ),
      published: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, the episode will be available for download and included in the feed as soon as its\nrelease time is reached, provided it has a valid media file, and `release_end_at` is in the future (if applicable).\n',
        }),
      ),
      release_end_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when an episode will no longer be included in the feed, or available for download.\n`Published` will remain `true` unless the episode is manually unpublished.\n',
        }),
      ),
      release_immediately: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If `true`, the episode's release time is set in a way it is considered released right away.\nOnly visible if the credential has write privileges on the series.\n",
          jsonSchemaDeprecated: true,
        }),
      ),
      released_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when an episode will be released. It will be available for download and included\nin the feed if this time is reached, `published` is set to `true`, and the episode has a media file.\n',
        }),
      ),
      rss_guid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A globally unique identifier describing the episode. This ID is commonly used by podcast applications\nto determine whether an episode has already been downloaded or not.\n',
        }),
      ),
      season_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Use the relationship `season` instead.<br />\nThe ID of the season an episode belongs to. This can be `null`. A series can have episodes with and\nwithout seasons at the same time.\n',
          jsonSchemaExamples: ['eba5523d-e73a-43ec-bfd9-140ce9db76ac'],
          jsonSchemaDeprecated: true,
        }),
      ),
      series_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Use the relationship `series` instead.<br />\nThe ID of the series an episode belongs to.\n',
          jsonSchemaExamples: ['9897f8cb-ffa7-4674-9529-c6037826c738'],
          jsonSchemaDeprecated: true,
        }),
      ),
      sort_title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The title of the episode modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          jsonSchemaExamples: ['big hit'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['active', 'inactive']).annotate({
          description: 'The status of an episode',
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the episode',
          jsonSchemaExamples: ['The Big Hit'],
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      cascaded_cover_image: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description:
            'The cover art for this episode. This is the preferred image to use.\nIf there is no specific cover image for the episode, the cover of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
        }),
      ),
      classification_inclusions: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      cover_image: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description:
            'The cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
        }),
      ),
      credits: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      default_marker_points: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({
          description: 'Only visible if the credential has write privileges on the series',
        }),
      ),
      episode_versions: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({
          description: 'Only visible if the credential has write privileges on the series',
        }),
      ),
      images: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      season: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }),
      ),
      segment_lists: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({
          description: 'Only visible if the credential has write privileges on the series',
        }),
      ),
      series: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }),
      ),
      taggings: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({ jsonSchemaDeprecated: true }),
      ),
      tags: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({ jsonSchemaDeprecated: true }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `episodes`',
      jsonSchemaExamples: ['episodes'],
    }),
  ),
})

export type Episode = Schema.Schema.Type<typeof EpisodeSchema>

export const ImageSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      bucket_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe ID of the owning entity\n',
          jsonSchemaExamples: ['687282a1-faf7-4d37-8f4a-cbddedf6db8f'],
          jsonSchemaDeprecated: true,
        }),
      ),
      bucket_type: Schema.optionalKey(
        Schema.Literals(['AdRepAccount', 'Agency', 'Network', 'Series', 'User']).annotate({
          description:
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe type of the owning entity\n',
          jsonSchemaDeprecated: true,
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      crop_data: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The height of the crop area', jsonSchemaExamples: [3000] }),
          ),
          left: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The left coordinate of the crop area',
              jsonSchemaExamples: [100],
            }),
          ),
          top: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The top coordinate of the crop area',
              jsonSchemaExamples: [150],
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The width of the crop area', jsonSchemaExamples: [3000] }),
          ),
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['invalid', 'processing', 'uploaded', 'valid']).annotate({
          description:
            'The current value of the image state machine. It starts with `uploaded` and\ntransitions to `processing` once a worker has picked it up. If all variations and\nstyles of an image have been successfully created, the status becomes `valid`. In\ncase of a problem during the processing it changes to `invalid`.\n',
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      media_assets: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `images`',
      jsonSchemaExamples: ['images'],
    }),
  ),
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const LinksSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL to retrieve the first page of data keeping the provided page size',
    }),
  ),
  last: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL to retrieve the last page of data keeping the provided page size',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL to retrieve the next page of data keeping the provided page size',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL to retrieve the previous page of keeping using the provided page size',
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to retrieve the collection as the primary data' }),
  ),
})

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MediaAssetSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      attachment_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe ID of the entity this media asset is attached to\n',
          jsonSchemaExamples: ['09a93847-d5bf-47b4-90d6-854e95011951'],
          jsonSchemaDeprecated: true,
        }),
      ),
      attachment_type: Schema.optionalKey(
        Schema.Literals(['Image', 'Segment', 'SegmentList']).annotate({
          description:
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe type of the entity this media asset is attached to\n',
          jsonSchemaDeprecated: true,
        }),
      ),
      cdn_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The CDN-URL where the media asset is available' }),
      ),
      content_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The MIME type of the media asset',
          jsonSchemaExamples: ['image/jpeg'],
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      file_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The filename of the media asset without any path components.\n',
        }),
      ),
      file_size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The size in bytes of the media asset',
          jsonSchemaExamples: [2544307],
        }),
      ),
      size_height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The height in pixels of the media asset, if the media asset is an image',
          jsonSchemaExamples: [1839],
        }),
      ),
      size_width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The width in pixels of the media asset, if the media asset is an image',
          jsonSchemaExamples: [1839],
        }),
      ),
      style: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'The style of the media asset. A media asset is part of a collection of related media files,\nfor example an image or an episode (audio). Images usually have differently sized versions,\nand episodes can have different audio formats.\n',
          jsonSchemaExamples: ['regular'],
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `media_assets`',
      jsonSchemaExamples: ['media_assets'],
    }),
  ),
})

export type MediaAsset = Schema.Schema.Type<typeof MediaAssetSchema>

export const NetworkSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      copyright: Schema.optionalKey(
        Schema.String.annotate({ description: 'The copyright of the network' }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the network eventually in HTML format',
          jsonSchemaExamples: ['<p><strong>Some</strong> funny example.</p>'],
        }),
      ),
      description_is_html: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Determines whether `description` is in HTML format or plain.',
        }),
      ),
      description_plain: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          jsonSchemaExamples: ['Some funny example.'],
        }),
      ),
      facebook_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Where to find this network on Facebook' }),
      ),
      instagram_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Where to find this network on Instagram' }),
      ),
      linkedin_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Where to find the network on LinkedIn' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the network' })),
      public_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'A public point of contact through email' }),
      ),
      public_page_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If this is `true`, a public web page for this network is available under\n`https://art19.com/networks/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the network as well as descriptive links to all its\nseries' public pages. If this is `false`, no such public page is available.\n",
        }),
      ),
      slug: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The unique slug for the network also used on its public page for example.\nThis value is unique system-wide amongst all networks _and_ series.\n',
        }),
      ),
      tumblr_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Where to find the network on Tumblr' }),
      ),
      twitter_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Where to find the network on Twitter' }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      website_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'A public website for the network' }),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      cover_image: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description: 'The cover image for the network',
        }),
      ),
      images: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({
          description:
            'A collection of images linked to the network. This currently only includes\nthe cover image for the network.\n',
        }),
      ),
      parent: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description: 'The parent network of the network',
        }),
      ),
      series: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({
          description: 'List of series within the network which are accessible to you',
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `networks`',
      jsonSchemaExamples: ['networks'],
    }),
  ),
})

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const PersonSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      avatar_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `avatar` in a future update.<br/>\nThe image ID of an avatar or head shot of the person. Details can be\nretrieved using the `/images` endpoint.\n',
          jsonSchemaExamples: ['686ae786-6bbe-42f4-9a51-9e1cf207fc8b'],
          jsonSchemaDeprecated: true,
        }),
      ),
      biography: Schema.optionalKey(
        Schema.String.annotate({ description: 'The biography of the person without markup.' }),
      ),
      born: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The birthday of the person' }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      died: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The day of death of the person' }),
      ),
      first_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The first name of the person' }),
      ),
      from_country: Schema.optionalKey(
        Schema.String.annotate({ description: 'The country the person is from' }),
      ),
      from_locality: Schema.optionalKey(
        Schema.String.annotate({ description: 'The locality or city the person is from' }),
      ),
      from_region: Schema.optionalKey(
        Schema.String.annotate({ description: 'The region/state/province the person is from' }),
      ),
      last_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The last name of the person' }),
      ),
      public_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'The public email contact for the person' }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      avatar: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description:
            'The avatar or head shot of the person. Details can be retrieved using the `/images` endpoint.\n',
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `people`',
      jsonSchemaExamples: ['people'],
    }),
  ),
})

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const ResourceLinkSchema = Schema.Struct({
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to retrieve the resource as the primary data' }),
  ),
}).annotate({ description: 'Links related to the retrieved resource' })

export type ResourceLink = Schema.Schema.Type<typeof ResourceLinkSchema>

export const SeasonSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      cascaded_cover_image_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            "This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. If there is no specific cover for the season,\nthe image ID of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
          jsonSchemaExamples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          jsonSchemaDeprecated: true,
        }),
      ),
      cover_image_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. The `/images` endpoint provideds details to the image.\n',
          jsonSchemaExamples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          jsonSchemaDeprecated: true,
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the season eventually in HTML format',
          jsonSchemaExamples: ['<p><strong>Some</strong> funny example.</p>'],
        }),
      ),
      description_is_html: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Determines whether `description` is in HTML format or plain.',
        }),
      ),
      description_plain: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          jsonSchemaExamples: ['Some funny example.'],
        }),
      ),
      first_released_episode_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `first_released_episode` in a future update.<br/>\nThe ID of the first released episode within the season\n',
          jsonSchemaExamples: ['73a97f1a-5c3c-4226-8ab3-1d7f9e486e4d'],
          jsonSchemaDeprecated: true,
        }),
      ),
      last_released_episode_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `last_released_episode` in a future update.<br/>\nThe ID of the most recently released episode within the season\n',
          jsonSchemaExamples: ['a50b7a22-2128-46d7-b3df-2b308df21bf0'],
          jsonSchemaDeprecated: true,
        }),
      ),
      season_number: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of the season. This could be `null` as well.',
          jsonSchemaExamples: [1],
        }),
      ),
      sort_title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The title of the season modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          jsonSchemaExamples: ['awesome season'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['active', 'inactive']).annotate({
          description: 'The current status of the season',
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the season',
          jsonSchemaExamples: ['The Aweseom Season'],
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      cascaded_cover_image: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description:
            "The cover art for this season. If there is no specific cover for the season,\nthe cover image of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
        }),
      ),
      classification_inclusions: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      cover_image: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description: 'The cover image for the season',
        }),
      ),
      credits: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      episodes: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      first_released_episode: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description: 'The first released episode within the season',
        }),
      ),
      images: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      last_released_episode: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description: 'The most recently released episode within the season',
        }),
      ),
      series: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }),
      ),
      taggings: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({ jsonSchemaDeprecated: true }),
      ),
      tags: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({ jsonSchemaDeprecated: true }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `seasons`',
      jsonSchemaExamples: ['seasons'],
    }),
  ),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const SeriesSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      amazon_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The Amazon Music subscription URL' }),
      ),
      castbox_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The CastBox subscription URL' }),
      ),
      cover_image_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this series. The `/images` endpoint provideds details to the image.\n',
          jsonSchemaExamples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          jsonSchemaDeprecated: true,
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the series eventually in HTML format',
          jsonSchemaExamples: ['<p><strong>Some</strong> funny example.</p>'],
        }),
      ),
      description_is_html: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Determines whether `description` is in HTML format or plain.',
        }),
      ),
      description_plain: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          jsonSchemaExamples: ['Some funny example.'],
        }),
      ),
      facebook_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the series on Facebook' }),
      ),
      google_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The Google subscription URL' }),
      ),
      iheart_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The iHeartRadio subscription URL' }),
      ),
      instagram_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the series on Instagram' }),
      ),
      itunes_subscription_badge_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `null` or `true`, the ART19 web player will render an iTunes subscription badge',
        }),
      ),
      itunes_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The Apple iTunes subscription URL' }),
      ),
      linkedin_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the series on LinkedIn' }),
      ),
      pocket_casts_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The Pocket Casts subscription URL' }),
      ),
      podcast_subscription_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL of the RSS feed',
          jsonSchemaExamples: ['https://rss.art19.com/greatest-show-ever'],
        }),
      ),
      public_page_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If this is `true`, a public web page for this series is available under\n`https://art19.com/shows/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the series as well as descriptive links to all its\nepisodes. If this is `false`, no such public page is available.\n',
        }),
      ),
      public_title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If present, this is the preferred title for the series in the RSS Feed',
        }),
      ),
      radio_public_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The RadioPublic subscription URL' }),
      ),
      rss_author: Schema.optionalKey(
        Schema.String.annotate({ description: 'The author responsible for the RSS feed' }),
      ),
      rss_copyright: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The copyright disclaimer for the contents of the show, appearing after a © symbol, e.g. `2020 ART19, Inc.`',
        }),
      ),
      rss_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pubic point of contact for the show' }),
      ),
      rss_owner: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the contact for the show' }),
      ),
      slug: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "This slug is unique over all series and networks system wide and is used to access the series' feed\nas well as its eventually enabled public page on ART19.\n",
          jsonSchemaExamples: ['greatest-show-ever'],
        }),
      ),
      sort_title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The title of the series modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          jsonSchemaExamples: ['greatest show ever'],
        }),
      ),
      spotify_subscription_badge_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `null` or `true`, the ART19 web player will render a Spotify subscription badge',
        }),
      ),
      spotify_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The Spotify subscription URL' }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['active', 'inactive']).annotate({
          description: 'The status of the series',
        }),
      ),
      stitcher_subscription_badge_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `null` or `true`, the ART19 web player will render a Stitcher subscription badge',
        }),
      ),
      stitcher_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The Stitcher subscription URL' }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the series',
          jsonSchemaExamples: ['The greatest show ever'],
        }),
      ),
      tumblr_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the series on Tumblr' }),
      ),
      tune_in_subscription_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The TuneIn subscription URL' }),
      ),
      twitter_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the series on Twitter' }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('Series').annotate({ description: 'The type of the series' }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      website_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The custom website URL for the series' }),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      classification_inclusions: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      cover_image: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }).annotate({
          description: 'The cover image for the series',
        }),
      ),
      credits: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      episodes: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      images: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      network: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(ResourceIdentifierSchema) }),
      ),
      seasons: Schema.optionalKey(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)) }),
      ),
      taggings: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({ jsonSchemaDeprecated: true }),
      ),
      tags: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ResourceIdentifierSchema)),
        }).annotate({ jsonSchemaDeprecated: true }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource. This is always `series`',
      jsonSchemaExamples: ['series'],
    }),
  ),
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const ApiKeySecurityScheme = {
  description:
    'Authentication is **REQUIRED** for all APIs using an API token, which is placed into an HTTP Authorization header.\n\nThis token is generated by ART19 Support and consists of a shared secret placed in the `token`\nparameter and a credential ID placed in the `credential` parameter.\n\nThe final Authorization header will look like this:\n\n```\nAuthorization: Token token="V2h5LCBoZWxsbyB0aGVyZSE=", credential="8f71320c-fdbc-4934-b3b9-f1eda4fb39a9"\n```\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const ForbiddenResponse = {
  description:
    'Forbidden\n\nThe provided credential is not authorized to access the requested resource or collection.\n[See RFC 7231 § 6.5.3](https://tools.ietf.org/html/rfc7231#section-6.5.3)\n',
}
export const NotAcceptableResponse = {
  description:
    'Not Acceptable\n\nThe client requested a response format which cannot be satisfied. Ensure that you specify the\ncorrect `Accept` header. [See RFC 7231 § 6.5.6](https://tools.ietf.org/html/rfc7231#section-6.5.6).\n',
}
export const NotFoundResponse = {
  description:
    'Not Found\n\nThe requested resource/collection does not exist. [See RFC 7231 § 6.5.4](https://tools.ietf.org/html/rfc7231#section-6.5.4).\n',
}
export const RateLimitExceededResponse = {
  description: 'Rate limit exceeded',
  headers: {
    'Retry-After': {
      description:
        'The number of seconds after which the request can be retried.\nSince the rate limit is per minute, this value ranges from 1 to 59.\nConforms to [RFC 7231 § 7.1.3](https://tools.ietf.org/html/rfc7231#section-7.1.3).\n',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Unauthorized\n\nA valid credential was not supplied, but one is required.\n[See RFC 7235 § 3.1](https://tools.ietf.org/html/rfc7235#section-3.1).\nA `WWW-Authenticate` header is not currently returned.\n',
}

export const getClassificationInclusionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.optionalKey(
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
      'page[size]': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      classification_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      classification_type: Schema.optionalKey(
        Schema.Literals(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
      ),
      classified_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      classified_type: Schema.optionalKey(Schema.Literals(['Series', 'Season', 'Episode'])),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['classification_value', 'created_at', 'position'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ClassificationInclusionSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getClassificationInclusionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(ClassificationInclusionSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getClassificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.optionalKey(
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
      'page[size]': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
      ),
      q: Schema.optionalKey(Schema.String),
      is_country: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['created_at', 'updated_at', 'value']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ClassificationSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getClassificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(ClassificationSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getCreditsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.optionalKey(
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
      'page[size]': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      creditable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      creditable_type: Schema.optionalKey(Schema.Literals(['Series', 'Season', 'Episode'])),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['created_at', 'position', 'updated_at']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CreditSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getCreditsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(CreditSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      'page[size]': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      included_in_inventory_calendar: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      month: Schema.optionalKey(Schema.String),
      published: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
      released_after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      released_before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      rss: Schema.optionalKey(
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
      season_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      series_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      sort: Schema.optionalKey(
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
                'created_at',
                'earliest_released_at',
                'released_at',
                'released_or_created_at',
                'sort_title',
                'title',
                'updated_at',
              ]),
            ),
          ),
        ),
      ),
      year: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(EpisodeSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getEpisodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(EpisodeSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getEpisodesIdNextSiblingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rss: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(EpisodeSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getEpisodesIdPreviousSiblingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rss: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(EpisodeSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ImageSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getImagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(ImageSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getMediaAssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(MediaAssetSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getMediaAssetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(MediaAssetSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getNetworksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.optionalKey(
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
      'page[size]': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      q: Schema.optionalKey(Schema.String),
      ad_rep_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ad_deal_status: Schema.optionalKey(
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
              Schema.Literals(['active', 'inactive', 'pending_active', 'pending_inactive']),
            ),
          ),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['created_at', 'name', 'updated_at']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(NetworkSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getNetworksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(NetworkSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.optionalKey(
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
      'page[size]': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['created_at', 'first_name', 'last_name', 'updated_at'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(PersonSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getPeopleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(PersonSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getSeasonsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.optionalKey(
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
      'page[size]': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      series_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['created_at', 'sort_title', 'title', 'updated_at'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(SeasonSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getSeasonsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(SeasonSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})

export const getSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
      'page[number]': Schema.optionalKey(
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
      'page[size]': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      ad_rep_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      network_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
                'created_at',
                'episode_released_at',
                'sort_title',
                'title',
                'updated_at',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(SeriesSchema)),
      links: Schema.optionalKey(LinksSchema),
    }),
  ),
})

export const getSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(SeriesSchema),
      links: Schema.optionalKey(ResourceLinkSchema),
    }),
  ),
})
