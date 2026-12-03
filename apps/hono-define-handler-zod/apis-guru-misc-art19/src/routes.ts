import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ClassificationSchema = z
  .object({
    attributes: z
      .object({
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'Human readable representation of the classification' })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'An object with more detailed information about the classification.\nThe possible members are different per type of classification.\n',
          })
          .exactOptional(),
        parent_id: z
          .uuid()
          .meta({
            description:
              'This will be replaced by the relationship `parent` in a future update.<br/>\nFor hierarchical classifications, this is the ID of the parent classification\n',
            deprecated: true,
          })
          .exactOptional(),
        tree_path: z
          .array(z.uuid())
          .meta({
            description:
              'For hierarchical classifications this is the list of IDs reflecting the hierarchy starting\nwith the root level node.\n',
            examples: [
              ['cf6cfcd6-6221-4b63-b068-14d885193a8e', '6172c736-8d9e-4d40-8c43-8bf7070c0c94'],
            ],
          })
          .exactOptional(),
        type: z
          .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
          .meta({
            description:
              'The type of classification. The type of retrievable classifications depends on the privileges\nof the credential being used.\n',
            examples: ['Genre'],
          })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'The value the classification represents. The meaning of this attribute depends on the type of classification.\n',
          })
          .exactOptional(),
        value_path: z
          .string()
          .meta({
            description:
              'For hierarchical classifications this is a concatenated string of all the classification\nvalues from the root to this classification using a `: ` as separator.\n',
            examples: ['Comedy: Standup'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of resource. This is always `classifications`',
        examples: ['classifications'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A classification, in general, is something that can describe other resources, such as countries, genres or\nlanguages. How they're described (included or excluded, and whether they're the primary classification\nof this type) is handled using other resources. Different functions of ART19 rely on classifications differently,\nand could have an effect only on directory information, or may have an effect on ad decisioning.\n",
  })

export type Classification = z.infer<typeof ClassificationSchema>

export const ResourceIdentifierSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the resource',
      examples: ['2d7e9be5-0b5a-43d3-9b75-04ec0c0edae8'],
    })
    .exactOptional(),
  type: z.string().meta({ description: 'The type of the resource' }).exactOptional(),
})

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const ClassificationInclusionSchema = z
  .object({
    attributes: z
      .object({
        classification_id: z
          .uuid()
          .meta({
            description:
              'This will be replaced by the relationship `classification` in a future update.<br/>\nThe ID of the classification linked to the entity\n',
            examples: ['497aad13-1c96-41d8-80e2-9a5aa7bc96fa'],
            deprecated: true,
          })
          .exactOptional(),
        classification_type: z
          .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
          .meta({
            description:
              'This will be replaced by the relationship `classification` in a future update.<br/>',
            deprecated: true,
          })
          .exactOptional(),
        classified_id: z
          .uuid()
          .meta({
            description:
              'This will be replaced by the relationship `classified` in a future update.<br/>\nThe ID of the entity linked to the classification\n',
            examples: ['8e9dc5d8-8a16-424e-ba96-6a7261a9a23b'],
            deprecated: true,
          })
          .exactOptional(),
        classified_type: z
          .enum(['Series', 'Season', 'Episode'])
          .meta({
            description:
              'This will be replaced by the relationship `classified` in a future update.<br/>',
            deprecated: true,
          })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        position: z
          .int()
          .meta({
            description:
              'The position or order of the linked classification within the classified resource',
          })
          .exactOptional(),
        primary: z
          .boolean()
          .meta({
            description:
              'When `true` it describes the best classification of a specific type for a given\nclassified item\n',
          })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
      .exactOptional(),
    relationships: z
      .object({
        classification: z
          .object({ data: ResourceIdentifierSchema.exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of resource. This is always `classification_inclusion`',
        examples: ['classification_inclusion'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Connects a Classification with a classified item like a Series, Season or Episode.\n',
  })

export type ClassificationInclusion = z.infer<typeof ClassificationInclusionSchema>

export const CreditSchema = z
  .object({
    attributes: z
      .object({
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        position: z
          .int()
          .meta({
            description:
              'The order of this credit within all credits of the referenced creditable entity',
          })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({
            description: 'The type of credit the linked person has on the referenced entity',
          })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
      .exactOptional(),
    relationships: z
      .object({
        creditable: z.object({ data: ResourceIdentifierSchema.exactOptional() }).exactOptional(),
        person: z.object({ data: ResourceIdentifierSchema.exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of resource. This is always `credits`',
        examples: ['credits'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A credit links a specific person to a series, season, or episode in a specific role.\n',
  })

export type Credit = z.infer<typeof CreditSchema>

export const EpisodeSchema = z.object({
  attributes: z
    .object({
      allow_user_comments: z
        .boolean()
        .meta({
          description: 'Only visible to credentials having write privileges for the series.\n',
        })
        .exactOptional(),
      cascaded_cover_image_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode. This is the preferred image ID to use.\nIf there is no specific cover for the episode, the image ID of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
          examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          deprecated: true,
        })
        .exactOptional(),
      cover_image_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
          examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          deprecated: true,
        })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the episode, possibly in HTML format',
          examples: ['<p><strong>Some</strong> funny example.</p>'],
        })
        .exactOptional(),
      description_is_html: z
        .boolean()
        .meta({ description: 'Determines whether `description` is in HTML format or plain.' })
        .exactOptional(),
      description_plain: z
        .string()
        .meta({
          description:
            'The description with all HTML markup removed. If the description does not contain markup,\nthis is identical to `description`.\n',
          examples: ['Some funny example.'],
        })
        .exactOptional(),
      file_name: z
        .string()
        .meta({
          description:
            'The file name, without extension, to present users when downloading the episode',
        })
        .exactOptional(),
      itunes_type: z
        .enum(['full', 'bonus', 'trailer'])
        .meta({ description: "The type of the episode according to Apple's type categorization" })
        .exactOptional(),
      listen_count: z
        .int()
        .meta({
          description:
            'The number of total downloads all time for this episode.\nOnly visible if the credential has the right privilege on the series.\n',
        })
        .exactOptional(),
      premium_status: z
        .enum(['active', 'inactive', 'force-active', 'force-inactive'])
        .meta({ description: 'The current premium status of the episode' })
        .exactOptional(),
      published: z
        .boolean()
        .meta({
          description:
            'If `true`, the episode will be available for download and included in the feed as soon as its\nrelease time is reached, provided it has a valid media file, and `release_end_at` is in the future (if applicable).\n',
        })
        .exactOptional(),
      release_end_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time when an episode will no longer be included in the feed, or available for download.\n`Published` will remain `true` unless the episode is manually unpublished.\n',
        })
        .exactOptional(),
      release_immediately: z
        .boolean()
        .meta({
          description:
            "If `true`, the episode's release time is set in a way it is considered released right away.\nOnly visible if the credential has write privileges on the series.\n",
          deprecated: true,
        })
        .exactOptional(),
      released_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time when an episode will be released. It will be available for download and included\nin the feed if this time is reached, `published` is set to `true`, and the episode has a media file.\n',
        })
        .exactOptional(),
      rss_guid: z
        .string()
        .meta({
          description:
            'A globally unique identifier describing the episode. This ID is commonly used by podcast applications\nto determine whether an episode has already been downloaded or not.\n',
        })
        .exactOptional(),
      season_id: z
        .uuid()
        .meta({
          description:
            'Use the relationship `season` instead.<br />\nThe ID of the season an episode belongs to. This can be `null`. A series can have episodes with and\nwithout seasons at the same time.\n',
          examples: ['eba5523d-e73a-43ec-bfd9-140ce9db76ac'],
          deprecated: true,
        })
        .exactOptional(),
      series_id: z
        .uuid()
        .meta({
          description:
            'Use the relationship `series` instead.<br />\nThe ID of the series an episode belongs to.\n',
          examples: ['9897f8cb-ffa7-4674-9529-c6037826c738'],
          deprecated: true,
        })
        .exactOptional(),
      sort_title: z
        .string()
        .meta({
          description:
            'The title of the episode modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          examples: ['big hit'],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({ description: 'The status of an episode' })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'The title of the episode', examples: ['The Big Hit'] })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
    .exactOptional(),
  relationships: z
    .object({
      cascaded_cover_image: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({
          description:
            'The cover art for this episode. This is the preferred image to use.\nIf there is no specific cover image for the episode, the cover of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
        })
        .exactOptional(),
      classification_inclusions: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      cover_image: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({
          description:
            'The cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
        })
        .exactOptional(),
      credits: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      default_marker_points: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ description: 'Only visible if the credential has write privileges on the series' })
        .exactOptional(),
      episode_versions: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ description: 'Only visible if the credential has write privileges on the series' })
        .exactOptional(),
      images: z.object({ data: z.array(ResourceIdentifierSchema).exactOptional() }).exactOptional(),
      season: z.object({ data: ResourceIdentifierSchema.exactOptional() }).exactOptional(),
      segment_lists: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ description: 'Only visible if the credential has write privileges on the series' })
        .exactOptional(),
      series: z.object({ data: ResourceIdentifierSchema.exactOptional() }).exactOptional(),
      taggings: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ deprecated: true })
        .exactOptional(),
      tags: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ deprecated: true })
        .exactOptional(),
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description: 'The type of resource. This is always `episodes`',
      examples: ['episodes'],
    })
    .exactOptional(),
})

export type Episode = z.infer<typeof EpisodeSchema>

export const ImageSchema = z.object({
  attributes: z
    .object({
      bucket_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe ID of the owning entity\n',
          examples: ['687282a1-faf7-4d37-8f4a-cbddedf6db8f'],
          deprecated: true,
        })
        .exactOptional(),
      bucket_type: z
        .enum(['AdRepAccount', 'Agency', 'Network', 'Series', 'User'])
        .meta({
          description:
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe type of the owning entity\n',
          deprecated: true,
        })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      crop_data: z
        .object({
          height: z
            .float32()
            .meta({ description: 'The height of the crop area', examples: [3000] })
            .exactOptional(),
          left: z
            .float32()
            .meta({ description: 'The left coordinate of the crop area', examples: [100] })
            .exactOptional(),
          top: z
            .float32()
            .meta({ description: 'The top coordinate of the crop area', examples: [150] })
            .exactOptional(),
          width: z
            .float32()
            .meta({ description: 'The width of the crop area', examples: [3000] })
            .exactOptional(),
        })
        .exactOptional(),
      status: z
        .enum(['invalid', 'processing', 'uploaded', 'valid'])
        .meta({
          description:
            'The current value of the image state machine. It starts with `uploaded` and\ntransitions to `processing` once a worker has picked it up. If all variations and\nstyles of an image have been successfully created, the status becomes `valid`. In\ncase of a problem during the processing it changes to `invalid`.\n',
        })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
    .exactOptional(),
  relationships: z
    .object({
      media_assets: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of resource. This is always `images`', examples: ['images'] })
    .exactOptional(),
})

export type Image = z.infer<typeof ImageSchema>

export const LinksSchema = z.object({
  first: z
    .string()
    .meta({
      description: 'A URL to retrieve the first page of data keeping the provided page size',
    })
    .exactOptional(),
  last: z
    .string()
    .meta({ description: 'A URL to retrieve the last page of data keeping the provided page size' })
    .exactOptional(),
  next: z
    .string()
    .meta({ description: 'A URL to retrieve the next page of data keeping the provided page size' })
    .exactOptional(),
  prev: z
    .string()
    .meta({
      description: 'A URL to retrieve the previous page of keeping using the provided page size',
    })
    .exactOptional(),
  self: z
    .string()
    .meta({ description: 'A URL to retrieve the collection as the primary data' })
    .exactOptional(),
})

export type Links = z.infer<typeof LinksSchema>

export const MediaAssetSchema = z.object({
  attributes: z
    .object({
      attachment_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe ID of the entity this media asset is attached to\n',
          examples: ['09a93847-d5bf-47b4-90d6-854e95011951'],
          deprecated: true,
        })
        .exactOptional(),
      attachment_type: z
        .enum(['Image', 'Segment', 'SegmentList'])
        .meta({
          description:
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe type of the entity this media asset is attached to\n',
          deprecated: true,
        })
        .exactOptional(),
      cdn_url: z
        .string()
        .meta({ description: 'The CDN-URL where the media asset is available' })
        .exactOptional(),
      content_type: z
        .string()
        .meta({ description: 'The MIME type of the media asset', examples: ['image/jpeg'] })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      file_name: z
        .string()
        .meta({ description: 'The filename of the media asset without any path components.\n' })
        .exactOptional(),
      file_size: z
        .int()
        .meta({ description: 'The size in bytes of the media asset', examples: [2544307] })
        .exactOptional(),
      size_height: z
        .int()
        .meta({
          description: 'The height in pixels of the media asset, if the media asset is an image',
          examples: [1839],
        })
        .exactOptional(),
      size_width: z
        .int()
        .meta({
          description: 'The width in pixels of the media asset, if the media asset is an image',
          examples: [1839],
        })
        .exactOptional(),
      style: z
        .enum([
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
        ])
        .meta({
          description:
            'The style of the media asset. A media asset is part of a collection of related media files,\nfor example an image or an episode (audio). Images usually have differently sized versions,\nand episodes can have different audio formats.\n',
          examples: ['regular'],
        })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description: 'The type of resource. This is always `media_assets`',
      examples: ['media_assets'],
    })
    .exactOptional(),
})

export type MediaAsset = z.infer<typeof MediaAssetSchema>

export const NetworkSchema = z.object({
  attributes: z
    .object({
      copyright: z.string().meta({ description: 'The copyright of the network' }).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the network eventually in HTML format',
          examples: ['<p><strong>Some</strong> funny example.</p>'],
        })
        .exactOptional(),
      description_is_html: z
        .boolean()
        .meta({ description: 'Determines whether `description` is in HTML format or plain.' })
        .exactOptional(),
      description_plain: z
        .string()
        .meta({
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          examples: ['Some funny example.'],
        })
        .exactOptional(),
      facebook_url: z
        .string()
        .meta({ description: 'Where to find this network on Facebook' })
        .exactOptional(),
      instagram_url: z
        .string()
        .meta({ description: 'Where to find this network on Instagram' })
        .exactOptional(),
      linkedin_url: z
        .string()
        .meta({ description: 'Where to find the network on LinkedIn' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the network' }).exactOptional(),
      public_email: z
        .string()
        .meta({ description: 'A public point of contact through email' })
        .exactOptional(),
      public_page_enabled: z
        .boolean()
        .meta({
          description:
            "If this is `true`, a public web page for this network is available under\n`https://art19.com/networks/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the network as well as descriptive links to all its\nseries' public pages. If this is `false`, no such public page is available.\n",
        })
        .exactOptional(),
      slug: z
        .string()
        .meta({
          description:
            'The unique slug for the network also used on its public page for example.\nThis value is unique system-wide amongst all networks _and_ series.\n',
        })
        .exactOptional(),
      tumblr_url: z
        .string()
        .meta({ description: 'Where to find the network on Tumblr' })
        .exactOptional(),
      twitter_url: z
        .string()
        .meta({ description: 'Where to find the network on Twitter' })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
      website_url: z
        .string()
        .meta({ description: 'A public website for the network' })
        .exactOptional(),
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
    .exactOptional(),
  relationships: z
    .object({
      cover_image: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({ description: 'The cover image for the network' })
        .exactOptional(),
      images: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({
          description:
            'A collection of images linked to the network. This currently only includes\nthe cover image for the network.\n',
        })
        .exactOptional(),
      parent: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({ description: 'The parent network of the network' })
        .exactOptional(),
      series: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ description: 'List of series within the network which are accessible to you' })
        .exactOptional(),
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description: 'The type of resource. This is always `networks`',
      examples: ['networks'],
    })
    .exactOptional(),
})

export type Network = z.infer<typeof NetworkSchema>

export const PersonSchema = z.object({
  attributes: z
    .object({
      avatar_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `avatar` in a future update.<br/>\nThe image ID of an avatar or head shot of the person. Details can be\nretrieved using the `/images` endpoint.\n',
          examples: ['686ae786-6bbe-42f4-9a51-9e1cf207fc8b'],
          deprecated: true,
        })
        .exactOptional(),
      biography: z
        .string()
        .meta({ description: 'The biography of the person without markup.' })
        .exactOptional(),
      born: z.iso.date().meta({ description: 'The birthday of the person' }).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      died: z.iso.date().meta({ description: 'The day of death of the person' }).exactOptional(),
      first_name: z.string().meta({ description: 'The first name of the person' }).exactOptional(),
      from_country: z
        .string()
        .meta({ description: 'The country the person is from' })
        .exactOptional(),
      from_locality: z
        .string()
        .meta({ description: 'The locality or city the person is from' })
        .exactOptional(),
      from_region: z
        .string()
        .meta({ description: 'The region/state/province the person is from' })
        .exactOptional(),
      last_name: z.string().meta({ description: 'The last name of the person' }).exactOptional(),
      public_email: z
        .string()
        .meta({ description: 'The public email contact for the person' })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
    .exactOptional(),
  relationships: z
    .object({
      avatar: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({
          description:
            'The avatar or head shot of the person. Details can be retrieved using the `/images` endpoint.\n',
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of resource. This is always `people`', examples: ['people'] })
    .exactOptional(),
})

export type Person = z.infer<typeof PersonSchema>

export const ResourceLinkSchema = z
  .object({
    self: z
      .string()
      .meta({ description: 'A URL to retrieve the resource as the primary data' })
      .exactOptional(),
  })
  .meta({ description: 'Links related to the retrieved resource' })

export type ResourceLink = z.infer<typeof ResourceLinkSchema>

export const SeasonSchema = z.object({
  attributes: z
    .object({
      cascaded_cover_image_id: z
        .uuid()
        .meta({
          description:
            "This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. If there is no specific cover for the season,\nthe image ID of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
          examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          deprecated: true,
        })
        .exactOptional(),
      cover_image_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. The `/images` endpoint provideds details to the image.\n',
          examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          deprecated: true,
        })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the season eventually in HTML format',
          examples: ['<p><strong>Some</strong> funny example.</p>'],
        })
        .exactOptional(),
      description_is_html: z
        .boolean()
        .meta({ description: 'Determines whether `description` is in HTML format or plain.' })
        .exactOptional(),
      description_plain: z
        .string()
        .meta({
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          examples: ['Some funny example.'],
        })
        .exactOptional(),
      first_released_episode_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `first_released_episode` in a future update.<br/>\nThe ID of the first released episode within the season\n',
          examples: ['73a97f1a-5c3c-4226-8ab3-1d7f9e486e4d'],
          deprecated: true,
        })
        .exactOptional(),
      last_released_episode_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `last_released_episode` in a future update.<br/>\nThe ID of the most recently released episode within the season\n',
          examples: ['a50b7a22-2128-46d7-b3df-2b308df21bf0'],
          deprecated: true,
        })
        .exactOptional(),
      season_number: z
        .int()
        .meta({
          description: 'The number of the season. This could be `null` as well.',
          examples: [1],
        })
        .exactOptional(),
      sort_title: z
        .string()
        .meta({
          description:
            'The title of the season modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          examples: ['awesome season'],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({ description: 'The current status of the season' })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'The title of the season', examples: ['The Aweseom Season'] })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
    .exactOptional(),
  relationships: z
    .object({
      cascaded_cover_image: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({
          description:
            "The cover art for this season. If there is no specific cover for the season,\nthe cover image of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
        })
        .exactOptional(),
      classification_inclusions: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      cover_image: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({ description: 'The cover image for the season' })
        .exactOptional(),
      credits: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      episodes: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      first_released_episode: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({ description: 'The first released episode within the season' })
        .exactOptional(),
      images: z.object({ data: z.array(ResourceIdentifierSchema).exactOptional() }).exactOptional(),
      last_released_episode: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({ description: 'The most recently released episode within the season' })
        .exactOptional(),
      series: z.object({ data: ResourceIdentifierSchema.exactOptional() }).exactOptional(),
      taggings: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ deprecated: true })
        .exactOptional(),
      tags: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ deprecated: true })
        .exactOptional(),
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of resource. This is always `seasons`', examples: ['seasons'] })
    .exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const SeriesSchema = z.object({
  attributes: z
    .object({
      amazon_subscription_url: z
        .string()
        .meta({ description: 'The Amazon Music subscription URL' })
        .exactOptional(),
      castbox_subscription_url: z
        .string()
        .meta({ description: 'The CastBox subscription URL' })
        .exactOptional(),
      cover_image_id: z
        .uuid()
        .meta({
          description:
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this series. The `/images` endpoint provideds details to the image.\n',
          examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'],
          deprecated: true,
        })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the series eventually in HTML format',
          examples: ['<p><strong>Some</strong> funny example.</p>'],
        })
        .exactOptional(),
      description_is_html: z
        .boolean()
        .meta({ description: 'Determines whether `description` is in HTML format or plain.' })
        .exactOptional(),
      description_plain: z
        .string()
        .meta({
          description:
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          examples: ['Some funny example.'],
        })
        .exactOptional(),
      facebook_url: z
        .string()
        .meta({ description: 'The URL of the series on Facebook' })
        .exactOptional(),
      google_subscription_url: z
        .string()
        .meta({ description: 'The Google subscription URL' })
        .exactOptional(),
      iheart_subscription_url: z
        .string()
        .meta({ description: 'The iHeartRadio subscription URL' })
        .exactOptional(),
      instagram_url: z
        .string()
        .meta({ description: 'The URL of the series on Instagram' })
        .exactOptional(),
      itunes_subscription_badge_enabled: z
        .boolean()
        .meta({
          description:
            'If `null` or `true`, the ART19 web player will render an iTunes subscription badge',
        })
        .exactOptional(),
      itunes_subscription_url: z
        .string()
        .meta({ description: 'The Apple iTunes subscription URL' })
        .exactOptional(),
      linkedin_url: z
        .string()
        .meta({ description: 'The URL of the series on LinkedIn' })
        .exactOptional(),
      pocket_casts_subscription_url: z
        .string()
        .meta({ description: 'The Pocket Casts subscription URL' })
        .exactOptional(),
      podcast_subscription_url: z
        .string()
        .meta({
          description: 'The URL of the RSS feed',
          examples: ['https://rss.art19.com/greatest-show-ever'],
        })
        .exactOptional(),
      public_page_enabled: z
        .boolean()
        .meta({
          description:
            'If this is `true`, a public web page for this series is available under\n`https://art19.com/shows/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the series as well as descriptive links to all its\nepisodes. If this is `false`, no such public page is available.\n',
        })
        .exactOptional(),
      public_title: z
        .string()
        .meta({
          description: 'If present, this is the preferred title for the series in the RSS Feed',
        })
        .exactOptional(),
      radio_public_subscription_url: z
        .string()
        .meta({ description: 'The RadioPublic subscription URL' })
        .exactOptional(),
      rss_author: z
        .string()
        .meta({ description: 'The author responsible for the RSS feed' })
        .exactOptional(),
      rss_copyright: z
        .string()
        .meta({
          description:
            'The copyright disclaimer for the contents of the show, appearing after a © symbol, e.g. `2020 ART19, Inc.`',
        })
        .exactOptional(),
      rss_email: z
        .string()
        .meta({ description: 'The pubic point of contact for the show' })
        .exactOptional(),
      rss_owner: z
        .string()
        .meta({ description: 'The name of the contact for the show' })
        .exactOptional(),
      slug: z
        .string()
        .meta({
          description:
            "This slug is unique over all series and networks system wide and is used to access the series' feed\nas well as its eventually enabled public page on ART19.\n",
          examples: ['greatest-show-ever'],
        })
        .exactOptional(),
      sort_title: z
        .string()
        .meta({
          description:
            'The title of the series modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          examples: ['greatest show ever'],
        })
        .exactOptional(),
      spotify_subscription_badge_enabled: z
        .boolean()
        .meta({
          description:
            'If `null` or `true`, the ART19 web player will render a Spotify subscription badge',
        })
        .exactOptional(),
      spotify_subscription_url: z
        .string()
        .meta({ description: 'The Spotify subscription URL' })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({ description: 'The status of the series' })
        .exactOptional(),
      stitcher_subscription_badge_enabled: z
        .boolean()
        .meta({
          description:
            'If `null` or `true`, the ART19 web player will render a Stitcher subscription badge',
        })
        .exactOptional(),
      stitcher_subscription_url: z
        .string()
        .meta({ description: 'The Stitcher subscription URL' })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'The title of the series', examples: ['The greatest show ever'] })
        .exactOptional(),
      tumblr_url: z
        .string()
        .meta({ description: 'The URL of the series on Tumblr' })
        .exactOptional(),
      tune_in_subscription_url: z
        .string()
        .meta({ description: 'The TuneIn subscription URL' })
        .exactOptional(),
      twitter_url: z
        .string()
        .meta({ description: 'The URL of the series on Twitter' })
        .exactOptional(),
      type: z.literal('Series').meta({ description: 'The type of the series' }).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
      website_url: z
        .string()
        .meta({ description: 'The custom website URL for the series' })
        .exactOptional(),
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] })
    .exactOptional(),
  relationships: z
    .object({
      classification_inclusions: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      cover_image: z
        .object({ data: ResourceIdentifierSchema.exactOptional() })
        .meta({ description: 'The cover image for the series' })
        .exactOptional(),
      credits: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      episodes: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      images: z.object({ data: z.array(ResourceIdentifierSchema).exactOptional() }).exactOptional(),
      network: z.object({ data: ResourceIdentifierSchema.exactOptional() }).exactOptional(),
      seasons: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .exactOptional(),
      taggings: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ deprecated: true })
        .exactOptional(),
      tags: z
        .object({ data: z.array(ResourceIdentifierSchema).exactOptional() })
        .meta({ deprecated: true })
        .exactOptional(),
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of resource. This is always `series`', examples: ['series'] })
    .exactOptional(),
})

export type Series = z.infer<typeof SeriesSchema>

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
      schema: z.int(),
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Unauthorized\n\nA valid credential was not supplied, but one is required.\n[See RFC 7235 § 3.1](https://tools.ietf.org/html/rfc7235#section-3.1).\nA `WWW-Authenticate` header is not currently returned.\n',
}

export const getClassificationInclusionsHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    classification_id: z.uuid().exactOptional(),
    classification_type: z
      .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
      .exactOptional(),
    classified_id: z.uuid().exactOptional(),
    classified_type: z.enum(['Series', 'Season', 'Episode']).exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['classification_value', 'created_at', 'position'])),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(ClassificationInclusionSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getClassificationInclusionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: ClassificationInclusionSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getClassificationsHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    type: z
      .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
      .exactOptional(),
    q: z.string().exactOptional(),
    is_country: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['created_at', 'updated_at', 'value'])),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(ClassificationSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getClassificationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: ClassificationSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getCreditsHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    creditable_id: z.uuid().exactOptional(),
    creditable_type: z.enum(['Series', 'Season', 'Episode']).exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['created_at', 'position', 'updated_at'])),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(CreditSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getCreditsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: CreditSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getEpisodesHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    ),
    'page[size]': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    ),
    included_in_inventory_calendar: z.uuid().exactOptional(),
    month: z.string().exactOptional(),
    published: z.stringbool().exactOptional(),
    q: z.string().exactOptional(),
    released_after: z.iso.datetime({ offset: true }).exactOptional(),
    released_before: z.iso.datetime({ offset: true }).exactOptional(),
    rss: z.stringbool().exactOptional(),
    season_id: z.uuid().exactOptional(),
    series_id: z.uuid().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'created_at',
            'earliest_released_at',
            'released_at',
            'released_or_created_at',
            'sort_title',
            'title',
            'updated_at',
          ]),
        ),
      )
      .exactOptional(),
    year: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.array(EpisodeSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getEpisodesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: EpisodeSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getEpisodesIdNextSiblingHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ rss: z.stringbool().exactOptional() }),
  response: z.object({
    data: EpisodeSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getEpisodesIdPreviousSiblingHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ rss: z.stringbool().exactOptional() }),
  response: z.object({
    data: EpisodeSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getImagesHandler = defineHandler({
  query: z.object({
    'ids[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: z.object({
    data: z.array(ImageSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getImagesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: ImageSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getMediaAssetsHandler = defineHandler({
  query: z.object({
    'ids[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: z.object({
    data: z.array(MediaAssetSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getMediaAssetsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: MediaAssetSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getNetworksHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    ad_rep_account_id: z.uuid().exactOptional(),
    ad_deal_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['active', 'inactive', 'pending_active', 'pending_inactive'])),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['created_at', 'name', 'updated_at'])),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(NetworkSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getNetworksIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: NetworkSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getPeopleHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['created_at', 'first_name', 'last_name', 'updated_at'])),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(PersonSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getPeopleIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: PersonSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getSeasonsHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    series_id: z.uuid().exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['created_at', 'sort_title', 'title', 'updated_at'])),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(SeasonSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getSeasonsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: SeasonSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})

export const getSeriesHandler = defineHandler({
  query: z.object({
    'ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'page[number]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    ad_rep_account_id: z.uuid().exactOptional(),
    network_id: z.uuid().exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['created_at', 'episode_released_at', 'sort_title', 'title', 'updated_at'])),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(SeriesSchema).exactOptional(),
    links: LinksSchema.exactOptional(),
  }),
})

export const getSeriesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    data: SeriesSchema.exactOptional(),
    links: ResourceLinkSchema.exactOptional(),
  }),
})
