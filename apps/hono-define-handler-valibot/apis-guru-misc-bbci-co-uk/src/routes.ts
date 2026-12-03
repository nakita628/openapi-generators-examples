import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MasterBrandSchema = v.strictObject({
  attribution: v.string(),
  id: v.string(),
  ident_id: v.optional(v.string()),
  titles: v.strictObject({ large: v.string(), medium: v.string(), small: v.string() }),
})

export type MasterBrand = v.InferOutput<typeof MasterBrandSchema>

export const InteractionSchema = v.strictObject({
  interaction_points: v.strictObject({ show_from: v.number(), skip_to: v.number() }),
  subtype: v.union([
    v.string(),
    v.picklist(['intro', 'recap', 'this-episode-preview', 'next-episode-teaser']),
  ]),
  title: v.strictObject({
    long: v.union([v.string(), v.picklist(['Skip intro', 'Skip recap', 'Skip preview'])]),
    short: v.union([v.string(), v.literal('Skip')]),
  }),
  type: v.union([v.string(), v.literal('skip')]),
})

export type Interaction = v.InferOutput<typeof InteractionSchema>

export const EpisodeSchema = v.strictObject({
  audio_described: v.boolean(),
  categories: v.array(v.string()),
  childrens: v.optional(v.boolean()),
  editorial_subtitle: v.optional(v.string()),
  editorial_title: v.optional(v.string()),
  event_group_id: v.optional(v.string()),
  guidance: v.boolean(),
  has_credits: v.optional(v.boolean()),
  id: v.string(),
  images: v.strictObject({
    character_image: v.optional(v.string()),
    inherited_from: v.optional(v.string()),
    live: v.optional(v.string()),
    portrait: v.optional(v.string()),
    promotional: v.optional(v.string()),
    promotional_with_logo: v.optional(v.string()),
    standard: v.string(),
    type: v.literal('image'),
  }),
  labels: v.optional(
    v.partial(
      v.strictObject({
        category: v.string(),
        editorial: v.string(),
        editorial_category: v.string(),
        time: v.string(),
      }),
    ),
  ),
  lexical_sort_letter: v.string(),
  live: v.optional(v.boolean()),
  live_subtitle: v.optional(v.string()),
  live_title: v.optional(v.string()),
  master_brand: MasterBrandSchema,
  next_broadcast: v.optional(
    v.strictObject({ channel_title: v.string(), scheduled_start: v.string() }),
  ),
  numeric_tleo_position: v.optional(v.number()),
  original_title: v.optional(v.string()),
  parent_id: v.optional(v.string()),
  parent_position: v.optional(v.number()),
  preview_id: v.optional(v.string()),
  programme_type: v.optional(
    v.picklist(['narrative', 'sequential', 'self-contained', 'strand', 'unclassified', 'one-off']),
  ),
  promoted: v.optional(v.boolean()),
  related_links: v.optional(
    v.array(
      v.strictObject({
        id: v.string(),
        kind: v.string(),
        title: v.string(),
        type: v.literal('link'),
        url: v.string(),
      }),
    ),
  ),
  release_date: v.optional(v.string()),
  release_date_time: v.optional(v.string()),
  requires_ab: v.optional(
    v.pipe(
      v.array(v.picklist(['u13', 'u16', 'u18', 'o18'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  requires_sign_in: v.boolean(),
  requires_tv_licence: v.optional(v.boolean()),
  signed: v.boolean(),
  slice_id: v.optional(v.string()),
  slice_subtitle: v.optional(v.string()),
  status: v.picklist(['available', 'unavailable']),
  subtitle: v.optional(v.string()),
  synopses: v.partial(
    v.strictObject({
      editorial: v.string(),
      large: v.string(),
      live: v.string(),
      medium: v.string(),
      preview: v.string(),
      programme_small: v.string(),
      small: v.string(),
    }),
  ),
  tests: v.optional(
    v.array(
      v.object({
        id: v.string(),
        status: v.literal('active'),
        variants: v.array(
          v.object({
            data: v.object({
              images: v.object({
                standard: v.string(),
                type: v.picklist(['episode', 'episode_large']),
              }),
            }),
            id: v.string(),
          }),
        ),
      }),
    ),
  ),
  title: v.string(),
  tleo_id: v.string(),
  tleo_type: v.picklist(['episode', 'brand', 'series']),
  type: v.picklist(['episode', 'episode_large']),
  versions: v.array(
    v.union([
      v.strictObject({
        availability: v.strictObject({
          accurate_start: v.optional(v.string()),
          end: v.optional(v.string()),
          remaining: v.optional(v.strictObject({ text: v.string() })),
          start: v.string(),
        }),
        credits_start: v.optional(v.number()),
        download: v.boolean(),
        duration: v.strictObject({ text: v.string(), value: v.string() }),
        events: v.optional(
          v.array(
            v.union([
              v.strictObject({
                name: v.string(),
                offset: v.pipe(v.number(), v.integer()),
                system: v.string(),
              }),
              v.strictObject({ name: v.string(), system: v.string(), time: v.string() }),
            ]),
          ),
        ),
        first_broadcast: v.optional(v.string()),
        first_broadcast_date_time: v.optional(v.string()),
        guidance: v.optional(
          v.strictObject({
            id: v.string(),
            text: v.optional(
              v.partial(
                v.strictObject({ large: v.string(), medium: v.string(), small: v.string() }),
              ),
            ),
          }),
        ),
        hd: v.boolean(),
        id: v.string(),
        interactions: v.optional(v.array(InteractionSchema)),
        kind: v.picklist([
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
        rrc: v.optional(
          v.strictObject({
            description: v.strictObject({ large: v.string(), small: v.string() }),
            url: v.optional(v.string()),
          }),
        ),
        service_id: v.optional(v.string()),
        type: v.picklist(['version', 'version_large']),
        uhd: v.boolean(),
      }),
      v.strictObject({
        download: v.boolean(),
        duration: v.strictObject({ text: v.string(), value: v.string() }),
        guidance: v.optional(
          v.strictObject({
            id: v.string(),
            text: v.optional(
              v.partial(
                v.strictObject({ large: v.string(), medium: v.string(), small: v.string() }),
              ),
            ),
          }),
        ),
        hd: v.boolean(),
        id: v.string(),
        kind: v.string(),
        store_id: v.string(),
        store_profile: v.string(),
        store_session: v.optional(
          v.strictObject({
            ceiling: v.optional(v.number()),
            stats: v.partial(
              v.object({
                assetName: v.string(),
                contentType: v.string(),
                contentVariant: v.string(),
                episodeName: v.string(),
                parentPID: v.string(),
                parentPIDType: v.string(),
                productVariant: v.string(),
                viewerId: v.string(),
              }),
            ),
            token: v.string(),
          }),
        ),
        type: v.literal('store_version'),
      }),
    ]),
  ),
})

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const ProgrammeSchema = v.strictObject({
  categories: v.array(v.string()),
  count: v.number(),
  id: v.string(),
  images: v.strictObject({
    inherited_from: v.optional(v.string()),
    standard: v.string(),
    type: v.literal('image'),
  }),
  initial_children: v.array(EpisodeSchema),
  labels: v.optional(v.partial(v.strictObject({ category: v.string() }))),
  lexical_sort_letter: v.string(),
  master_brand: MasterBrandSchema,
  programme_type: v.optional(
    v.picklist(['narrative', 'sequential', 'self-contained', 'strand', 'unclassified', 'one-off']),
  ),
  status: v.picklist(['available', 'unavailable']),
  synopses: v.partial(v.strictObject({ large: v.string(), medium: v.string(), small: v.string() })),
  title: v.string(),
  tleo_type: v.optional(v.picklist(['brand', 'series', 'episode'])),
  type: v.picklist(['programme', 'programme_large']),
})

export type Programme = v.InferOutput<typeof ProgrammeSchema>

export const AddedSchema = v.strictObject({
  programme: ProgrammeSchema,
  type: v.literal('added'),
  urn: v.string(),
})

export type Added = v.InferOutput<typeof AddedSchema>

export const BroadcastSchema = v.strictObject({
  available_on_hd_service: v.optional(v.nullable(v.string())),
  blanked: v.boolean(),
  channel_title: v.optional(v.string()),
  duration: v.optional(v.strictObject({ text: v.string(), value: v.string() })),
  episode: EpisodeSchema,
  episode_id: v.string(),
  events: v.optional(
    v.array(v.strictObject({ name: v.string(), system: v.string(), time: v.string() })),
  ),
  id: v.string(),
  repeat: v.boolean(),
  scheduled_end: v.string(),
  scheduled_start: v.string(),
  service_id: v.string(),
  transmission_end: v.optional(v.string()),
  transmission_start: v.optional(v.string()),
  type: v.literal('broadcast'),
  version_id: v.string(),
})

export type Broadcast = v.InferOutput<typeof BroadcastSchema>

type CategoryType = {
  child_episode_count?: number | undefined
  child_programme_count?: number | undefined
  contextual_title?: string | undefined
  id: string
  kind: 'genre' | 'accessibility' | 'national' | 'childrens'
  parent_category?: string | undefined
  sub_categories?: CategoryType[] | undefined
  title: string
  type: 'category'
}

export const CategorySchema: v.GenericSchema<CategoryType> = v.strictObject({
  child_episode_count: v.optional(v.number()),
  child_programme_count: v.optional(v.number()),
  contextual_title: v.optional(v.string()),
  id: v.string(),
  kind: v.picklist(['genre', 'accessibility', 'national', 'childrens']),
  parent_category: v.optional(v.string()),
  sub_categories: v.optional(v.array(v.lazy(() => CategorySchema))),
  title: v.string(),
  type: v.literal('category'),
})

export type Category = v.InferOutput<typeof CategorySchema>

export const ChannelSchema = v.strictObject({
  has_schedule: v.boolean(),
  id: v.string(),
  master_brand_id: v.string(),
  master_brand_title: v.string(),
  on_air: v.optional(v.boolean()),
  title: v.string(),
  type: v.literal('channel'),
})

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ClipSchema = v.strictObject({
  id: v.string(),
  images: v.strictObject({
    inherited_from: v.optional(v.string()),
    standard: v.string(),
    type: v.literal('image'),
  }),
  labels: v.optional(v.partial(v.strictObject({ category: v.string(), editorial: v.string() }))),
  master_brand: MasterBrandSchema,
  onward_journey: v.optional(
    v.partial(v.strictObject({ id: v.string(), type: v.literal('episode') })),
  ),
  promotion_type: v.optional(v.picklist(['available_now', 'coming_soon'])),
  synopses: v.partial(
    v.strictObject({
      editorial: v.string(),
      large: v.string(),
      medium: v.string(),
      small: v.string(),
    }),
  ),
  title: v.string(),
  tleo_id: v.string(),
  tleo_type: v.optional(v.picklist(['episode', 'brand', 'series'])),
  type: v.literal('clip'),
  versions: v.array(
    v.strictObject({
      availability: v.strictObject({
        accurate_start: v.optional(v.string()),
        end: v.optional(v.string()),
        remaining: v.optional(v.strictObject({ text: v.string() })),
        start: v.string(),
      }),
      credits_start: v.optional(v.number()),
      download: v.boolean(),
      duration: v.strictObject({ text: v.string(), value: v.string() }),
      events: v.optional(
        v.array(
          v.union([
            v.strictObject({
              name: v.string(),
              offset: v.pipe(v.number(), v.integer()),
              system: v.string(),
            }),
            v.strictObject({ name: v.string(), system: v.string(), time: v.string() }),
          ]),
        ),
      ),
      first_broadcast: v.optional(v.string()),
      first_broadcast_date_time: v.optional(v.string()),
      guidance: v.optional(
        v.strictObject({
          id: v.string(),
          text: v.optional(
            v.partial(v.strictObject({ large: v.string(), medium: v.string(), small: v.string() })),
          ),
        }),
      ),
      hd: v.boolean(),
      id: v.string(),
      interactions: v.optional(v.array(InteractionSchema)),
      kind: v.picklist([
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
      rrc: v.optional(
        v.strictObject({
          description: v.strictObject({ large: v.string(), small: v.string() }),
          url: v.optional(v.string()),
        }),
      ),
      service_id: v.optional(v.string()),
      type: v.picklist(['version', 'version_large']),
      uhd: v.boolean(),
    }),
  ),
})

export type Clip = v.InferOutput<typeof ClipSchema>

export const GroupSchema = v.strictObject({
  count: v.optional(v.number()),
  episode_sort_direction: v.optional(v.string()),
  group_type: v.optional(v.picklist(['tleo', 'curated', 'automated', 'event'])),
  id: v.string(),
  images: v.optional(
    v.strictObject({ standard: v.string(), type: v.literal('image'), vertical: v.string() }),
  ),
  initial_children: v.optional(v.array(v.union([EpisodeSchema, BroadcastSchema]))),
  master_brand: v.optional(MasterBrandSchema),
  related_links: v.optional(
    v.array(v.strictObject({ kind: v.string(), title: v.string(), url: v.string() })),
  ),
  short_title: v.optional(v.string()),
  stacked: v.optional(v.boolean()),
  synopses: v.optional(
    v.partial(v.strictObject({ large: v.string(), medium: v.string(), small: v.string() })),
  ),
  title: v.optional(v.string()),
  type: v.picklist(['group', 'group_large']),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const IblSchema = v.any()

export type Ibl = v.InferOutput<typeof IblSchema>

export const PromotionSchema = v.strictObject({
  id: v.string(),
  images: v.optional(
    v.strictObject({
      inherited_from: v.optional(v.string()),
      standard: v.string(),
      type: v.literal('image'),
    }),
  ),
  labels: v.optional(v.strictObject({ promotion: v.string() })),
  subtitle: v.optional(v.string()),
  synopses: v.optional(
    v.partial(v.strictObject({ large: v.string(), medium: v.string(), small: v.string() })),
  ),
  title: v.optional(v.string()),
  type: v.literal('promotion'),
  url: v.optional(v.string()),
})

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const RegionSchema = v.strictObject({
  id: v.string(),
  kind: v.picklist(['regional', 'national']),
  short_id: v.string(),
  title: v.string(),
  type: v.literal('region'),
})

export type Region = v.InferOutput<typeof RegionSchema>

export const SearchGroupSchema = v.strictObject({
  episode: EpisodeSchema,
  id: v.string(),
  type: v.literal('search_group'),
})

export type SearchGroup = v.InferOutput<typeof SearchGroupSchema>

export const StoreVersionSchema = v.strictObject({
  download: v.boolean(),
  duration: v.strictObject({ text: v.string(), value: v.string() }),
  guidance: v.optional(
    v.strictObject({
      id: v.string(),
      text: v.optional(
        v.partial(v.strictObject({ large: v.string(), medium: v.string(), small: v.string() })),
      ),
    }),
  ),
  hd: v.boolean(),
  id: v.string(),
  kind: v.string(),
  store_id: v.string(),
  store_profile: v.string(),
  store_session: v.optional(
    v.strictObject({
      ceiling: v.optional(v.number()),
      stats: v.partial(
        v.object({
          assetName: v.string(),
          contentType: v.string(),
          contentVariant: v.string(),
          episodeName: v.string(),
          parentPID: v.string(),
          parentPIDType: v.string(),
          productVariant: v.string(),
          viewerId: v.string(),
        }),
      ),
      token: v.string(),
    }),
  ),
  type: v.literal('store_version'),
})

export type StoreVersion = v.InferOutput<typeof StoreVersionSchema>

export const TrailerSchema = v.strictObject({
  id: v.string(),
  kind: v.picklist(['available_now', 'watch_now', 'coming_soon', 'streaming_now_sounds', 'other']),
  message: v.string(),
  title: v.string(),
  type: v.literal('trailer'),
  version_id: v.string(),
})

export type Trailer = v.InferOutput<typeof TrailerSchema>

export const UserRecommendationSchema = v.strictObject({
  algorithm: v.string(),
  episode: EpisodeSchema,
  type: v.literal('user_recommendation'),
})

export type UserRecommendation = v.InferOutput<typeof UserRecommendationSchema>

export const VersionSchema = v.strictObject({
  availability: v.strictObject({
    accurate_start: v.optional(v.string()),
    end: v.optional(v.string()),
    remaining: v.optional(v.strictObject({ text: v.string() })),
    start: v.string(),
  }),
  credits_start: v.optional(v.number()),
  download: v.boolean(),
  duration: v.strictObject({ text: v.string(), value: v.string() }),
  events: v.optional(
    v.array(
      v.union([
        v.strictObject({
          name: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          system: v.string(),
        }),
        v.strictObject({ name: v.string(), system: v.string(), time: v.string() }),
      ]),
    ),
  ),
  first_broadcast: v.optional(v.string()),
  first_broadcast_date_time: v.optional(v.string()),
  guidance: v.optional(
    v.strictObject({
      id: v.string(),
      text: v.optional(
        v.partial(v.strictObject({ large: v.string(), medium: v.string(), small: v.string() })),
      ),
    }),
  ),
  hd: v.boolean(),
  id: v.string(),
  interactions: v.optional(v.array(InteractionSchema)),
  kind: v.picklist([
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
  rrc: v.optional(
    v.strictObject({
      description: v.strictObject({ large: v.string(), small: v.string() }),
      url: v.optional(v.string()),
    }),
  ),
  service_id: v.optional(v.string()),
  type: v.picklist(['version', 'version_large']),
  uhd: v.boolean(),
})

export type Version = v.InferOutput<typeof VersionSchema>

export const WatchingSchema = v.strictObject({
  episode: EpisodeSchema,
  has_next: v.boolean(),
  offset: v.optional(v.number()),
  programme: ProgrammeSchema,
  progress: v.optional(v.number()),
  remaining: v.optional(v.number()),
  status: v.optional(v.picklist(['current', 'next', 'ended'])),
  type: v.literal('watching'),
  urn: v.string(),
  version: VersionSchema,
})

export type Watching = v.InferOutput<typeof WatchingSchema>

export const AvailabilityParamsSchema = v.optional(v.picklist(['all', 'available']), 'available')
export const CategoryParamsSchema = v.string()
export const ChannelParamsSchema = v.string()
export const IdentityCookieParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const InitialChildCountParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(4),
    ),
    '4',
  ),
  v.metadata({ default: 4 }),
)
export const LangParamsSchema = v.picklist(['en', 'cy', 'ga', 'gd', 'pi'])
export const MixinParamsSchema = v.union([v.literal('live'), v.literal('promotions')])
export const PageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const PerPageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const PidParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
  v.minCodePoints(8),
)
export const QParamsSchema = v.string()
export const RightsParamsSchema = v.optional(v.picklist(['mobile', 'tv', 'web']), 'web')
export const SortParamsSchema = v.string()
export const SortDirectionParamsSchema = v.picklist(['asc', 'desc'])

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
}

export const getAtozLetterProgrammesHandler = defineHandler({
  param: v.object({ letter: v.pipe(v.string(), v.regex(/[a-z](0-9)/)) }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    initial_child_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '4',
      ),
      v.metadata({ default: 4 }),
    ),
    sort: v.literal('title'),
    sort_direction: v.picklist(['asc', 'desc']),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getCategoriesHandler = defineHandler({
  query: v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }),
  response: IblSchema,
})

export const getCategoriesCategoryHandler = defineHandler({
  param: v.object({ category: v.string() }),
  query: v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }),
  response: IblSchema,
})

export const getCategoriesCategoryEpisodesHandler = defineHandler({
  param: v.object({ category: v.string() }),
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.optional(v.picklist(['recent', 'popular'])),
  }),
  response: IblSchema,
})

export const getCategoriesCategoryHighlightsHandler = defineHandler({
  param: v.object({ category: v.string() }),
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
  }),
  response: IblSchema,
})

export const getCategoriesCategoryProgrammesHandler = defineHandler({
  param: v.object({ category: v.string() }),
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: IblSchema,
})

export const getChannelsHandler = defineHandler({
  query: v.object({
    region: v.optional(v.string()),
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
  }),
  response: IblSchema,
})

export const getChannelsChannelBroadcastsHandler = defineHandler({
  param: v.object({ channel: v.string() }),
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    from: v.optional(v.string()),
  }),
  response: IblSchema,
})

export const getChannelsChannelHighlightsHandler = defineHandler({
  param: v.object({ channel: v.string() }),
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    live: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
  }),
  response: IblSchema,
})

export const getChannelsChannelProgrammesHandler = defineHandler({
  param: v.object({ channel: v.string() }),
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: IblSchema,
})

export const getChannelsChannelScheduleDateHandler = defineHandler({
  param: v.object({ channel: v.string(), date: v.string() }),
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getClipsPidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
  }),
  response: IblSchema,
})

export const getEpisodesPidNextHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidPostrollsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidPrerollsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getEpisodesPidRecommendationsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: IblSchema,
})

export const getGroupsPopularEpisodesHandler = defineHandler({
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    initial_child_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '4',
      ),
      v.metadata({ default: 4 }),
    ),
    sort: v.string(),
    sort_direction: v.picklist(['asc', 'desc']),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
  }),
  response: IblSchema,
})

export const getGroupsPidEpisodesHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    initial_child_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '4',
      ),
      v.metadata({ default: 4 }),
    ),
    sort: v.string(),
    sort_direction: v.picklist(['asc', 'desc']),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
  }),
  response: IblSchema,
})

export const getHomeHighlightsHandler = defineHandler({
  query: v.object({
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
  }),
  response: IblSchema,
})

export const getProgrammesPidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    initial_child_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '4',
      ),
      v.metadata({ default: 4 }),
    ),
  }),
  response: IblSchema,
})

export const getProgrammesPidEpisodesHandler = defineHandler({
  param: v.object({
    pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
  }),
  query: v.object({
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
    initial_child_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '4',
      ),
      v.metadata({ default: 4 }),
    ),
  }),
  response: IblSchema,
})

export const getRegionsHandler = defineHandler({
  query: v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }),
  response: IblSchema,
})

export const getSchemaIblJsonHandler = defineHandler({ response: IblSchema })

export const getSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getSearchSuggestHandler = defineHandler({
  query: v.object({
    q: v.string(),
    lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
    rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
    availability: v.optional(v.picklist(['all', 'available']), 'available'),
  }),
  response: IblSchema,
})

export const getStatusHandler = defineHandler({ response: IblSchema })

export const getUserPurchasesHandler = defineHandler({
  query: v.object({
    identity_cookie: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: IblSchema,
})

export const getUserRecommendationsHandler = defineHandler({
  query: v.object({
    identity_cookie: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: IblSchema,
})

export const getUserWatchingHandler = defineHandler({
  query: v.object({
    identity_cookie: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: IblSchema,
})
