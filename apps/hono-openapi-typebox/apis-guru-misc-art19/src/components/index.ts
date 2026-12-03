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

export const ClassificationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        display_name: Type.Optional(
          Type.String({ description: 'Human readable representation of the classification' }),
        ),
        metadata: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'An object with more detailed information about the classification.\nThe possible members are different per type of classification.\n',
            },
          ),
        ),
        parent_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `parent` in a future update.<br/>\nFor hierarchical classifications, this is the ID of the parent classification\n',
            deprecated: true,
          }),
        ),
        tree_path: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'For hierarchical classifications this is the list of IDs reflecting the hierarchy starting\nwith the root level node.\n',
            examples: [
              ['cf6cfcd6-6221-4b63-b068-14d885193a8e', '6172c736-8d9e-4d40-8c43-8bf7070c0c94'],
            ],
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('AlternateFeedType'),
              Type.Literal('Genre'),
              Type.Literal('Industry'),
              Type.Literal('Language'),
              Type.Literal('MediaRating'),
            ],
            {
              description:
                'The type of classification. The type of retrievable classifications depends on the privileges\nof the credential being used.\n',
              examples: ['Genre'],
            },
          ),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        value: Type.Optional(
          Type.String({
            description:
              'The value the classification represents. The meaning of this attribute depends on the type of classification.\n',
          }),
        ),
        value_path: Type.Optional(
          Type.String({
            description:
              'For hierarchical classifications this is a concatenated string of all the classification\nvalues from the root to this classification using a `: ` as separator.\n',
            examples: ['Comedy: Standup'],
          }),
        ),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `classifications`',
        examples: ['classifications'],
      }),
    ),
  },
  {
    ref: 'Classification',
    description:
      "A classification, in general, is something that can describe other resources, such as countries, genres or\nlanguages. How they're described (included or excluded, and whether they're the primary classification\nof this type) is handled using other resources. Different functions of ART19 rely on classifications differently,\nand could have an effect only on directory information, or may have an effect on ad decisioning.\n",
  },
)

export type Classification = Static<typeof ClassificationSchema>

export const ResourceIdentifierSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the resource',
        examples: ['2d7e9be5-0b5a-43d3-9b75-04ec0c0edae8'],
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the resource' })),
  },
  { ref: 'ResourceIdentifier' },
)

export type ResourceIdentifier = Static<typeof ResourceIdentifierSchema>

export const ClassificationInclusionSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        classification_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `classification` in a future update.<br/>\nThe ID of the classification linked to the entity\n',
            examples: ['497aad13-1c96-41d8-80e2-9a5aa7bc96fa'],
            deprecated: true,
          }),
        ),
        classification_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('AlternateFeedType'),
              Type.Literal('Genre'),
              Type.Literal('Industry'),
              Type.Literal('Language'),
              Type.Literal('MediaRating'),
            ],
            {
              description:
                'This will be replaced by the relationship `classification` in a future update.<br/>',
              deprecated: true,
            },
          ),
        ),
        classified_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `classified` in a future update.<br/>\nThe ID of the entity linked to the classification\n',
            examples: ['8e9dc5d8-8a16-424e-ba96-6a7261a9a23b'],
            deprecated: true,
          }),
        ),
        classified_type: Type.Optional(
          Type.Union([Type.Literal('Series'), Type.Literal('Season'), Type.Literal('Episode')], {
            description:
              'This will be replaced by the relationship `classified` in a future update.<br/>',
            deprecated: true,
          }),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        position: Type.Optional(
          Type.Integer({
            description:
              'The position or order of the linked classification within the classified resource',
          }),
        ),
        primary: Type.Optional(
          Type.Boolean({
            description:
              'When `true` it describes the best classification of a specific type for a given\nclassified item\n',
          }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        classification: Type.Optional(
          Type.Object({ data: Type.Optional(ResourceIdentifierSchema) }),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `classification_inclusion`',
        examples: ['classification_inclusion'],
      }),
    ),
  },
  {
    ref: 'ClassificationInclusion',
    description:
      'Connects a Classification with a classified item like a Series, Season or Episode.\n',
  },
)

export type ClassificationInclusion = Static<typeof ClassificationInclusionSchema>

export const CreditSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        position: Type.Optional(
          Type.Integer({
            description:
              'The order of this credit within all credits of the referenced creditable entity',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('AnchorCredit'),
              Type.Literal('AssociateProducerCredit'),
              Type.Literal('AuthorCredit'),
              Type.Literal('CastCredit'),
              Type.Literal('CoHostCredit'),
              Type.Literal('ComposerCredit'),
              Type.Literal('CreatorCredit'),
              Type.Literal('Credit'),
              Type.Literal('DirectorCredit'),
              Type.Literal('EditorCredit'),
              Type.Literal('EngineerCredit'),
              Type.Literal('ExecutiveProducerCredit'),
              Type.Literal('GuestCoHostCredit'),
              Type.Literal('GuestCredit'),
              Type.Literal('GuestHostCredit'),
              Type.Literal('HeadWriterCredit'),
              Type.Literal('HostCredit'),
              Type.Literal('ProducerCredit'),
              Type.Literal('ReporterCredit'),
              Type.Literal('SeniorProducerCredit'),
              Type.Literal('SidekickCredit'),
              Type.Literal('VideoProducerCredit'),
              Type.Literal('WriterCredit'),
            ],
            { description: 'The type of credit the linked person has on the referenced entity' },
          ),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        creditable: Type.Optional(Type.Object({ data: Type.Optional(ResourceIdentifierSchema) })),
        person: Type.Optional(Type.Object({ data: Type.Optional(ResourceIdentifierSchema) })),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `credits`',
        examples: ['credits'],
      }),
    ),
  },
  {
    ref: 'Credit',
    description:
      'A credit links a specific person to a series, season, or episode in a specific role.\n',
  },
)

export type Credit = Static<typeof CreditSchema>

export const EpisodeSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        allow_user_comments: Type.Optional(
          Type.Boolean({
            description: 'Only visible to credentials having write privileges for the series.\n',
          }),
        ),
        cascaded_cover_image_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode. This is the preferred image ID to use.\nIf there is no specific cover for the episode, the image ID of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
            examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
            deprecated: true,
          }),
        ),
        cover_image_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
            examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
            deprecated: true,
          }),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        description: Type.Optional(
          Type.String({
            description: 'The description of the episode, possibly in HTML format',
            examples: ['<p><strong>Some</strong> funny example.</p>'],
          }),
        ),
        description_is_html: Type.Optional(
          Type.Boolean({
            description: 'Determines whether `description` is in HTML format or plain.',
          }),
        ),
        description_plain: Type.Optional(
          Type.String({
            description:
              'The description with all HTML markup removed. If the description does not contain markup,\nthis is identical to `description`.\n',
            examples: ['Some funny example.'],
          }),
        ),
        file_name: Type.Optional(
          Type.String({
            description:
              'The file name, without extension, to present users when downloading the episode',
          }),
        ),
        itunes_type: Type.Optional(
          Type.Union([Type.Literal('full'), Type.Literal('bonus'), Type.Literal('trailer')], {
            description: "The type of the episode according to Apple's type categorization",
          }),
        ),
        listen_count: Type.Optional(
          Type.Integer({
            description:
              'The number of total downloads all time for this episode.\nOnly visible if the credential has the right privilege on the series.\n',
          }),
        ),
        premium_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('inactive'),
              Type.Literal('force-active'),
              Type.Literal('force-inactive'),
            ],
            { description: 'The current premium status of the episode' },
          ),
        ),
        published: Type.Optional(
          Type.Boolean({
            description:
              'If `true`, the episode will be available for download and included in the feed as soon as its\nrelease time is reached, provided it has a valid media file, and `release_end_at` is in the future (if applicable).\n',
          }),
        ),
        release_end_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The date and time when an episode will no longer be included in the feed, or available for download.\n`Published` will remain `true` unless the episode is manually unpublished.\n',
          }),
        ),
        release_immediately: Type.Optional(
          Type.Boolean({
            description:
              "If `true`, the episode's release time is set in a way it is considered released right away.\nOnly visible if the credential has write privileges on the series.\n",
            deprecated: true,
          }),
        ),
        released_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The date and time when an episode will be released. It will be available for download and included\nin the feed if this time is reached, `published` is set to `true`, and the episode has a media file.\n',
          }),
        ),
        rss_guid: Type.Optional(
          Type.String({
            description:
              'A globally unique identifier describing the episode. This ID is commonly used by podcast applications\nto determine whether an episode has already been downloaded or not.\n',
          }),
        ),
        season_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Use the relationship `season` instead.<br />\nThe ID of the season an episode belongs to. This can be `null`. A series can have episodes with and\nwithout seasons at the same time.\n',
            examples: ['eba5523d-e73a-43ec-bfd9-140ce9db76ac'],
            deprecated: true,
          }),
        ),
        series_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Use the relationship `series` instead.<br />\nThe ID of the series an episode belongs to.\n',
            examples: ['9897f8cb-ffa7-4674-9529-c6037826c738'],
            deprecated: true,
          }),
        ),
        sort_title: Type.Optional(
          Type.String({
            description:
              'The title of the episode modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
            examples: ['big hit'],
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description: 'The status of an episode',
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The title of the episode', examples: ['The Big Hit'] }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        cascaded_cover_image: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            {
              description:
                'The cover art for this episode. This is the preferred image to use.\nIf there is no specific cover image for the episode, the cover of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
            },
          ),
        ),
        classification_inclusions: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        cover_image: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            {
              description:
                'The cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
            },
          ),
        ),
        credits: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        default_marker_points: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { description: 'Only visible if the credential has write privileges on the series' },
          ),
        ),
        episode_versions: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { description: 'Only visible if the credential has write privileges on the series' },
          ),
        ),
        images: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        season: Type.Optional(Type.Object({ data: Type.Optional(ResourceIdentifierSchema) })),
        segment_lists: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { description: 'Only visible if the credential has write privileges on the series' },
          ),
        ),
        series: Type.Optional(Type.Object({ data: Type.Optional(ResourceIdentifierSchema) })),
        taggings: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { deprecated: true },
          ),
        ),
        tags: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { deprecated: true },
          ),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `episodes`',
        examples: ['episodes'],
      }),
    ),
  },
  { ref: 'Episode' },
)

export type Episode = Static<typeof EpisodeSchema>

export const ImageSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        bucket_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe ID of the owning entity\n',
            examples: ['687282a1-faf7-4d37-8f4a-cbddedf6db8f'],
            deprecated: true,
          }),
        ),
        bucket_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('AdRepAccount'),
              Type.Literal('Agency'),
              Type.Literal('Network'),
              Type.Literal('Series'),
              Type.Literal('User'),
            ],
            {
              description:
                'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe type of the owning entity\n',
              deprecated: true,
            },
          ),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        crop_data: Type.Optional(
          Type.Object({
            height: Type.Optional(
              Type.Number({ description: 'The height of the crop area', examples: [3000] }),
            ),
            left: Type.Optional(
              Type.Number({ description: 'The left coordinate of the crop area', examples: [100] }),
            ),
            top: Type.Optional(
              Type.Number({ description: 'The top coordinate of the crop area', examples: [150] }),
            ),
            width: Type.Optional(
              Type.Number({ description: 'The width of the crop area', examples: [3000] }),
            ),
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('invalid'),
              Type.Literal('processing'),
              Type.Literal('uploaded'),
              Type.Literal('valid'),
            ],
            {
              description:
                'The current value of the image state machine. It starts with `uploaded` and\ntransitions to `processing` once a worker has picked it up. If all variations and\nstyles of an image have been successfully created, the status becomes `valid`. In\ncase of a problem during the processing it changes to `invalid`.\n',
            },
          ),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        media_assets: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `images`',
        examples: ['images'],
      }),
    ),
  },
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const LinksSchema = Type.Object(
  {
    first: Type.Optional(
      Type.String({
        description: 'A URL to retrieve the first page of data keeping the provided page size',
      }),
    ),
    last: Type.Optional(
      Type.String({
        description: 'A URL to retrieve the last page of data keeping the provided page size',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'A URL to retrieve the next page of data keeping the provided page size',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description: 'A URL to retrieve the previous page of keeping using the provided page size',
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'A URL to retrieve the collection as the primary data' }),
    ),
  },
  { ref: 'Links' },
)

export type Links = Static<typeof LinksSchema>

export const MediaAssetSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        attachment_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe ID of the entity this media asset is attached to\n',
            examples: ['09a93847-d5bf-47b4-90d6-854e95011951'],
            deprecated: true,
          }),
        ),
        attachment_type: Type.Optional(
          Type.Union(
            [Type.Literal('Image'), Type.Literal('Segment'), Type.Literal('SegmentList')],
            {
              description:
                'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe type of the entity this media asset is attached to\n',
              deprecated: true,
            },
          ),
        ),
        cdn_url: Type.Optional(
          Type.String({ description: 'The CDN-URL where the media asset is available' }),
        ),
        content_type: Type.Optional(
          Type.String({
            description: 'The MIME type of the media asset',
            examples: ['image/jpeg'],
          }),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        file_name: Type.Optional(
          Type.String({
            description: 'The filename of the media asset without any path components.\n',
          }),
        ),
        file_size: Type.Optional(
          Type.Integer({
            description: 'The size in bytes of the media asset',
            examples: [2544307],
          }),
        ),
        size_height: Type.Optional(
          Type.Integer({
            description: 'The height in pixels of the media asset, if the media asset is an image',
            examples: [1839],
          }),
        ),
        size_width: Type.Optional(
          Type.Integer({
            description: 'The width in pixels of the media asset, if the media asset is an image',
            examples: [1839],
          }),
        ),
        style: Type.Optional(
          Type.Union(
            [
              Type.Literal('info'),
              Type.Literal('itunes'),
              Type.Literal('medium'),
              Type.Literal('original'),
              Type.Literal('regular'),
              Type.Literal('square-400'),
              Type.Literal('square-640'),
              Type.Literal('square-888'),
              Type.Literal('square-3000'),
              Type.Literal('stripped-original'),
              Type.Literal('thumb'),
              Type.Literal('waveform_data'),
            ],
            {
              description:
                'The style of the media asset. A media asset is part of a collection of related media files,\nfor example an image or an episode (audio). Images usually have differently sized versions,\nand episodes can have different audio formats.\n',
              examples: ['regular'],
            },
          ),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `media_assets`',
        examples: ['media_assets'],
      }),
    ),
  },
  { ref: 'MediaAsset' },
)

export type MediaAsset = Static<typeof MediaAssetSchema>

export const NetworkSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        copyright: Type.Optional(Type.String({ description: 'The copyright of the network' })),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        description: Type.Optional(
          Type.String({
            description: 'The description of the network eventually in HTML format',
            examples: ['<p><strong>Some</strong> funny example.</p>'],
          }),
        ),
        description_is_html: Type.Optional(
          Type.Boolean({
            description: 'Determines whether `description` is in HTML format or plain.',
          }),
        ),
        description_plain: Type.Optional(
          Type.String({
            description:
              'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
            examples: ['Some funny example.'],
          }),
        ),
        facebook_url: Type.Optional(
          Type.String({ description: 'Where to find this network on Facebook' }),
        ),
        instagram_url: Type.Optional(
          Type.String({ description: 'Where to find this network on Instagram' }),
        ),
        linkedin_url: Type.Optional(
          Type.String({ description: 'Where to find the network on LinkedIn' }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the network' })),
        public_email: Type.Optional(
          Type.String({ description: 'A public point of contact through email' }),
        ),
        public_page_enabled: Type.Optional(
          Type.Boolean({
            description:
              "If this is `true`, a public web page for this network is available under\n`https://art19.com/networks/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the network as well as descriptive links to all its\nseries' public pages. If this is `false`, no such public page is available.\n",
          }),
        ),
        slug: Type.Optional(
          Type.String({
            description:
              'The unique slug for the network also used on its public page for example.\nThis value is unique system-wide amongst all networks _and_ series.\n',
          }),
        ),
        tumblr_url: Type.Optional(
          Type.String({ description: 'Where to find the network on Tumblr' }),
        ),
        twitter_url: Type.Optional(
          Type.String({ description: 'Where to find the network on Twitter' }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        website_url: Type.Optional(
          Type.String({ description: 'A public website for the network' }),
        ),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        cover_image: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            { description: 'The cover image for the network' },
          ),
        ),
        images: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            {
              description:
                'A collection of images linked to the network. This currently only includes\nthe cover image for the network.\n',
            },
          ),
        ),
        parent: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            { description: 'The parent network of the network' },
          ),
        ),
        series: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { description: 'List of series within the network which are accessible to you' },
          ),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `networks`',
        examples: ['networks'],
      }),
    ),
  },
  { ref: 'Network' },
)

export type Network = Static<typeof NetworkSchema>

export const PersonSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        avatar_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `avatar` in a future update.<br/>\nThe image ID of an avatar or head shot of the person. Details can be\nretrieved using the `/images` endpoint.\n',
            examples: ['686ae786-6bbe-42f4-9a51-9e1cf207fc8b'],
            deprecated: true,
          }),
        ),
        biography: Type.Optional(
          Type.String({ description: 'The biography of the person without markup.' }),
        ),
        born: Type.Optional(
          Type.String({ format: 'date', description: 'The birthday of the person' }),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        died: Type.Optional(
          Type.String({ format: 'date', description: 'The day of death of the person' }),
        ),
        first_name: Type.Optional(Type.String({ description: 'The first name of the person' })),
        from_country: Type.Optional(Type.String({ description: 'The country the person is from' })),
        from_locality: Type.Optional(
          Type.String({ description: 'The locality or city the person is from' }),
        ),
        from_region: Type.Optional(
          Type.String({ description: 'The region/state/province the person is from' }),
        ),
        last_name: Type.Optional(Type.String({ description: 'The last name of the person' })),
        public_email: Type.Optional(
          Type.String({ description: 'The public email contact for the person' }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        avatar: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            {
              description:
                'The avatar or head shot of the person. Details can be retrieved using the `/images` endpoint.\n',
            },
          ),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `people`',
        examples: ['people'],
      }),
    ),
  },
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const ResourceLinkSchema = Type.Object(
  {
    self: Type.Optional(
      Type.String({ description: 'A URL to retrieve the resource as the primary data' }),
    ),
  },
  { ref: 'ResourceLink', description: 'Links related to the retrieved resource' },
)

export type ResourceLink = Static<typeof ResourceLinkSchema>

export const SeasonSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        cascaded_cover_image_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              "This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. If there is no specific cover for the season,\nthe image ID of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
            examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
            deprecated: true,
          }),
        ),
        cover_image_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. The `/images` endpoint provideds details to the image.\n',
            examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
            deprecated: true,
          }),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        description: Type.Optional(
          Type.String({
            description: 'The description of the season eventually in HTML format',
            examples: ['<p><strong>Some</strong> funny example.</p>'],
          }),
        ),
        description_is_html: Type.Optional(
          Type.Boolean({
            description: 'Determines whether `description` is in HTML format or plain.',
          }),
        ),
        description_plain: Type.Optional(
          Type.String({
            description:
              'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
            examples: ['Some funny example.'],
          }),
        ),
        first_released_episode_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `first_released_episode` in a future update.<br/>\nThe ID of the first released episode within the season\n',
            examples: ['73a97f1a-5c3c-4226-8ab3-1d7f9e486e4d'],
            deprecated: true,
          }),
        ),
        last_released_episode_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `last_released_episode` in a future update.<br/>\nThe ID of the most recently released episode within the season\n',
            examples: ['a50b7a22-2128-46d7-b3df-2b308df21bf0'],
            deprecated: true,
          }),
        ),
        season_number: Type.Optional(
          Type.Integer({
            description: 'The number of the season. This could be `null` as well.',
            examples: [1],
          }),
        ),
        sort_title: Type.Optional(
          Type.String({
            description:
              'The title of the season modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
            examples: ['awesome season'],
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description: 'The current status of the season',
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'The title of the season', examples: ['The Aweseom Season'] }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        cascaded_cover_image: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            {
              description:
                "The cover art for this season. If there is no specific cover for the season,\nthe cover image of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
            },
          ),
        ),
        classification_inclusions: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        cover_image: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            { description: 'The cover image for the season' },
          ),
        ),
        credits: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        episodes: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        first_released_episode: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            { description: 'The first released episode within the season' },
          ),
        ),
        images: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        last_released_episode: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            { description: 'The most recently released episode within the season' },
          ),
        ),
        series: Type.Optional(Type.Object({ data: Type.Optional(ResourceIdentifierSchema) })),
        taggings: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { deprecated: true },
          ),
        ),
        tags: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { deprecated: true },
          ),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `seasons`',
        examples: ['seasons'],
      }),
    ),
  },
  { ref: 'Season' },
)

export type Season = Static<typeof SeasonSchema>

export const SeriesSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        amazon_subscription_url: Type.Optional(
          Type.String({ description: 'The Amazon Music subscription URL' }),
        ),
        castbox_subscription_url: Type.Optional(
          Type.String({ description: 'The CastBox subscription URL' }),
        ),
        cover_image_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this series. The `/images` endpoint provideds details to the image.\n',
            examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
            deprecated: true,
          }),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        description: Type.Optional(
          Type.String({
            description: 'The description of the series eventually in HTML format',
            examples: ['<p><strong>Some</strong> funny example.</p>'],
          }),
        ),
        description_is_html: Type.Optional(
          Type.Boolean({
            description: 'Determines whether `description` is in HTML format or plain.',
          }),
        ),
        description_plain: Type.Optional(
          Type.String({
            description:
              'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
            examples: ['Some funny example.'],
          }),
        ),
        facebook_url: Type.Optional(
          Type.String({ description: 'The URL of the series on Facebook' }),
        ),
        google_subscription_url: Type.Optional(
          Type.String({ description: 'The Google subscription URL' }),
        ),
        iheart_subscription_url: Type.Optional(
          Type.String({ description: 'The iHeartRadio subscription URL' }),
        ),
        instagram_url: Type.Optional(
          Type.String({ description: 'The URL of the series on Instagram' }),
        ),
        itunes_subscription_badge_enabled: Type.Optional(
          Type.Boolean({
            description:
              'If `null` or `true`, the ART19 web player will render an iTunes subscription badge',
          }),
        ),
        itunes_subscription_url: Type.Optional(
          Type.String({ description: 'The Apple iTunes subscription URL' }),
        ),
        linkedin_url: Type.Optional(
          Type.String({ description: 'The URL of the series on LinkedIn' }),
        ),
        pocket_casts_subscription_url: Type.Optional(
          Type.String({ description: 'The Pocket Casts subscription URL' }),
        ),
        podcast_subscription_url: Type.Optional(
          Type.String({
            description: 'The URL of the RSS feed',
            examples: ['https://rss.art19.com/greatest-show-ever'],
          }),
        ),
        public_page_enabled: Type.Optional(
          Type.Boolean({
            description:
              'If this is `true`, a public web page for this series is available under\n`https://art19.com/shows/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the series as well as descriptive links to all its\nepisodes. If this is `false`, no such public page is available.\n',
          }),
        ),
        public_title: Type.Optional(
          Type.String({
            description: 'If present, this is the preferred title for the series in the RSS Feed',
          }),
        ),
        radio_public_subscription_url: Type.Optional(
          Type.String({ description: 'The RadioPublic subscription URL' }),
        ),
        rss_author: Type.Optional(
          Type.String({ description: 'The author responsible for the RSS feed' }),
        ),
        rss_copyright: Type.Optional(
          Type.String({
            description:
              'The copyright disclaimer for the contents of the show, appearing after a © symbol, e.g. `2020 ART19, Inc.`',
          }),
        ),
        rss_email: Type.Optional(
          Type.String({ description: 'The pubic point of contact for the show' }),
        ),
        rss_owner: Type.Optional(
          Type.String({ description: 'The name of the contact for the show' }),
        ),
        slug: Type.Optional(
          Type.String({
            description:
              "This slug is unique over all series and networks system wide and is used to access the series' feed\nas well as its eventually enabled public page on ART19.\n",
            examples: ['greatest-show-ever'],
          }),
        ),
        sort_title: Type.Optional(
          Type.String({
            description:
              'The title of the series modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
            examples: ['greatest show ever'],
          }),
        ),
        spotify_subscription_badge_enabled: Type.Optional(
          Type.Boolean({
            description:
              'If `null` or `true`, the ART19 web player will render a Spotify subscription badge',
          }),
        ),
        spotify_subscription_url: Type.Optional(
          Type.String({ description: 'The Spotify subscription URL' }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description: 'The status of the series',
          }),
        ),
        stitcher_subscription_badge_enabled: Type.Optional(
          Type.Boolean({
            description:
              'If `null` or `true`, the ART19 web player will render a Stitcher subscription badge',
          }),
        ),
        stitcher_subscription_url: Type.Optional(
          Type.String({ description: 'The Stitcher subscription URL' }),
        ),
        title: Type.Optional(
          Type.String({
            description: 'The title of the series',
            examples: ['The greatest show ever'],
          }),
        ),
        tumblr_url: Type.Optional(Type.String({ description: 'The URL of the series on Tumblr' })),
        tune_in_subscription_url: Type.Optional(
          Type.String({ description: 'The TuneIn subscription URL' }),
        ),
        twitter_url: Type.Optional(
          Type.String({ description: 'The URL of the series on Twitter' }),
        ),
        type: Type.Optional(Type.Literal('Series', { description: 'The type of the series' })),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        website_url: Type.Optional(
          Type.String({ description: 'The custom website URL for the series' }),
        ),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: Type.Optional(
      Type.Object({
        classification_inclusions: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        cover_image: Type.Optional(
          Type.Object(
            { data: Type.Optional(ResourceIdentifierSchema) },
            { description: 'The cover image for the series' },
          ),
        ),
        credits: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        episodes: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        images: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        network: Type.Optional(Type.Object({ data: Type.Optional(ResourceIdentifierSchema) })),
        seasons: Type.Optional(
          Type.Object({ data: Type.Optional(Type.Array(ResourceIdentifierSchema)) }),
        ),
        taggings: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { deprecated: true },
          ),
        ),
        tags: Type.Optional(
          Type.Object(
            { data: Type.Optional(Type.Array(ResourceIdentifierSchema)) },
            { deprecated: true },
          ),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource. This is always `series`',
        examples: ['series'],
      }),
    ),
  },
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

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
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Unauthorized\n\nA valid credential was not supplied, but one is required.\n[See RFC 7235 § 3.1](https://tools.ietf.org/html/rfc7235#section-3.1).\nA `WWW-Authenticate` header is not currently returned.\n',
}
