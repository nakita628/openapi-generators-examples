import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const MasterBrandSchema = type({
  attribution: 'string',
  id: 'string',
  'ident_id?': 'string',
  titles: type({ large: 'string', medium: 'string', small: 'string', '+': 'reject' }),
  '+': 'reject',
}).configure({ ref: 'master_brand' })

export type MasterBrand = typeof MasterBrandSchema.infer

export const InteractionSchema = type({
  interaction_points: type({ show_from: 'number', skip_to: 'number', '+': 'reject' }),
  subtype: "string | 'intro' | 'recap' | 'this-episode-preview' | 'next-episode-teaser'",
  title: type({
    long: "string | 'Skip intro' | 'Skip recap' | 'Skip preview'",
    short: "string | 'Skip'",
    '+': 'reject',
  }),
  type: "string | 'skip'",
  '+': 'reject',
}).configure({ ref: 'interaction' })

export type Interaction = typeof InteractionSchema.infer

export const EpisodeSchema = type({
  audio_described: 'boolean',
  categories: 'string[]',
  'childrens?': 'boolean',
  'editorial_subtitle?': 'string',
  'editorial_title?': 'string',
  'event_group_id?': 'string',
  guidance: 'boolean',
  'has_credits?': 'boolean',
  id: 'string',
  images: type({
    'character_image?': 'string',
    'inherited_from?': 'string',
    'live?': 'string',
    'portrait?': 'string',
    'promotional?': 'string',
    'promotional_with_logo?': 'string',
    standard: 'string',
    type: "'image'",
    '+': 'reject',
  }),
  'labels?': type({
    'category?': 'string',
    'editorial?': 'string',
    'editorial_category?': 'string',
    'time?': 'string',
    '+': 'reject',
  }),
  lexical_sort_letter: 'string',
  'live?': 'boolean',
  'live_subtitle?': 'string',
  'live_title?': 'string',
  master_brand: MasterBrandSchema,
  'next_broadcast?': type({ channel_title: 'string', scheduled_start: 'string', '+': 'reject' }),
  'numeric_tleo_position?': 'number',
  'original_title?': 'string',
  'parent_id?': 'string',
  'parent_position?': 'number',
  'preview_id?': 'string',
  'programme_type?':
    "'narrative' | 'sequential' | 'self-contained' | 'strand' | 'unclassified' | 'one-off'",
  'promoted?': 'boolean',
  'related_links?': type(
    type({
      id: 'string',
      kind: 'string',
      title: 'string',
      type: "'link'",
      url: 'string',
      '+': 'reject',
    }),
  ).array(),
  'release_date?': 'string',
  'release_date_time?': 'string',
  'requires_ab?': type(type("'u13' | 'u16' | 'u18' | 'o18'").array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  requires_sign_in: 'boolean',
  'requires_tv_licence?': 'boolean',
  signed: 'boolean',
  'slice_id?': 'string',
  'slice_subtitle?': 'string',
  status: "'available' | 'unavailable'",
  'subtitle?': 'string',
  synopses: type({
    'editorial?': 'string',
    'large?': 'string',
    'live?': 'string',
    'medium?': 'string',
    'preview?': 'string',
    'programme_small?': 'string',
    'small?': 'string',
    '+': 'reject',
  }),
  'tests?': type(
    type({
      id: 'string',
      status: "'active'",
      variants: type(
        type({
          data: type({ images: type({ standard: 'string', type: "'episode' | 'episode_large'" }) }),
          id: 'string',
        }),
      ).array(),
    }),
  ).array(),
  title: 'string',
  tleo_id: 'string',
  tleo_type: "'episode' | 'brand' | 'series'",
  type: "'episode' | 'episode_large'",
  versions: type(
    type(
      type({
        availability: type({
          'accurate_start?': 'string',
          'end?': 'string',
          'remaining?': type({ text: 'string', '+': 'reject' }),
          start: 'string',
          '+': 'reject',
        }),
        'credits_start?': 'number',
        download: 'boolean',
        duration: type({ text: 'string', value: 'string', '+': 'reject' }),
        'events?': type(
          type(
            type({ name: 'string', offset: 'number.integer', system: 'string', '+': 'reject' }),
          ).or(type({ name: 'string', system: 'string', time: 'string', '+': 'reject' })),
        ).array(),
        'first_broadcast?': 'string',
        'first_broadcast_date_time?': 'string',
        'guidance?': type({
          id: 'string',
          'text?': type({
            'large?': 'string',
            'medium?': 'string',
            'small?': 'string',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
        hd: 'boolean',
        id: 'string',
        'interactions?': type(InteractionSchema).array(),
        kind: type.enumerated(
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
        ),
        'rrc?': type({
          description: type({ large: 'string', small: 'string', '+': 'reject' }),
          'url?': 'string',
          '+': 'reject',
        }),
        'service_id?': 'string',
        type: "'version' | 'version_large'",
        uhd: 'boolean',
        '+': 'reject',
      }),
    ).or(
      type({
        download: 'boolean',
        duration: type({ text: 'string', value: 'string', '+': 'reject' }),
        'guidance?': type({
          id: 'string',
          'text?': type({
            'large?': 'string',
            'medium?': 'string',
            'small?': 'string',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
        hd: 'boolean',
        id: 'string',
        kind: 'string',
        store_id: 'string',
        store_profile: 'string',
        'store_session?': type({
          'ceiling?': 'number',
          stats: type({
            'assetName?': 'string',
            'contentType?': 'string',
            'contentVariant?': 'string',
            'episodeName?': 'string',
            'parentPID?': 'string',
            'parentPIDType?': 'string',
            'productVariant?': 'string',
            'viewerId?': 'string',
          }),
          token: 'string',
          '+': 'reject',
        }),
        type: "'store_version'",
        '+': 'reject',
      }),
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'episode' })

export type Episode = typeof EpisodeSchema.infer

export const ProgrammeSchema = type({
  categories: 'string[]',
  count: 'number',
  id: 'string',
  images: type({ 'inherited_from?': 'string', standard: 'string', type: "'image'", '+': 'reject' }),
  initial_children: type(EpisodeSchema).array(),
  'labels?': type({ 'category?': 'string', '+': 'reject' }),
  lexical_sort_letter: 'string',
  master_brand: MasterBrandSchema,
  'programme_type?':
    "'narrative' | 'sequential' | 'self-contained' | 'strand' | 'unclassified' | 'one-off'",
  status: "'available' | 'unavailable'",
  synopses: type({ 'large?': 'string', 'medium?': 'string', 'small?': 'string', '+': 'reject' }),
  title: 'string',
  'tleo_type?': "'brand' | 'series' | 'episode'",
  type: "'programme' | 'programme_large'",
  '+': 'reject',
}).configure({ ref: 'programme' })

export type Programme = typeof ProgrammeSchema.infer

export const AddedSchema = type({
  programme: ProgrammeSchema,
  type: "'added'",
  urn: 'string',
  '+': 'reject',
}).configure({ ref: 'added' })

export type Added = typeof AddedSchema.infer

export const BroadcastSchema = type({
  'available_on_hd_service?': 'string | null',
  blanked: 'boolean',
  'channel_title?': 'string',
  'duration?': type({ text: 'string', value: 'string', '+': 'reject' }),
  episode: EpisodeSchema,
  episode_id: 'string',
  'events?': type(
    type({ name: 'string', system: 'string', time: 'string', '+': 'reject' }),
  ).array(),
  id: 'string',
  repeat: 'boolean',
  scheduled_end: 'string',
  scheduled_start: 'string',
  service_id: 'string',
  'transmission_end?': 'string',
  'transmission_start?': 'string',
  type: "'broadcast'",
  version_id: 'string',
  '+': 'reject',
}).configure({ ref: 'broadcast' })

export type Broadcast = typeof BroadcastSchema.infer

export const CategorySchema = scope({
  CategorySchema: {
    'child_episode_count?': 'number',
    'child_programme_count?': 'number',
    'contextual_title?': 'string',
    id: 'string',
    kind: "'genre' | 'accessibility' | 'national' | 'childrens'",
    'parent_category?': 'string',
    'sub_categories?': 'CategorySchema[]',
    title: 'string',
    type: "'category'",
    '+': 'reject',
  },
})
  .export()
  .CategorySchema.configure({ ref: 'category' })

export type Category = typeof CategorySchema.infer

export const ChannelSchema = type({
  has_schedule: 'boolean',
  id: 'string',
  master_brand_id: 'string',
  master_brand_title: 'string',
  'on_air?': 'boolean',
  title: 'string',
  type: "'channel'",
  '+': 'reject',
}).configure({ ref: 'channel' })

export type Channel = typeof ChannelSchema.infer

export const ClipSchema = type({
  id: 'string',
  images: type({ 'inherited_from?': 'string', standard: 'string', type: "'image'", '+': 'reject' }),
  'labels?': type({ 'category?': 'string', 'editorial?': 'string', '+': 'reject' }),
  master_brand: MasterBrandSchema,
  'onward_journey?': type({ 'id?': 'string', 'type?': "'episode'", '+': 'reject' }),
  'promotion_type?': "'available_now' | 'coming_soon'",
  synopses: type({
    'editorial?': 'string',
    'large?': 'string',
    'medium?': 'string',
    'small?': 'string',
    '+': 'reject',
  }),
  title: 'string',
  tleo_id: 'string',
  'tleo_type?': "'episode' | 'brand' | 'series'",
  type: "'clip'",
  versions: type(
    type({
      availability: type({
        'accurate_start?': 'string',
        'end?': 'string',
        'remaining?': type({ text: 'string', '+': 'reject' }),
        start: 'string',
        '+': 'reject',
      }),
      'credits_start?': 'number',
      download: 'boolean',
      duration: type({ text: 'string', value: 'string', '+': 'reject' }),
      'events?': type(
        type(
          type({ name: 'string', offset: 'number.integer', system: 'string', '+': 'reject' }),
        ).or(type({ name: 'string', system: 'string', time: 'string', '+': 'reject' })),
      ).array(),
      'first_broadcast?': 'string',
      'first_broadcast_date_time?': 'string',
      'guidance?': type({
        id: 'string',
        'text?': type({
          'large?': 'string',
          'medium?': 'string',
          'small?': 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      hd: 'boolean',
      id: 'string',
      'interactions?': type(InteractionSchema).array(),
      kind: type.enumerated(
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
      ),
      'rrc?': type({
        description: type({ large: 'string', small: 'string', '+': 'reject' }),
        'url?': 'string',
        '+': 'reject',
      }),
      'service_id?': 'string',
      type: "'version' | 'version_large'",
      uhd: 'boolean',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'clip' })

export type Clip = typeof ClipSchema.infer

export const GroupSchema = type({
  'count?': 'number',
  'episode_sort_direction?': 'string',
  'group_type?': "'tleo' | 'curated' | 'automated' | 'event'",
  id: 'string',
  'images?': type({ standard: 'string', type: "'image'", vertical: 'string', '+': 'reject' }),
  'initial_children?': type(type(EpisodeSchema).or(BroadcastSchema)).array(),
  'master_brand?': MasterBrandSchema,
  'related_links?': type(
    type({ kind: 'string', title: 'string', url: 'string', '+': 'reject' }),
  ).array(),
  'short_title?': 'string',
  'stacked?': 'boolean',
  'synopses?': type({ 'large?': 'string', 'medium?': 'string', 'small?': 'string', '+': 'reject' }),
  'title?': 'string',
  type: "'group' | 'group_large'",
  '+': 'reject',
}).configure({ ref: 'group' })

export type Group = typeof GroupSchema.infer

export const IblSchema = type('unknown').configure({ ref: 'ibl' })

export type Ibl = typeof IblSchema.infer

export const PromotionSchema = type({
  id: 'string',
  'images?': type({
    'inherited_from?': 'string',
    standard: 'string',
    type: "'image'",
    '+': 'reject',
  }),
  'labels?': type({ promotion: 'string', '+': 'reject' }),
  'subtitle?': 'string',
  'synopses?': type({ 'large?': 'string', 'medium?': 'string', 'small?': 'string', '+': 'reject' }),
  'title?': 'string',
  type: "'promotion'",
  'url?': 'string',
  '+': 'reject',
}).configure({ ref: 'promotion' })

export type Promotion = typeof PromotionSchema.infer

export const RegionSchema = type({
  id: 'string',
  kind: "'regional' | 'national'",
  short_id: 'string',
  title: 'string',
  type: "'region'",
  '+': 'reject',
}).configure({ ref: 'region' })

export type Region = typeof RegionSchema.infer

export const SearchGroupSchema = type({
  episode: EpisodeSchema,
  id: 'string',
  type: "'search_group'",
  '+': 'reject',
}).configure({ ref: 'search_group' })

export type SearchGroup = typeof SearchGroupSchema.infer

export const StoreVersionSchema = type({
  download: 'boolean',
  duration: type({ text: 'string', value: 'string', '+': 'reject' }),
  'guidance?': type({
    id: 'string',
    'text?': type({ 'large?': 'string', 'medium?': 'string', 'small?': 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  hd: 'boolean',
  id: 'string',
  kind: 'string',
  store_id: 'string',
  store_profile: 'string',
  'store_session?': type({
    'ceiling?': 'number',
    stats: type({
      'assetName?': 'string',
      'contentType?': 'string',
      'contentVariant?': 'string',
      'episodeName?': 'string',
      'parentPID?': 'string',
      'parentPIDType?': 'string',
      'productVariant?': 'string',
      'viewerId?': 'string',
    }),
    token: 'string',
    '+': 'reject',
  }),
  type: "'store_version'",
  '+': 'reject',
}).configure({ ref: 'store_version' })

export type StoreVersion = typeof StoreVersionSchema.infer

export const TrailerSchema = type({
  id: 'string',
  kind: "'available_now' | 'watch_now' | 'coming_soon' | 'streaming_now_sounds' | 'other'",
  message: 'string',
  title: 'string',
  type: "'trailer'",
  version_id: 'string',
  '+': 'reject',
}).configure({ ref: 'trailer' })

export type Trailer = typeof TrailerSchema.infer

export const UserRecommendationSchema = type({
  algorithm: 'string',
  episode: EpisodeSchema,
  type: "'user_recommendation'",
  '+': 'reject',
}).configure({ ref: 'user_recommendation' })

export type UserRecommendation = typeof UserRecommendationSchema.infer

export const VersionSchema = type({
  availability: type({
    'accurate_start?': 'string',
    'end?': 'string',
    'remaining?': type({ text: 'string', '+': 'reject' }),
    start: 'string',
    '+': 'reject',
  }),
  'credits_start?': 'number',
  download: 'boolean',
  duration: type({ text: 'string', value: 'string', '+': 'reject' }),
  'events?': type(
    type(type({ name: 'string', offset: 'number.integer', system: 'string', '+': 'reject' })).or(
      type({ name: 'string', system: 'string', time: 'string', '+': 'reject' }),
    ),
  ).array(),
  'first_broadcast?': 'string',
  'first_broadcast_date_time?': 'string',
  'guidance?': type({
    id: 'string',
    'text?': type({ 'large?': 'string', 'medium?': 'string', 'small?': 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  hd: 'boolean',
  id: 'string',
  'interactions?': type(InteractionSchema).array(),
  kind: type.enumerated(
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
  ),
  'rrc?': type({
    description: type({ large: 'string', small: 'string', '+': 'reject' }),
    'url?': 'string',
    '+': 'reject',
  }),
  'service_id?': 'string',
  type: "'version' | 'version_large'",
  uhd: 'boolean',
  '+': 'reject',
}).configure({ ref: 'version' })

export type Version = typeof VersionSchema.infer

export const WatchingSchema = type({
  episode: EpisodeSchema,
  has_next: 'boolean',
  'offset?': 'number',
  programme: ProgrammeSchema,
  'progress?': 'number',
  'remaining?': 'number',
  'status?': "'current' | 'next' | 'ended'",
  type: "'watching'",
  urn: 'string',
  version: VersionSchema,
  '+': 'reject',
}).configure({ ref: 'watching' })

export type Watching = typeof WatchingSchema.infer

export const AvailabilityParamsSchema = resolver(type("'all' | 'available'"))
export const CategoryParamsSchema = resolver(type('string'))
export const ChannelParamsSchema = resolver(type('string'))
export const IdentityCookieParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const InitialChildCountParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 4'),
)
export const LangParamsSchema = resolver(type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"))
export const MixinParamsSchema = resolver(type("'live' | 'promotions'"))
export const PageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const PerPageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const PidParamsSchema = resolver(
  type('string')
    .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
)
export const QParamsSchema = resolver(type('string'))
export const RightsParamsSchema = resolver(type("'mobile' | 'tv' | 'web'"))
export const SortParamsSchema = resolver(type('string'))
export const SortDirectionParamsSchema = resolver(type("'asc' | 'desc'"))

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
}
