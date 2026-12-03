import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const MasterBrandSchema = type({
  attribution: 'string',
  id: 'string',
  'ident_id?': 'string',
  titles: type({ large: 'string', medium: 'string', small: 'string', '+': 'reject' }),
  '+': 'reject',
})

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
})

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
})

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
})

export type Programme = typeof ProgrammeSchema.infer

export const AddedSchema = type({
  programme: ProgrammeSchema,
  type: "'added'",
  urn: 'string',
  '+': 'reject',
})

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
})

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
}).export().CategorySchema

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
})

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
})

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
})

export type Group = typeof GroupSchema.infer

export const IblSchema = type('unknown')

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
})

export type Promotion = typeof PromotionSchema.infer

export const RegionSchema = type({
  id: 'string',
  kind: "'regional' | 'national'",
  short_id: 'string',
  title: 'string',
  type: "'region'",
  '+': 'reject',
})

export type Region = typeof RegionSchema.infer

export const SearchGroupSchema = type({
  episode: EpisodeSchema,
  id: 'string',
  type: "'search_group'",
  '+': 'reject',
})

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
})

export type StoreVersion = typeof StoreVersionSchema.infer

export const TrailerSchema = type({
  id: 'string',
  kind: "'available_now' | 'watch_now' | 'coming_soon' | 'streaming_now_sounds' | 'other'",
  message: 'string',
  title: 'string',
  type: "'trailer'",
  version_id: 'string',
  '+': 'reject',
})

export type Trailer = typeof TrailerSchema.infer

export const UserRecommendationSchema = type({
  algorithm: 'string',
  episode: EpisodeSchema,
  type: "'user_recommendation'",
  '+': 'reject',
})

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
})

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
})

export type Watching = typeof WatchingSchema.infer

export const AvailabilityParamsSchema = type("'all' | 'available'")
export const CategoryParamsSchema = type('string')
export const ChannelParamsSchema = type('string')
export const IdentityCookieParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const InitialChildCountParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 4')
export const LangParamsSchema = type("'en' | 'cy' | 'ga' | 'gd' | 'pi'")
export const MixinParamsSchema = type("'live' | 'promotions'")
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const PerPageParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const PidParamsSchema = type('string')
  .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
export const QParamsSchema = type('string')
export const RightsParamsSchema = type("'mobile' | 'tv' | 'web'")
export const SortParamsSchema = type('string')
export const SortDirectionParamsSchema = type("'asc' | 'desc'")

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
}

export const getAtozLetterProgrammesHandler = defineHandler({
  param: { '~standard': type({ letter: type('string').and(/[a-z](0-9)/) })['~standard'] },
  query: {
    '~standard': type({
      rights: "'mobile' | 'tv' | 'web'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      sort: "'title'",
      sort_direction: "'asc' | 'desc'",
      availability: "'all' | 'available'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getCategoriesHandler = defineHandler({
  query: { '~standard': type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })['~standard'] },
  response: { '~standard': IblSchema['~standard'] },
})

export const getCategoriesCategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
  query: { '~standard': type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })['~standard'] },
  response: { '~standard': IblSchema['~standard'] },
})

export const getCategoriesCategoryEpisodesHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'recent' | 'popular'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getCategoriesCategoryHighlightsHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getCategoriesCategoryProgrammesHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getChannelsHandler = defineHandler({
  query: {
    '~standard': type({ 'region?': 'string', lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })[
      '~standard'
    ],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getChannelsChannelBroadcastsHandler = defineHandler({
  param: { '~standard': type({ channel: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'from?': 'string',
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getChannelsChannelHighlightsHandler = defineHandler({
  param: { '~standard': type({ channel: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      'live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mixin?': "'live' | 'promotions'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getChannelsChannelProgrammesHandler = defineHandler({
  param: { '~standard': type({ channel: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getChannelsChannelScheduleDateHandler = defineHandler({
  param: { '~standard': type({ channel: 'string', date: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getClipsPidHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" })[
      '~standard'
    ],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getEpisodesPidHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getEpisodesPidNextHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" })[
      '~standard'
    ],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getEpisodesPidPostrollsHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" })[
      '~standard'
    ],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getEpisodesPidPrerollsHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" })[
      '~standard'
    ],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getEpisodesPidRecommendationsHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getGroupsPopularEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      rights: "'mobile' | 'tv' | 'web'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      sort: 'string',
      sort_direction: "'asc' | 'desc'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getGroupsPidEpisodesHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      rights: "'mobile' | 'tv' | 'web'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      sort: 'string',
      sort_direction: "'asc' | 'desc'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getHomeHighlightsHandler = defineHandler({
  query: {
    '~standard': type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getProgrammesPidHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getProgrammesPidEpisodesHandler = defineHandler({
  param: {
    '~standard': type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getRegionsHandler = defineHandler({
  query: { '~standard': type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })['~standard'] },
  response: { '~standard': IblSchema['~standard'] },
})

export const getSchemaIblJsonHandler = defineHandler({
  response: { '~standard': IblSchema['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getSearchSuggestHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getStatusHandler = defineHandler({ response: { '~standard': IblSchema['~standard'] } })

export const getUserPurchasesHandler = defineHandler({
  query: {
    '~standard': type({
      identity_cookie: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getUserRecommendationsHandler = defineHandler({
  query: {
    '~standard': type({
      identity_cookie: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})

export const getUserWatchingHandler = defineHandler({
  query: {
    '~standard': type({
      identity_cookie: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': IblSchema['~standard'] },
})
