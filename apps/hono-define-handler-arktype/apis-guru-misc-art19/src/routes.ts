import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ClassificationSchema = type({
  'attributes?': type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'display_name?': type('string').describe('Human readable representation of the classification'),
    'metadata?': type({}).describe(
      'An object with more detailed information about the classification.\nThe possible members are different per type of classification.\n',
    ),
    'parent_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `parent` in a future update.<br/>\nFor hierarchical classifications, this is the ID of the parent classification\n',
    ),
    'tree_path?': type('string.uuid[]').describe(
      'For hierarchical classifications this is the list of IDs reflecting the hierarchy starting\nwith the root level node.\n',
    ),
    'type?': type(
      "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
    ).describe(
      'The type of classification. The type of retrievable classifications depends on the privileges\nof the credential being used.\n',
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'value?': type('string').describe(
      'The value the classification represents. The meaning of this attribute depends on the type of classification.\n',
    ),
    'value_path?': type('string').describe(
      'For hierarchical classifications this is a concatenated string of all the classification\nvalues from the root to this classification using a `: ` as separator.\n',
    ),
  }),
  'id?': 'string.uuid',
  'type?': type('string').describe('The type of resource. This is always `classifications`'),
}).describe(
  "A classification, in general, is something that can describe other resources, such as countries, genres or\nlanguages. How they're described (included or excluded, and whether they're the primary classification\nof this type) is handled using other resources. Different functions of ART19 rely on classifications differently,\nand could have an effect only on directory information, or may have an effect on ad decisioning.\n",
)

export type Classification = typeof ClassificationSchema.infer

export const ResourceIdentifierSchema = type({
  'id?': type('string.uuid').describe('The ID of the resource'),
  'type?': type('string').describe('The type of the resource'),
})

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const ClassificationInclusionSchema = type({
  'attributes?': type({
    'classification_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `classification` in a future update.<br/>\nThe ID of the classification linked to the entity\n',
    ),
    'classification_type?': type(
      "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
    ).describe(
      'This will be replaced by the relationship `classification` in a future update.<br/>',
    ),
    'classified_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `classified` in a future update.<br/>\nThe ID of the entity linked to the classification\n',
    ),
    'classified_type?': type("'Series' | 'Season' | 'Episode'").describe(
      'This will be replaced by the relationship `classified` in a future update.<br/>',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'position?': type('number.integer').describe(
      'The position or order of the linked classification within the classified resource',
    ),
    'primary?': type('boolean').describe(
      'When `true` it describes the best classification of a specific type for a given\nclassified item\n',
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'id?': 'string.uuid',
  'relationships?': type({ 'classification?': type({ 'data?': ResourceIdentifierSchema }) }),
  'type?': type('string').describe(
    'The type of resource. This is always `classification_inclusion`',
  ),
}).describe('Connects a Classification with a classified item like a Series, Season or Episode.\n')

export type ClassificationInclusion = typeof ClassificationInclusionSchema.infer

export const CreditSchema = type({
  'attributes?': type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'position?': type('number.integer').describe(
      'The order of this credit within all credits of the referenced creditable entity',
    ),
    'type?': type
      .enumerated(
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
      )
      .describe('The type of credit the linked person has on the referenced entity'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'id?': 'string.uuid',
  'relationships?': type({
    'creditable?': type({ 'data?': ResourceIdentifierSchema }),
    'person?': type({ 'data?': ResourceIdentifierSchema }),
  }),
  'type?': type('string').describe('The type of resource. This is always `credits`'),
}).describe(
  'A credit links a specific person to a series, season, or episode in a specific role.\n',
)

export type Credit = typeof CreditSchema.infer

export const EpisodeSchema = type({
  'attributes?': type({
    'allow_user_comments?': type('boolean').describe(
      'Only visible to credentials having write privileges for the series.\n',
    ),
    'cascaded_cover_image_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode. This is the preferred image ID to use.\nIf there is no specific cover for the episode, the image ID of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
    ),
    'cover_image_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'description?': type('string').describe(
      'The description of the episode, possibly in HTML format',
    ),
    'description_is_html?': type('boolean').describe(
      'Determines whether `description` is in HTML format or plain.',
    ),
    'description_plain?': type('string').describe(
      'The description with all HTML markup removed. If the description does not contain markup,\nthis is identical to `description`.\n',
    ),
    'file_name?': type('string').describe(
      'The file name, without extension, to present users when downloading the episode',
    ),
    'itunes_type?': type("'full' | 'bonus' | 'trailer'").describe(
      "The type of the episode according to Apple's type categorization",
    ),
    'listen_count?': type('number.integer').describe(
      'The number of total downloads all time for this episode.\nOnly visible if the credential has the right privilege on the series.\n',
    ),
    'premium_status?': type("'active' | 'inactive' | 'force-active' | 'force-inactive'").describe(
      'The current premium status of the episode',
    ),
    'published?': type('boolean').describe(
      'If `true`, the episode will be available for download and included in the feed as soon as its\nrelease time is reached, provided it has a valid media file, and `release_end_at` is in the future (if applicable).\n',
    ),
    'release_end_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time when an episode will no longer be included in the feed, or available for download.\n`Published` will remain `true` unless the episode is manually unpublished.\n',
    ),
    'release_immediately?': type('boolean').describe(
      "If `true`, the episode's release time is set in a way it is considered released right away.\nOnly visible if the credential has write privileges on the series.\n",
    ),
    'released_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time when an episode will be released. It will be available for download and included\nin the feed if this time is reached, `published` is set to `true`, and the episode has a media file.\n',
    ),
    'rss_guid?': type('string').describe(
      'A globally unique identifier describing the episode. This ID is commonly used by podcast applications\nto determine whether an episode has already been downloaded or not.\n',
    ),
    'season_id?': type('string.uuid').describe(
      'Use the relationship `season` instead.<br />\nThe ID of the season an episode belongs to. This can be `null`. A series can have episodes with and\nwithout seasons at the same time.\n',
    ),
    'series_id?': type('string.uuid').describe(
      'Use the relationship `series` instead.<br />\nThe ID of the series an episode belongs to.\n',
    ),
    'sort_title?': type('string').describe(
      'The title of the episode modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
    ),
    'status?': type("'active' | 'inactive'").describe('The status of an episode'),
    'title?': type('string').describe('The title of the episode'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'id?': 'string.uuid',
  'relationships?': type({
    'cascaded_cover_image?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The cover art for this episode. This is the preferred image to use.\nIf there is no specific cover image for the episode, the cover of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
    ),
    'classification_inclusions?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'cover_image?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
    ),
    'credits?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'default_marker_points?': type({ 'data?': type(ResourceIdentifierSchema).array() }).describe(
      'Only visible if the credential has write privileges on the series',
    ),
    'episode_versions?': type({ 'data?': type(ResourceIdentifierSchema).array() }).describe(
      'Only visible if the credential has write privileges on the series',
    ),
    'images?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'season?': type({ 'data?': ResourceIdentifierSchema }),
    'segment_lists?': type({ 'data?': type(ResourceIdentifierSchema).array() }).describe(
      'Only visible if the credential has write privileges on the series',
    ),
    'series?': type({ 'data?': ResourceIdentifierSchema }),
    'taggings?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'tags?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
  }),
  'type?': type('string').describe('The type of resource. This is always `episodes`'),
})

export type Episode = typeof EpisodeSchema.infer

export const ImageSchema = type({
  'attributes?': type({
    'bucket_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe ID of the owning entity\n',
    ),
    'bucket_type?': type("'AdRepAccount' | 'Agency' | 'Network' | 'Series' | 'User'").describe(
      'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe type of the owning entity\n',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'crop_data?': type({
      'height?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The height of the crop area'),
      'left?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The left coordinate of the crop area'),
      'top?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The top coordinate of the crop area'),
      'width?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The width of the crop area'),
    }),
    'status?': type("'invalid' | 'processing' | 'uploaded' | 'valid'").describe(
      'The current value of the image state machine. It starts with `uploaded` and\ntransitions to `processing` once a worker has picked it up. If all variations and\nstyles of an image have been successfully created, the status becomes `valid`. In\ncase of a problem during the processing it changes to `invalid`.\n',
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'id?': 'string.uuid',
  'relationships?': type({
    'media_assets?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
  }),
  'type?': type('string').describe('The type of resource. This is always `images`'),
})

export type Image = typeof ImageSchema.infer

export const LinksSchema = type({
  'first?': type('string').describe(
    'A URL to retrieve the first page of data keeping the provided page size',
  ),
  'last?': type('string').describe(
    'A URL to retrieve the last page of data keeping the provided page size',
  ),
  'next?': type('string').describe(
    'A URL to retrieve the next page of data keeping the provided page size',
  ),
  'prev?': type('string').describe(
    'A URL to retrieve the previous page of keeping using the provided page size',
  ),
  'self?': type('string').describe('A URL to retrieve the collection as the primary data'),
})

export type Links = typeof LinksSchema.infer

export const MediaAssetSchema = type({
  'attributes?': type({
    'attachment_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe ID of the entity this media asset is attached to\n',
    ),
    'attachment_type?': type("'Image' | 'Segment' | 'SegmentList'").describe(
      'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe type of the entity this media asset is attached to\n',
    ),
    'cdn_url?': type('string').describe('The CDN-URL where the media asset is available'),
    'content_type?': type('string').describe('The MIME type of the media asset'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'file_name?': type('string').describe(
      'The filename of the media asset without any path components.\n',
    ),
    'file_size?': type('number.integer').describe('The size in bytes of the media asset'),
    'size_height?': type('number.integer').describe(
      'The height in pixels of the media asset, if the media asset is an image',
    ),
    'size_width?': type('number.integer').describe(
      'The width in pixels of the media asset, if the media asset is an image',
    ),
    'style?': type(
      "'info' | 'itunes' | 'medium' | 'original' | 'regular' | 'square-400' | 'square-640' | 'square-888' | 'square-3000' | 'stripped-original' | 'thumb' | 'waveform_data'",
    ).describe(
      'The style of the media asset. A media asset is part of a collection of related media files,\nfor example an image or an episode (audio). Images usually have differently sized versions,\nand episodes can have different audio formats.\n',
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'id?': 'string.uuid',
  'type?': type('string').describe('The type of resource. This is always `media_assets`'),
})

export type MediaAsset = typeof MediaAssetSchema.infer

export const NetworkSchema = type({
  'attributes?': type({
    'copyright?': type('string').describe('The copyright of the network'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'description?': type('string').describe(
      'The description of the network eventually in HTML format',
    ),
    'description_is_html?': type('boolean').describe(
      'Determines whether `description` is in HTML format or plain.',
    ),
    'description_plain?': type('string').describe(
      'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
    ),
    'facebook_url?': type('string').describe('Where to find this network on Facebook'),
    'instagram_url?': type('string').describe('Where to find this network on Instagram'),
    'linkedin_url?': type('string').describe('Where to find the network on LinkedIn'),
    'name?': type('string').describe('The name of the network'),
    'public_email?': type('string').describe('A public point of contact through email'),
    'public_page_enabled?': type('boolean').describe(
      "If this is `true`, a public web page for this network is available under\n`https://art19.com/networks/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the network as well as descriptive links to all its\nseries' public pages. If this is `false`, no such public page is available.\n",
    ),
    'slug?': type('string').describe(
      'The unique slug for the network also used on its public page for example.\nThis value is unique system-wide amongst all networks _and_ series.\n',
    ),
    'tumblr_url?': type('string').describe('Where to find the network on Tumblr'),
    'twitter_url?': type('string').describe('Where to find the network on Twitter'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'website_url?': type('string').describe('A public website for the network'),
  }),
  'id?': 'string.uuid',
  'relationships?': type({
    'cover_image?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The cover image for the network',
    ),
    'images?': type({ 'data?': type(ResourceIdentifierSchema).array() }).describe(
      'A collection of images linked to the network. This currently only includes\nthe cover image for the network.\n',
    ),
    'parent?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The parent network of the network',
    ),
    'series?': type({ 'data?': type(ResourceIdentifierSchema).array() }).describe(
      'List of series within the network which are accessible to you',
    ),
  }),
  'type?': type('string').describe('The type of resource. This is always `networks`'),
})

export type Network = typeof NetworkSchema.infer

export const PersonSchema = type({
  'attributes?': type({
    'avatar_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `avatar` in a future update.<br/>\nThe image ID of an avatar or head shot of the person. Details can be\nretrieved using the `/images` endpoint.\n',
    ),
    'biography?': type('string').describe('The biography of the person without markup.'),
    'born?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The birthday of the person'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'died?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The day of death of the person'),
    'first_name?': type('string').describe('The first name of the person'),
    'from_country?': type('string').describe('The country the person is from'),
    'from_locality?': type('string').describe('The locality or city the person is from'),
    'from_region?': type('string').describe('The region/state/province the person is from'),
    'last_name?': type('string').describe('The last name of the person'),
    'public_email?': type('string').describe('The public email contact for the person'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'id?': 'string.uuid',
  'relationships?': type({
    'avatar?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The avatar or head shot of the person. Details can be retrieved using the `/images` endpoint.\n',
    ),
  }),
  'type?': type('string').describe('The type of resource. This is always `people`'),
})

export type Person = typeof PersonSchema.infer

export const ResourceLinkSchema = type({
  'self?': type('string').describe('A URL to retrieve the resource as the primary data'),
}).describe('Links related to the retrieved resource')

export type ResourceLink = typeof ResourceLinkSchema.infer

export const SeasonSchema = type({
  'attributes?': type({
    'cascaded_cover_image_id?': type('string.uuid').describe(
      "This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. If there is no specific cover for the season,\nthe image ID of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
    ),
    'cover_image_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. The `/images` endpoint provideds details to the image.\n',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'description?': type('string').describe(
      'The description of the season eventually in HTML format',
    ),
    'description_is_html?': type('boolean').describe(
      'Determines whether `description` is in HTML format or plain.',
    ),
    'description_plain?': type('string').describe(
      'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
    ),
    'first_released_episode_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `first_released_episode` in a future update.<br/>\nThe ID of the first released episode within the season\n',
    ),
    'last_released_episode_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `last_released_episode` in a future update.<br/>\nThe ID of the most recently released episode within the season\n',
    ),
    'season_number?': type('number.integer').describe(
      'The number of the season. This could be `null` as well.',
    ),
    'sort_title?': type('string').describe(
      'The title of the season modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
    ),
    'status?': type("'active' | 'inactive'").describe('The current status of the season'),
    'title?': type('string').describe('The title of the season'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'id?': 'string.uuid',
  'relationships?': type({
    'cascaded_cover_image?': type({ 'data?': ResourceIdentifierSchema }).describe(
      "The cover art for this season. If there is no specific cover for the season,\nthe cover image of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
    ),
    'classification_inclusions?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'cover_image?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The cover image for the season',
    ),
    'credits?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'episodes?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'first_released_episode?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The first released episode within the season',
    ),
    'images?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'last_released_episode?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The most recently released episode within the season',
    ),
    'series?': type({ 'data?': ResourceIdentifierSchema }),
    'taggings?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'tags?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
  }),
  'type?': type('string').describe('The type of resource. This is always `seasons`'),
})

export type Season = typeof SeasonSchema.infer

export const SeriesSchema = type({
  'attributes?': type({
    'amazon_subscription_url?': type('string').describe('The Amazon Music subscription URL'),
    'castbox_subscription_url?': type('string').describe('The CastBox subscription URL'),
    'cover_image_id?': type('string.uuid').describe(
      'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this series. The `/images` endpoint provideds details to the image.\n',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'description?': type('string').describe(
      'The description of the series eventually in HTML format',
    ),
    'description_is_html?': type('boolean').describe(
      'Determines whether `description` is in HTML format or plain.',
    ),
    'description_plain?': type('string').describe(
      'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
    ),
    'facebook_url?': type('string').describe('The URL of the series on Facebook'),
    'google_subscription_url?': type('string').describe('The Google subscription URL'),
    'iheart_subscription_url?': type('string').describe('The iHeartRadio subscription URL'),
    'instagram_url?': type('string').describe('The URL of the series on Instagram'),
    'itunes_subscription_badge_enabled?': type('boolean').describe(
      'If `null` or `true`, the ART19 web player will render an iTunes subscription badge',
    ),
    'itunes_subscription_url?': type('string').describe('The Apple iTunes subscription URL'),
    'linkedin_url?': type('string').describe('The URL of the series on LinkedIn'),
    'pocket_casts_subscription_url?': type('string').describe('The Pocket Casts subscription URL'),
    'podcast_subscription_url?': type('string').describe('The URL of the RSS feed'),
    'public_page_enabled?': type('boolean').describe(
      'If this is `true`, a public web page for this series is available under\n`https://art19.com/shows/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the series as well as descriptive links to all its\nepisodes. If this is `false`, no such public page is available.\n',
    ),
    'public_title?': type('string').describe(
      'If present, this is the preferred title for the series in the RSS Feed',
    ),
    'radio_public_subscription_url?': type('string').describe('The RadioPublic subscription URL'),
    'rss_author?': type('string').describe('The author responsible for the RSS feed'),
    'rss_copyright?': type('string').describe(
      'The copyright disclaimer for the contents of the show, appearing after a © symbol, e.g. `2020 ART19, Inc.`',
    ),
    'rss_email?': type('string').describe('The pubic point of contact for the show'),
    'rss_owner?': type('string').describe('The name of the contact for the show'),
    'slug?': type('string').describe(
      "This slug is unique over all series and networks system wide and is used to access the series' feed\nas well as its eventually enabled public page on ART19.\n",
    ),
    'sort_title?': type('string').describe(
      'The title of the series modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
    ),
    'spotify_subscription_badge_enabled?': type('boolean').describe(
      'If `null` or `true`, the ART19 web player will render a Spotify subscription badge',
    ),
    'spotify_subscription_url?': type('string').describe('The Spotify subscription URL'),
    'status?': type("'active' | 'inactive'").describe('The status of the series'),
    'stitcher_subscription_badge_enabled?': type('boolean').describe(
      'If `null` or `true`, the ART19 web player will render a Stitcher subscription badge',
    ),
    'stitcher_subscription_url?': type('string').describe('The Stitcher subscription URL'),
    'title?': type('string').describe('The title of the series'),
    'tumblr_url?': type('string').describe('The URL of the series on Tumblr'),
    'tune_in_subscription_url?': type('string').describe('The TuneIn subscription URL'),
    'twitter_url?': type('string').describe('The URL of the series on Twitter'),
    'type?': type("'Series'").describe('The type of the series'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'website_url?': type('string').describe('The custom website URL for the series'),
  }),
  'id?': 'string.uuid',
  'relationships?': type({
    'classification_inclusions?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'cover_image?': type({ 'data?': ResourceIdentifierSchema }).describe(
      'The cover image for the series',
    ),
    'credits?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'episodes?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'images?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'network?': type({ 'data?': ResourceIdentifierSchema }),
    'seasons?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'taggings?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
    'tags?': type({ 'data?': type(ResourceIdentifierSchema).array() }),
  }),
  'type?': type('string').describe('The type of resource. This is always `series`'),
})

export type Series = typeof SeriesSchema.infer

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
      schema: type('number.integer'),
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Unauthorized\n\nA valid credential was not supplied, but one is required.\n[See RFC 7235 § 3.1](https://tools.ietf.org/html/rfc7235#section-3.1).\nA `WWW-Authenticate` header is not currently returned.\n',
}

export const getClassificationInclusionsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'classification_id?': 'string.uuid',
      'classification_type?':
        "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
      'classified_id?': 'string.uuid',
      'classified_type?': "'Series' | 'Season' | 'Episode'",
      'q?': 'string',
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'classification_value' | 'created_at' | 'position'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ClassificationInclusionSchema).array(),
      'links?': LinksSchema,
    })['~standard'],
  },
})

export const getClassificationInclusionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': ClassificationInclusionSchema, 'links?': ResourceLinkSchema })[
      '~standard'
    ],
  },
})

export const getClassificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'type?': "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
      'q?': 'string',
      'is_country?': 'string',
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'updated_at' | 'value'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ClassificationSchema).array(), 'links?': LinksSchema })[
      '~standard'
    ],
  },
})

export const getClassificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': ClassificationSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getCreditsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'creditable_id?': 'string.uuid',
      'creditable_type?': "'Series' | 'Season' | 'Episode'",
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'position' | 'updated_at'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CreditSchema).array(), 'links?': LinksSchema })['~standard'],
  },
})

export const getCreditsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': CreditSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'included_in_inventory_calendar?': 'string.uuid',
      'month?': 'string',
      'published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': 'string',
      'released_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'released_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'rss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'season_id?': 'string.uuid',
      'series_id?': 'string.uuid',
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'earliest_released_at' | 'released_at' | 'released_or_created_at' | 'sort_title' | 'title' | 'updated_at'",
        ).array(),
      ),
      'year?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(EpisodeSchema).array(), 'links?': LinksSchema })['~standard'],
  },
})

export const getEpisodesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': EpisodeSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getEpisodesIdNextSiblingHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'rss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': EpisodeSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getEpisodesIdPreviousSiblingHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'rss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': EpisodeSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getImagesHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ImageSchema).array(), 'links?': LinksSchema })['~standard'],
  },
})

export const getImagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': ImageSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getMediaAssetsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(MediaAssetSchema).array(), 'links?': LinksSchema })[
      '~standard'
    ],
  },
})

export const getMediaAssetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': MediaAssetSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getNetworksHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'q?': 'string',
      'ad_rep_account_id?': 'string.uuid',
      'ad_deal_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'active' | 'inactive' | 'pending_active' | 'pending_inactive'").array(),
      ),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'name' | 'updated_at'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(NetworkSchema).array(), 'links?': LinksSchema })['~standard'],
  },
})

export const getNetworksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': NetworkSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'q?': 'string',
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'first_name' | 'last_name' | 'updated_at'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PersonSchema).array(), 'links?': LinksSchema })['~standard'],
  },
})

export const getPeopleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': PersonSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getSeasonsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'series_id?': 'string.uuid',
      'q?': 'string',
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'sort_title' | 'title' | 'updated_at'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(SeasonSchema).array(), 'links?': LinksSchema })['~standard'],
  },
})

export const getSeasonsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': SeasonSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})

export const getSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'ad_rep_account_id?': 'string.uuid',
      'network_id?': 'string.uuid',
      'q?': 'string',
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'episode_released_at' | 'sort_title' | 'title' | 'updated_at'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(SeriesSchema).array(), 'links?': LinksSchema })['~standard'],
  },
})

export const getSeriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'data?': SeriesSchema, 'links?': ResourceLinkSchema })['~standard'],
  },
})
