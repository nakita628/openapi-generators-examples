import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const MasterBrandSchema = v.pipe(
  v.strictObject({
    attribution: v.string(),
    id: v.string(),
    ident_id: v.optional(v.string()),
    titles: v.strictObject({ large: v.string(), medium: v.string(), small: v.string() }),
  }),
  v.metadata({ ref: 'master_brand' }),
)

export type MasterBrand = v.InferOutput<typeof MasterBrandSchema>

export const InteractionSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'interaction' }),
)

export type Interaction = v.InferOutput<typeof InteractionSchema>

export const EpisodeSchema = v.pipe(
  v.strictObject({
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
      v.picklist([
        'narrative',
        'sequential',
        'self-contained',
        'strand',
        'unclassified',
        'one-off',
      ]),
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
  }),
  v.metadata({ ref: 'episode' }),
)

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const ProgrammeSchema = v.pipe(
  v.strictObject({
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
      v.picklist([
        'narrative',
        'sequential',
        'self-contained',
        'strand',
        'unclassified',
        'one-off',
      ]),
    ),
    status: v.picklist(['available', 'unavailable']),
    synopses: v.partial(
      v.strictObject({ large: v.string(), medium: v.string(), small: v.string() }),
    ),
    title: v.string(),
    tleo_type: v.optional(v.picklist(['brand', 'series', 'episode'])),
    type: v.picklist(['programme', 'programme_large']),
  }),
  v.metadata({ ref: 'programme' }),
)

export type Programme = v.InferOutput<typeof ProgrammeSchema>

export const AddedSchema = v.pipe(
  v.strictObject({ programme: ProgrammeSchema, type: v.literal('added'), urn: v.string() }),
  v.metadata({ ref: 'added' }),
)

export type Added = v.InferOutput<typeof AddedSchema>

export const BroadcastSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'broadcast' }),
)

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

export const CategorySchema: v.GenericSchema<CategoryType> = v.pipe(
  v.strictObject({
    child_episode_count: v.optional(v.number()),
    child_programme_count: v.optional(v.number()),
    contextual_title: v.optional(v.string()),
    id: v.string(),
    kind: v.picklist(['genre', 'accessibility', 'national', 'childrens']),
    parent_category: v.optional(v.string()),
    sub_categories: v.optional(v.array(v.lazy(() => CategorySchema))),
    title: v.string(),
    type: v.literal('category'),
  }),
  v.metadata({ ref: 'category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ChannelSchema = v.pipe(
  v.strictObject({
    has_schedule: v.boolean(),
    id: v.string(),
    master_brand_id: v.string(),
    master_brand_title: v.string(),
    on_air: v.optional(v.boolean()),
    title: v.string(),
    type: v.literal('channel'),
  }),
  v.metadata({ ref: 'channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ClipSchema = v.pipe(
  v.strictObject({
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
    ),
  }),
  v.metadata({ ref: 'clip' }),
)

export type Clip = v.InferOutput<typeof ClipSchema>

export const GroupSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const IblSchema = v.pipe(v.any(), v.metadata({ ref: 'ibl' }))

export type Ibl = v.InferOutput<typeof IblSchema>

export const PromotionSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'promotion' }),
)

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const RegionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    kind: v.picklist(['regional', 'national']),
    short_id: v.string(),
    title: v.string(),
    type: v.literal('region'),
  }),
  v.metadata({ ref: 'region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const SearchGroupSchema = v.pipe(
  v.strictObject({ episode: EpisodeSchema, id: v.string(), type: v.literal('search_group') }),
  v.metadata({ ref: 'search_group' }),
)

export type SearchGroup = v.InferOutput<typeof SearchGroupSchema>

export const StoreVersionSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'store_version' }),
)

export type StoreVersion = v.InferOutput<typeof StoreVersionSchema>

export const TrailerSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    kind: v.picklist([
      'available_now',
      'watch_now',
      'coming_soon',
      'streaming_now_sounds',
      'other',
    ]),
    message: v.string(),
    title: v.string(),
    type: v.literal('trailer'),
    version_id: v.string(),
  }),
  v.metadata({ ref: 'trailer' }),
)

export type Trailer = v.InferOutput<typeof TrailerSchema>

export const UserRecommendationSchema = v.pipe(
  v.strictObject({
    algorithm: v.string(),
    episode: EpisodeSchema,
    type: v.literal('user_recommendation'),
  }),
  v.metadata({ ref: 'user_recommendation' }),
)

export type UserRecommendation = v.InferOutput<typeof UserRecommendationSchema>

export const VersionSchema = v.pipe(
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
  v.metadata({ ref: 'version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const WatchingSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'watching' }),
)

export type Watching = v.InferOutput<typeof WatchingSchema>

export const AvailabilityParamsSchema = resolver(
  v.optional(v.picklist(['all', 'available']), 'available'),
)
export const CategoryParamsSchema = resolver(v.string())
export const ChannelParamsSchema = resolver(v.string())
export const IdentityCookieParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const InitialChildCountParamsSchema = resolver(
  v.pipe(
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
)
export const LangParamsSchema = resolver(v.picklist(['en', 'cy', 'ga', 'gd', 'pi']))
export const MixinParamsSchema = resolver(v.union([v.literal('live'), v.literal('promotions')]))
export const PageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const PerPageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const PidParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
)
export const QParamsSchema = resolver(v.string())
export const RightsParamsSchema = resolver(v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'))
export const SortParamsSchema = resolver(v.string())
export const SortDirectionParamsSchema = resolver(v.picklist(['asc', 'desc']))

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
}
