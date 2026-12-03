import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MasterBrandSchema = z.strictObject({
  attribution: z.string(),
  id: z.string(),
  ident_id: z.string().exactOptional(),
  titles: z.strictObject({ large: z.string(), medium: z.string(), small: z.string() }),
})

export type MasterBrand = z.infer<typeof MasterBrandSchema>

export const InteractionSchema = z.strictObject({
  interaction_points: z.strictObject({ show_from: z.number(), skip_to: z.number() }),
  subtype: z.union([
    z.string(),
    z.enum(['intro', 'recap', 'this-episode-preview', 'next-episode-teaser']),
  ]),
  title: z.strictObject({
    long: z.union([z.string(), z.enum(['Skip intro', 'Skip recap', 'Skip preview'])]),
    short: z.union([z.string(), z.literal('Skip')]),
  }),
  type: z.union([z.string(), z.literal('skip')]),
})

export type Interaction = z.infer<typeof InteractionSchema>

export const EpisodeSchema = z.strictObject({
  audio_described: z.boolean(),
  categories: z.array(z.string()),
  childrens: z.boolean().exactOptional(),
  editorial_subtitle: z.string().exactOptional(),
  editorial_title: z.string().exactOptional(),
  event_group_id: z.string().exactOptional(),
  guidance: z.boolean(),
  has_credits: z.boolean().exactOptional(),
  id: z.string(),
  images: z.strictObject({
    character_image: z.string().exactOptional(),
    inherited_from: z.string().exactOptional(),
    live: z.string().exactOptional(),
    portrait: z.string().exactOptional(),
    promotional: z.string().exactOptional(),
    promotional_with_logo: z.string().exactOptional(),
    standard: z.string(),
    type: z.literal('image'),
  }),
  labels: z
    .strictObject({
      category: z.string().exactOptional(),
      editorial: z.string().exactOptional(),
      editorial_category: z.string().exactOptional(),
      time: z.string().exactOptional(),
    })
    .exactOptional(),
  lexical_sort_letter: z.string(),
  live: z.boolean().exactOptional(),
  live_subtitle: z.string().exactOptional(),
  live_title: z.string().exactOptional(),
  master_brand: MasterBrandSchema,
  next_broadcast: z
    .strictObject({ channel_title: z.string(), scheduled_start: z.string() })
    .exactOptional(),
  numeric_tleo_position: z.number().exactOptional(),
  original_title: z.string().exactOptional(),
  parent_id: z.string().exactOptional(),
  parent_position: z.number().exactOptional(),
  preview_id: z.string().exactOptional(),
  programme_type: z
    .enum(['narrative', 'sequential', 'self-contained', 'strand', 'unclassified', 'one-off'])
    .exactOptional(),
  promoted: z.boolean().exactOptional(),
  related_links: z
    .array(
      z.strictObject({
        id: z.string(),
        kind: z.string(),
        title: z.string(),
        type: z.literal('link'),
        url: z.string(),
      }),
    )
    .exactOptional(),
  release_date: z.string().exactOptional(),
  release_date_time: z.string().exactOptional(),
  requires_ab: z
    .array(z.enum(['u13', 'u16', 'u18', 'o18']))
    .min(1)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  requires_sign_in: z.boolean(),
  requires_tv_licence: z.boolean().exactOptional(),
  signed: z.boolean(),
  slice_id: z.string().exactOptional(),
  slice_subtitle: z.string().exactOptional(),
  status: z.enum(['available', 'unavailable']),
  subtitle: z.string().exactOptional(),
  synopses: z.strictObject({
    editorial: z.string().exactOptional(),
    large: z.string().exactOptional(),
    live: z.string().exactOptional(),
    medium: z.string().exactOptional(),
    preview: z.string().exactOptional(),
    programme_small: z.string().exactOptional(),
    small: z.string().exactOptional(),
  }),
  tests: z
    .array(
      z.object({
        id: z.string(),
        status: z.literal('active'),
        variants: z.array(
          z.object({
            data: z.object({
              images: z.object({
                standard: z.string(),
                type: z.enum(['episode', 'episode_large']),
              }),
            }),
            id: z.string(),
          }),
        ),
      }),
    )
    .exactOptional(),
  title: z.string(),
  tleo_id: z.string(),
  tleo_type: z.enum(['episode', 'brand', 'series']),
  type: z.enum(['episode', 'episode_large']),
  versions: z.array(
    z.union([
      z.strictObject({
        availability: z.strictObject({
          accurate_start: z.string().exactOptional(),
          end: z.string().exactOptional(),
          remaining: z.strictObject({ text: z.string() }).exactOptional(),
          start: z.string(),
        }),
        credits_start: z.number().exactOptional(),
        download: z.boolean(),
        duration: z.strictObject({ text: z.string(), value: z.string() }),
        events: z
          .array(
            z.xor([
              z.strictObject({ name: z.string(), offset: z.int(), system: z.string() }),
              z.strictObject({ name: z.string(), system: z.string(), time: z.string() }),
            ]),
          )
          .exactOptional(),
        first_broadcast: z.string().exactOptional(),
        first_broadcast_date_time: z.string().exactOptional(),
        guidance: z
          .strictObject({
            id: z.string(),
            text: z
              .strictObject({
                large: z.string().exactOptional(),
                medium: z.string().exactOptional(),
                small: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        hd: z.boolean(),
        id: z.string(),
        interactions: z.array(InteractionSchema).exactOptional(),
        kind: z.enum([
          'legal',
          'editorial',
          'technical-replacement',
          'original',
          'iplayer-version',
          'lengthened',
          'shortened',
          'pre-watershed',
          'post-watershed',
          'warnings-higher',
          'warnings-lower',
          'warnings-none',
          'duplication',
          'open-subtitled',
          'other',
          'audio-described',
          'signed',
          'webcast',
          'simulcast',
        ]),
        rrc: z
          .strictObject({
            description: z.strictObject({ large: z.string(), small: z.string() }),
            url: z.string().exactOptional(),
          })
          .exactOptional(),
        service_id: z.string().exactOptional(),
        type: z.enum(['version', 'version_large']),
        uhd: z.boolean(),
      }),
      z.strictObject({
        download: z.boolean(),
        duration: z.strictObject({ text: z.string(), value: z.string() }),
        guidance: z
          .strictObject({
            id: z.string(),
            text: z
              .strictObject({
                large: z.string().exactOptional(),
                medium: z.string().exactOptional(),
                small: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        hd: z.boolean(),
        id: z.string(),
        kind: z.string(),
        store_id: z.string(),
        store_profile: z.string(),
        store_session: z
          .strictObject({
            ceiling: z.number().exactOptional(),
            stats: z.object({
              assetName: z.string().exactOptional(),
              contentType: z.string().exactOptional(),
              contentVariant: z.string().exactOptional(),
              episodeName: z.string().exactOptional(),
              parentPID: z.string().exactOptional(),
              parentPIDType: z.string().exactOptional(),
              productVariant: z.string().exactOptional(),
              viewerId: z.string().exactOptional(),
            }),
            token: z.string(),
          })
          .exactOptional(),
        type: z.literal('store_version'),
      }),
    ]),
  ),
})

export type Episode = z.infer<typeof EpisodeSchema>

export const ProgrammeSchema = z.strictObject({
  categories: z.array(z.string()),
  count: z.number(),
  id: z.string(),
  images: z.strictObject({
    inherited_from: z.string().exactOptional(),
    standard: z.string(),
    type: z.literal('image'),
  }),
  initial_children: z.array(EpisodeSchema),
  labels: z.strictObject({ category: z.string().exactOptional() }).exactOptional(),
  lexical_sort_letter: z.string(),
  master_brand: MasterBrandSchema,
  programme_type: z
    .enum(['narrative', 'sequential', 'self-contained', 'strand', 'unclassified', 'one-off'])
    .exactOptional(),
  status: z.enum(['available', 'unavailable']),
  synopses: z.strictObject({
    large: z.string().exactOptional(),
    medium: z.string().exactOptional(),
    small: z.string().exactOptional(),
  }),
  title: z.string(),
  tleo_type: z.enum(['brand', 'series', 'episode']).exactOptional(),
  type: z.enum(['programme', 'programme_large']),
})

export type Programme = z.infer<typeof ProgrammeSchema>

export const AddedSchema = z.strictObject({
  programme: ProgrammeSchema,
  type: z.literal('added'),
  urn: z.string(),
})

export type Added = z.infer<typeof AddedSchema>

export const BroadcastSchema = z.strictObject({
  available_on_hd_service: z.string().nullable().exactOptional(),
  blanked: z.boolean(),
  channel_title: z.string().exactOptional(),
  duration: z.strictObject({ text: z.string(), value: z.string() }).exactOptional(),
  episode: EpisodeSchema,
  episode_id: z.string(),
  events: z
    .array(z.strictObject({ name: z.string(), system: z.string(), time: z.string() }))
    .exactOptional(),
  id: z.string(),
  repeat: z.boolean(),
  scheduled_end: z.string(),
  scheduled_start: z.string(),
  service_id: z.string(),
  transmission_end: z.string().exactOptional(),
  transmission_start: z.string().exactOptional(),
  type: z.literal('broadcast'),
  version_id: z.string(),
})

export type Broadcast = z.infer<typeof BroadcastSchema>

type CategoryType = {
  child_episode_count?: number
  child_programme_count?: number
  contextual_title?: string
  id: string
  kind: 'genre' | 'accessibility' | 'national' | 'childrens'
  parent_category?: string
  sub_categories?: CategoryType[]
  title: string
  type: 'category'
}

export const CategorySchema: z.ZodType<CategoryType> = z.strictObject({
  child_episode_count: z.number().exactOptional(),
  child_programme_count: z.number().exactOptional(),
  contextual_title: z.string().exactOptional(),
  id: z.string(),
  kind: z.enum(['genre', 'accessibility', 'national', 'childrens']),
  parent_category: z.string().exactOptional(),
  sub_categories: z.array(z.lazy(() => CategorySchema)).exactOptional(),
  title: z.string(),
  type: z.literal('category'),
})

export type Category = z.infer<typeof CategorySchema>

export const ChannelSchema = z.strictObject({
  has_schedule: z.boolean(),
  id: z.string(),
  master_brand_id: z.string(),
  master_brand_title: z.string(),
  on_air: z.boolean().exactOptional(),
  title: z.string(),
  type: z.literal('channel'),
})

export type Channel = z.infer<typeof ChannelSchema>

export const ClipSchema = z.strictObject({
  id: z.string(),
  images: z.strictObject({
    inherited_from: z.string().exactOptional(),
    standard: z.string(),
    type: z.literal('image'),
  }),
  labels: z
    .strictObject({ category: z.string().exactOptional(), editorial: z.string().exactOptional() })
    .exactOptional(),
  master_brand: MasterBrandSchema,
  onward_journey: z
    .strictObject({ id: z.string().exactOptional(), type: z.literal('episode').exactOptional() })
    .exactOptional(),
  promotion_type: z.enum(['available_now', 'coming_soon']).exactOptional(),
  synopses: z.strictObject({
    editorial: z.string().exactOptional(),
    large: z.string().exactOptional(),
    medium: z.string().exactOptional(),
    small: z.string().exactOptional(),
  }),
  title: z.string(),
  tleo_id: z.string(),
  tleo_type: z.enum(['episode', 'brand', 'series']).exactOptional(),
  type: z.literal('clip'),
  versions: z.array(
    z.strictObject({
      availability: z.strictObject({
        accurate_start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        remaining: z.strictObject({ text: z.string() }).exactOptional(),
        start: z.string(),
      }),
      credits_start: z.number().exactOptional(),
      download: z.boolean(),
      duration: z.strictObject({ text: z.string(), value: z.string() }),
      events: z
        .array(
          z.xor([
            z.strictObject({ name: z.string(), offset: z.int(), system: z.string() }),
            z.strictObject({ name: z.string(), system: z.string(), time: z.string() }),
          ]),
        )
        .exactOptional(),
      first_broadcast: z.string().exactOptional(),
      first_broadcast_date_time: z.string().exactOptional(),
      guidance: z
        .strictObject({
          id: z.string(),
          text: z
            .strictObject({
              large: z.string().exactOptional(),
              medium: z.string().exactOptional(),
              small: z.string().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      hd: z.boolean(),
      id: z.string(),
      interactions: z.array(InteractionSchema).exactOptional(),
      kind: z.enum([
        'legal',
        'editorial',
        'technical-replacement',
        'original',
        'iplayer-version',
        'lengthened',
        'shortened',
        'pre-watershed',
        'post-watershed',
        'warnings-higher',
        'warnings-lower',
        'warnings-none',
        'duplication',
        'open-subtitled',
        'other',
        'audio-described',
        'signed',
        'webcast',
        'simulcast',
      ]),
      rrc: z
        .strictObject({
          description: z.strictObject({ large: z.string(), small: z.string() }),
          url: z.string().exactOptional(),
        })
        .exactOptional(),
      service_id: z.string().exactOptional(),
      type: z.enum(['version', 'version_large']),
      uhd: z.boolean(),
    }),
  ),
})

export type Clip = z.infer<typeof ClipSchema>

export const GroupSchema = z.strictObject({
  count: z.number().exactOptional(),
  episode_sort_direction: z.string().exactOptional(),
  group_type: z.enum(['tleo', 'curated', 'automated', 'event']).exactOptional(),
  id: z.string(),
  images: z
    .strictObject({ standard: z.string(), type: z.literal('image'), vertical: z.string() })
    .exactOptional(),
  initial_children: z.array(z.union([EpisodeSchema, BroadcastSchema])).exactOptional(),
  master_brand: MasterBrandSchema.exactOptional(),
  related_links: z
    .array(z.strictObject({ kind: z.string(), title: z.string(), url: z.string() }))
    .exactOptional(),
  short_title: z.string().exactOptional(),
  stacked: z.boolean().exactOptional(),
  synopses: z
    .strictObject({
      large: z.string().exactOptional(),
      medium: z.string().exactOptional(),
      small: z.string().exactOptional(),
    })
    .exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['group', 'group_large']),
})

export type Group = z.infer<typeof GroupSchema>

export const IblSchema = z.any()

export type Ibl = z.infer<typeof IblSchema>

export const PromotionSchema = z.strictObject({
  id: z.string(),
  images: z
    .strictObject({
      inherited_from: z.string().exactOptional(),
      standard: z.string(),
      type: z.literal('image'),
    })
    .exactOptional(),
  labels: z.strictObject({ promotion: z.string() }).exactOptional(),
  subtitle: z.string().exactOptional(),
  synopses: z
    .strictObject({
      large: z.string().exactOptional(),
      medium: z.string().exactOptional(),
      small: z.string().exactOptional(),
    })
    .exactOptional(),
  title: z.string().exactOptional(),
  type: z.literal('promotion'),
  url: z.string().exactOptional(),
})

export type Promotion = z.infer<typeof PromotionSchema>

export const RegionSchema = z.strictObject({
  id: z.string(),
  kind: z.enum(['regional', 'national']),
  short_id: z.string(),
  title: z.string(),
  type: z.literal('region'),
})

export type Region = z.infer<typeof RegionSchema>

export const SearchGroupSchema = z.strictObject({
  episode: EpisodeSchema,
  id: z.string(),
  type: z.literal('search_group'),
})

export type SearchGroup = z.infer<typeof SearchGroupSchema>

export const StoreVersionSchema = z.strictObject({
  download: z.boolean(),
  duration: z.strictObject({ text: z.string(), value: z.string() }),
  guidance: z
    .strictObject({
      id: z.string(),
      text: z
        .strictObject({
          large: z.string().exactOptional(),
          medium: z.string().exactOptional(),
          small: z.string().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  hd: z.boolean(),
  id: z.string(),
  kind: z.string(),
  store_id: z.string(),
  store_profile: z.string(),
  store_session: z
    .strictObject({
      ceiling: z.number().exactOptional(),
      stats: z.object({
        assetName: z.string().exactOptional(),
        contentType: z.string().exactOptional(),
        contentVariant: z.string().exactOptional(),
        episodeName: z.string().exactOptional(),
        parentPID: z.string().exactOptional(),
        parentPIDType: z.string().exactOptional(),
        productVariant: z.string().exactOptional(),
        viewerId: z.string().exactOptional(),
      }),
      token: z.string(),
    })
    .exactOptional(),
  type: z.literal('store_version'),
})

export type StoreVersion = z.infer<typeof StoreVersionSchema>

export const TrailerSchema = z.strictObject({
  id: z.string(),
  kind: z.enum(['available_now', 'watch_now', 'coming_soon', 'streaming_now_sounds', 'other']),
  message: z.string(),
  title: z.string(),
  type: z.literal('trailer'),
  version_id: z.string(),
})

export type Trailer = z.infer<typeof TrailerSchema>

export const UserRecommendationSchema = z.strictObject({
  algorithm: z.string(),
  episode: EpisodeSchema,
  type: z.literal('user_recommendation'),
})

export type UserRecommendation = z.infer<typeof UserRecommendationSchema>

export const VersionSchema = z.strictObject({
  availability: z.strictObject({
    accurate_start: z.string().exactOptional(),
    end: z.string().exactOptional(),
    remaining: z.strictObject({ text: z.string() }).exactOptional(),
    start: z.string(),
  }),
  credits_start: z.number().exactOptional(),
  download: z.boolean(),
  duration: z.strictObject({ text: z.string(), value: z.string() }),
  events: z
    .array(
      z.xor([
        z.strictObject({ name: z.string(), offset: z.int(), system: z.string() }),
        z.strictObject({ name: z.string(), system: z.string(), time: z.string() }),
      ]),
    )
    .exactOptional(),
  first_broadcast: z.string().exactOptional(),
  first_broadcast_date_time: z.string().exactOptional(),
  guidance: z
    .strictObject({
      id: z.string(),
      text: z
        .strictObject({
          large: z.string().exactOptional(),
          medium: z.string().exactOptional(),
          small: z.string().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  hd: z.boolean(),
  id: z.string(),
  interactions: z.array(InteractionSchema).exactOptional(),
  kind: z.enum([
    'legal',
    'editorial',
    'technical-replacement',
    'original',
    'iplayer-version',
    'lengthened',
    'shortened',
    'pre-watershed',
    'post-watershed',
    'warnings-higher',
    'warnings-lower',
    'warnings-none',
    'duplication',
    'open-subtitled',
    'other',
    'audio-described',
    'signed',
    'webcast',
    'simulcast',
  ]),
  rrc: z
    .strictObject({
      description: z.strictObject({ large: z.string(), small: z.string() }),
      url: z.string().exactOptional(),
    })
    .exactOptional(),
  service_id: z.string().exactOptional(),
  type: z.enum(['version', 'version_large']),
  uhd: z.boolean(),
})

export type Version = z.infer<typeof VersionSchema>

export const WatchingSchema = z.strictObject({
  episode: EpisodeSchema,
  has_next: z.boolean(),
  offset: z.number().exactOptional(),
  programme: ProgrammeSchema,
  progress: z.number().exactOptional(),
  remaining: z.number().exactOptional(),
  status: z.enum(['current', 'next', 'ended']).exactOptional(),
  type: z.literal('watching'),
  urn: z.string(),
  version: VersionSchema,
})

export type Watching = z.infer<typeof WatchingSchema>

export const AvailabilityParamsSchema = z.enum(['all', 'available']).default('available')
export const CategoryParamsSchema = z.string()
export const ChannelParamsSchema = z.string()
export const IdentityCookieParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const InitialChildCountParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(4),
  )
  .default(4)
export const LangParamsSchema = z.enum(['en', 'cy', 'ga', 'gd', 'pi'])
export const MixinParamsSchema = z.union([z.literal('live'), z.literal('promotions')])
export const PageParamsSchema = z.coerce.bigint().pipe(z.int64())
export const PerPageParamsSchema = z.coerce.bigint().pipe(z.int64())
export const PidParamsSchema = z
  .string()
  .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
  .min(8)
export const QParamsSchema = z.string()
export const RightsParamsSchema = z.enum(['mobile', 'tv', 'web']).default('web')
export const SortParamsSchema = z.string()
export const SortDirectionParamsSchema = z.enum(['asc', 'desc'])

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
}

export const getAtozLetterProgrammesHandler = defineHandler({
  param: z.object({ letter: z.string().regex(/[a-z](0-9)/) }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    page: z.coerce.bigint().pipe(z.int64()),
    per_page: z.coerce.bigint().pipe(z.int64()),
    initial_child_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(4),
      )
      .default(4),
    sort: z.literal('title'),
    sort_direction: z.enum(['asc', 'desc']),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getCategoriesHandler = defineHandler({
  query: z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }),
  response: IblSchema,
})

export const getCategoriesCategoryHandler = defineHandler({
  param: z.object({ category: z.string() }),
  query: z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }),
  response: IblSchema,
})

export const getCategoriesCategoryEpisodesHandler = defineHandler({
  param: z.object({ category: z.string() }),
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    page: z.coerce.bigint().pipe(z.int64()),
    per_page: z.coerce.bigint().pipe(z.int64()),
    sort: z.enum(['recent', 'popular']).exactOptional(),
  }),
  response: IblSchema,
})

export const getCategoriesCategoryHighlightsHandler = defineHandler({
  param: z.object({ category: z.string() }),
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
  }),
  response: IblSchema,
})

export const getCategoriesCategoryProgrammesHandler = defineHandler({
  param: z.object({ category: z.string() }),
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    page: z.coerce.bigint().pipe(z.int64()),
    per_page: z.coerce.bigint().pipe(z.int64()),
  }),
  response: IblSchema,
})

export const getChannelsHandler = defineHandler({
  query: z.object({
    region: z.string().exactOptional(),
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
  }),
  response: IblSchema,
})

export const getChannelsChannelBroadcastsHandler = defineHandler({
  param: z.object({ channel: z.string() }),
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()),
    from: z.string().exactOptional(),
  }),
  response: IblSchema,
})

export const getChannelsChannelHighlightsHandler = defineHandler({
  param: z.object({ channel: z.string() }),
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    live: z.stringbool().exactOptional(),
    mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
  }),
  response: IblSchema,
})

export const getChannelsChannelProgrammesHandler = defineHandler({
  param: z.object({ channel: z.string() }),
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    page: z.coerce.bigint().pipe(z.int64()),
    per_page: z.coerce.bigint().pipe(z.int64()),
  }),
  response: IblSchema,
})

export const getChannelsChannelScheduleDateHandler = defineHandler({
  param: z.object({ channel: z.string(), date: z.string() }),
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getClipsPidHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
  }),
  response: IblSchema,
})

export const getEpisodesPidNextHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidPostrollsHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidPrerollsHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidRecommendationsHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    page: z.coerce.bigint().pipe(z.int64()),
    per_page: z.coerce.bigint().pipe(z.int64()),
  }),
  response: IblSchema,
})

export const getGroupsPopularEpisodesHandler = defineHandler({
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    page: z.coerce.bigint().pipe(z.int64()),
    per_page: z.coerce.bigint().pipe(z.int64()),
    initial_child_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(4),
      )
      .default(4),
    sort: z.string(),
    sort_direction: z.enum(['asc', 'desc']),
    availability: z.enum(['all', 'available']).default('available'),
    mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
  }),
  response: IblSchema,
})

export const getGroupsPidEpisodesHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    page: z.coerce.bigint().pipe(z.int64()),
    per_page: z.coerce.bigint().pipe(z.int64()),
    initial_child_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(4),
      )
      .default(4),
    sort: z.string(),
    sort_direction: z.enum(['asc', 'desc']),
    availability: z.enum(['all', 'available']).default('available'),
    mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
  }),
  response: IblSchema,
})

export const getHomeHighlightsHandler = defineHandler({
  query: z.object({
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
  }),
  response: IblSchema,
})

export const getProgrammesPidHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    initial_child_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(4),
      )
      .default(4),
  }),
  response: IblSchema,
})

export const getProgrammesPidEpisodesHandler = defineHandler({
  param: z.object({
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8),
  }),
  query: z.object({
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
    initial_child_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(4),
      )
      .default(4),
  }),
  response: IblSchema,
})

export const getRegionsHandler = defineHandler({
  query: z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }),
  response: IblSchema,
})

export const getSchemaIblJsonHandler = defineHandler({ response: IblSchema })

export const getSearchHandler = defineHandler({
  query: z.object({
    q: z.string(),
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getSearchSuggestHandler = defineHandler({
  query: z.object({
    q: z.string(),
    lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: z.enum(['mobile', 'tv', 'web']).default('web'),
    availability: z.enum(['all', 'available']).default('available'),
  }),
  response: IblSchema,
})

export const getStatusHandler = defineHandler({ response: IblSchema })

export const getUserPurchasesHandler = defineHandler({
  query: z.object({
    identity_cookie: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: IblSchema,
})

export const getUserRecommendationsHandler = defineHandler({
  query: z.object({
    identity_cookie: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: IblSchema,
})

export const getUserWatchingHandler = defineHandler({
  query: z.object({
    identity_cookie: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: IblSchema,
})
