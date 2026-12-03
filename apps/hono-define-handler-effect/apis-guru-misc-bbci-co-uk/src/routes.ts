import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MasterBrandSchema = Schema.StructWithRest(
  Schema.Struct({
    attribution: Schema.String,
    id: Schema.String,
    ident_id: Schema.optionalKey(Schema.String),
    titles: Schema.StructWithRest(
      Schema.Struct({ large: Schema.String, medium: Schema.String, small: Schema.String }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['large', 'medium', 'small'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['attribution', 'id', 'ident_id', 'titles'].includes(key)),
  ),
)

export type MasterBrand = Schema.Schema.Type<typeof MasterBrandSchema>

export const InteractionSchema = Schema.StructWithRest(
  Schema.Struct({
    interaction_points: Schema.StructWithRest(
      Schema.Struct({ show_from: Schema.Number, skip_to: Schema.Number }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['show_from', 'skip_to'].includes(key)),
      ),
    ),
    subtype: Schema.Union([
      Schema.String,
      Schema.Literals(['intro', 'recap', 'this-episode-preview', 'next-episode-teaser']),
    ]),
    title: Schema.StructWithRest(
      Schema.Struct({
        long: Schema.Union([
          Schema.String,
          Schema.Literals(['Skip intro', 'Skip recap', 'Skip preview']),
        ]),
        short: Schema.Union([Schema.String, Schema.Literal('Skip')]),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['long', 'short'].includes(key)),
      ),
    ),
    type: Schema.Union([Schema.String, Schema.Literal('skip')]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['interaction_points', 'subtype', 'title', 'type'].includes(key),
    ),
  ),
)

export type Interaction = Schema.Schema.Type<typeof InteractionSchema>

export const EpisodeSchema = Schema.StructWithRest(
  Schema.Struct({
    audio_described: Schema.Boolean,
    categories: Schema.Array(Schema.String),
    childrens: Schema.optionalKey(Schema.Boolean),
    editorial_subtitle: Schema.optionalKey(Schema.String),
    editorial_title: Schema.optionalKey(Schema.String),
    event_group_id: Schema.optionalKey(Schema.String),
    guidance: Schema.Boolean,
    has_credits: Schema.optionalKey(Schema.Boolean),
    id: Schema.String,
    images: Schema.StructWithRest(
      Schema.Struct({
        character_image: Schema.optionalKey(Schema.String),
        inherited_from: Schema.optionalKey(Schema.String),
        live: Schema.optionalKey(Schema.String),
        portrait: Schema.optionalKey(Schema.String),
        promotional: Schema.optionalKey(Schema.String),
        promotional_with_logo: Schema.optionalKey(Schema.String),
        standard: Schema.String,
        type: Schema.Literal('image'),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'character_image',
            'inherited_from',
            'live',
            'portrait',
            'promotional',
            'promotional_with_logo',
            'standard',
            'type',
          ].includes(key),
        ),
      ),
    ),
    labels: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          editorial: Schema.optionalKey(Schema.String),
          editorial_category: Schema.optionalKey(Schema.String),
          time: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['category', 'editorial', 'editorial_category', 'time'].includes(key),
          ),
        ),
      ),
    ),
    lexical_sort_letter: Schema.String,
    live: Schema.optionalKey(Schema.Boolean),
    live_subtitle: Schema.optionalKey(Schema.String),
    live_title: Schema.optionalKey(Schema.String),
    master_brand: MasterBrandSchema,
    next_broadcast: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({ channel_title: Schema.String, scheduled_start: Schema.String }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel_title', 'scheduled_start'].includes(key)),
        ),
      ),
    ),
    numeric_tleo_position: Schema.optionalKey(Schema.Number),
    original_title: Schema.optionalKey(Schema.String),
    parent_id: Schema.optionalKey(Schema.String),
    parent_position: Schema.optionalKey(Schema.Number),
    preview_id: Schema.optionalKey(Schema.String),
    programme_type: Schema.optionalKey(
      Schema.Literals([
        'narrative',
        'sequential',
        'self-contained',
        'strand',
        'unclassified',
        'one-off',
      ]),
    ),
    promoted: Schema.optionalKey(Schema.Boolean),
    related_links: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            kind: Schema.String,
            title: Schema.String,
            type: Schema.Literal('link'),
            url: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'kind', 'title', 'type', 'url'].includes(key)),
          ),
        ),
      ),
    ),
    release_date: Schema.optionalKey(Schema.String),
    release_date_time: Schema.optionalKey(Schema.String),
    requires_ab: Schema.optionalKey(
      Schema.Array(Schema.Literals(['u13', 'u16', 'u18', 'o18'])).check(
        Schema.isMinLength(1),
        Schema.isUnique(),
      ),
    ),
    requires_sign_in: Schema.Boolean,
    requires_tv_licence: Schema.optionalKey(Schema.Boolean),
    signed: Schema.Boolean,
    slice_id: Schema.optionalKey(Schema.String),
    slice_subtitle: Schema.optionalKey(Schema.String),
    status: Schema.Literals(['available', 'unavailable']),
    subtitle: Schema.optionalKey(Schema.String),
    synopses: Schema.StructWithRest(
      Schema.Struct({
        editorial: Schema.optionalKey(Schema.String),
        large: Schema.optionalKey(Schema.String),
        live: Schema.optionalKey(Schema.String),
        medium: Schema.optionalKey(Schema.String),
        preview: Schema.optionalKey(Schema.String),
        programme_small: Schema.optionalKey(Schema.String),
        small: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['editorial', 'large', 'live', 'medium', 'preview', 'programme_small', 'small'].includes(
            key,
          ),
        ),
      ),
    ),
    tests: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literal('active'),
          variants: Schema.Array(
            Schema.Struct({
              data: Schema.Struct({
                images: Schema.Struct({
                  standard: Schema.String,
                  type: Schema.Literals(['episode', 'episode_large']),
                }),
              }),
              id: Schema.String,
            }),
          ),
        }),
      ),
    ),
    title: Schema.String,
    tleo_id: Schema.String,
    tleo_type: Schema.Literals(['episode', 'brand', 'series']),
    type: Schema.Literals(['episode', 'episode_large']),
    versions: Schema.Array(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            availability: Schema.StructWithRest(
              Schema.Struct({
                accurate_start: Schema.optionalKey(Schema.String),
                end: Schema.optionalKey(Schema.String),
                remaining: Schema.optionalKey(
                  Schema.StructWithRest(Schema.Struct({ text: Schema.String }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['text'].includes(key)),
                    ),
                  ),
                ),
                start: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['accurate_start', 'end', 'remaining', 'start'].includes(key),
                ),
              ),
            ),
            credits_start: Schema.optionalKey(Schema.Number),
            download: Schema.Boolean,
            duration: Schema.StructWithRest(
              Schema.Struct({ text: Schema.String, value: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['text', 'value'].includes(key)),
              ),
            ),
            events: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String,
                      offset: Schema.Number.check(Schema.isInt()),
                      system: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['name', 'offset', 'system'].includes(key)),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String,
                      system: Schema.String,
                      time: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['name', 'system', 'time'].includes(key)),
                    ),
                  ),
                ]),
              ),
            ),
            first_broadcast: Schema.optionalKey(Schema.String),
            first_broadcast_date_time: Schema.optionalKey(Schema.String),
            guidance: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  text: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        large: Schema.optionalKey(Schema.String),
                        medium: Schema.optionalKey(Schema.String),
                        small: Schema.optionalKey(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['large', 'medium', 'small'].includes(key),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'text'].includes(key)),
                ),
              ),
            ),
            hd: Schema.Boolean,
            id: Schema.String,
            interactions: Schema.optionalKey(Schema.Array(InteractionSchema)),
            kind: Schema.Literals([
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
            rrc: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  description: Schema.StructWithRest(
                    Schema.Struct({ large: Schema.String, small: Schema.String }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['large', 'small'].includes(key)),
                    ),
                  ),
                  url: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['description', 'url'].includes(key)),
                ),
              ),
            ),
            service_id: Schema.optionalKey(Schema.String),
            type: Schema.Literals(['version', 'version_large']),
            uhd: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'availability',
                'credits_start',
                'download',
                'duration',
                'events',
                'first_broadcast',
                'first_broadcast_date_time',
                'guidance',
                'hd',
                'id',
                'interactions',
                'kind',
                'rrc',
                'service_id',
                'type',
                'uhd',
              ].includes(key),
            ),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            download: Schema.Boolean,
            duration: Schema.StructWithRest(
              Schema.Struct({ text: Schema.String, value: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['text', 'value'].includes(key)),
              ),
            ),
            guidance: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  text: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        large: Schema.optionalKey(Schema.String),
                        medium: Schema.optionalKey(Schema.String),
                        small: Schema.optionalKey(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['large', 'medium', 'small'].includes(key),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'text'].includes(key)),
                ),
              ),
            ),
            hd: Schema.Boolean,
            id: Schema.String,
            kind: Schema.String,
            store_id: Schema.String,
            store_profile: Schema.String,
            store_session: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ceiling: Schema.optionalKey(Schema.Number),
                  stats: Schema.Struct({
                    assetName: Schema.optionalKey(Schema.String),
                    contentType: Schema.optionalKey(Schema.String),
                    contentVariant: Schema.optionalKey(Schema.String),
                    episodeName: Schema.optionalKey(Schema.String),
                    parentPID: Schema.optionalKey(Schema.String),
                    parentPIDType: Schema.optionalKey(Schema.String),
                    productVariant: Schema.optionalKey(Schema.String),
                    viewerId: Schema.optionalKey(Schema.String),
                  }),
                  token: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['ceiling', 'stats', 'token'].includes(key)),
                ),
              ),
            ),
            type: Schema.Literal('store_version'),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'download',
                'duration',
                'guidance',
                'hd',
                'id',
                'kind',
                'store_id',
                'store_profile',
                'store_session',
                'type',
              ].includes(key),
            ),
          ),
        ),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'audio_described',
        'categories',
        'childrens',
        'editorial_subtitle',
        'editorial_title',
        'event_group_id',
        'guidance',
        'has_credits',
        'id',
        'images',
        'labels',
        'lexical_sort_letter',
        'live',
        'live_subtitle',
        'live_title',
        'master_brand',
        'next_broadcast',
        'numeric_tleo_position',
        'original_title',
        'parent_id',
        'parent_position',
        'preview_id',
        'programme_type',
        'promoted',
        'related_links',
        'release_date',
        'release_date_time',
        'requires_ab',
        'requires_sign_in',
        'requires_tv_licence',
        'signed',
        'slice_id',
        'slice_subtitle',
        'status',
        'subtitle',
        'synopses',
        'tests',
        'title',
        'tleo_id',
        'tleo_type',
        'type',
        'versions',
      ].includes(key),
    ),
  ),
)

export type Episode = Schema.Schema.Type<typeof EpisodeSchema>

export const ProgrammeSchema = Schema.StructWithRest(
  Schema.Struct({
    categories: Schema.Array(Schema.String),
    count: Schema.Number,
    id: Schema.String,
    images: Schema.StructWithRest(
      Schema.Struct({
        inherited_from: Schema.optionalKey(Schema.String),
        standard: Schema.String,
        type: Schema.Literal('image'),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['inherited_from', 'standard', 'type'].includes(key)),
      ),
    ),
    initial_children: Schema.Array(EpisodeSchema),
    labels: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ category: Schema.optionalKey(Schema.String) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['category'].includes(key))),
      ),
    ),
    lexical_sort_letter: Schema.String,
    master_brand: MasterBrandSchema,
    programme_type: Schema.optionalKey(
      Schema.Literals([
        'narrative',
        'sequential',
        'self-contained',
        'strand',
        'unclassified',
        'one-off',
      ]),
    ),
    status: Schema.Literals(['available', 'unavailable']),
    synopses: Schema.StructWithRest(
      Schema.Struct({
        large: Schema.optionalKey(Schema.String),
        medium: Schema.optionalKey(Schema.String),
        small: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['large', 'medium', 'small'].includes(key)),
      ),
    ),
    title: Schema.String,
    tleo_type: Schema.optionalKey(Schema.Literals(['brand', 'series', 'episode'])),
    type: Schema.Literals(['programme', 'programme_large']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'categories',
        'count',
        'id',
        'images',
        'initial_children',
        'labels',
        'lexical_sort_letter',
        'master_brand',
        'programme_type',
        'status',
        'synopses',
        'title',
        'tleo_type',
        'type',
      ].includes(key),
    ),
  ),
)

export type Programme = Schema.Schema.Type<typeof ProgrammeSchema>

export const AddedSchema = Schema.StructWithRest(
  Schema.Struct({ programme: ProgrammeSchema, type: Schema.Literal('added'), urn: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['programme', 'type', 'urn'].includes(key)),
  ),
)

export type Added = Schema.Schema.Type<typeof AddedSchema>

export const BroadcastSchema = Schema.StructWithRest(
  Schema.Struct({
    available_on_hd_service: Schema.optionalKey(Schema.NullOr(Schema.String)),
    blanked: Schema.Boolean,
    channel_title: Schema.optionalKey(Schema.String),
    duration: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ text: Schema.String, value: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['text', 'value'].includes(key)),
        ),
      ),
    ),
    episode: EpisodeSchema,
    episode_id: Schema.String,
    events: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({ name: Schema.String, system: Schema.String, time: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'system', 'time'].includes(key)),
          ),
        ),
      ),
    ),
    id: Schema.String,
    repeat: Schema.Boolean,
    scheduled_end: Schema.String,
    scheduled_start: Schema.String,
    service_id: Schema.String,
    transmission_end: Schema.optionalKey(Schema.String),
    transmission_start: Schema.optionalKey(Schema.String),
    type: Schema.Literal('broadcast'),
    version_id: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'available_on_hd_service',
        'blanked',
        'channel_title',
        'duration',
        'episode',
        'episode_id',
        'events',
        'id',
        'repeat',
        'scheduled_end',
        'scheduled_start',
        'service_id',
        'transmission_end',
        'transmission_start',
        'type',
        'version_id',
      ].includes(key),
    ),
  ),
)

export type Broadcast = Schema.Schema.Type<typeof BroadcastSchema>

type CategoryType = {
  child_episode_count?: number
  child_programme_count?: number
  contextual_title?: string
  id: string
  kind: 'genre' | 'accessibility' | 'national' | 'childrens'
  parent_category?: string
  sub_categories?: readonly CategoryType[]
  title: string
  type: 'category'
}

export const CategorySchema: Schema.Codec<CategoryType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    child_episode_count: Schema.optionalKey(Schema.Number),
    child_programme_count: Schema.optionalKey(Schema.Number),
    contextual_title: Schema.optionalKey(Schema.String),
    id: Schema.String,
    kind: Schema.Literals(['genre', 'accessibility', 'national', 'childrens']),
    parent_category: Schema.optionalKey(Schema.String),
    sub_categories: Schema.optionalKey(Schema.Array(Schema.suspend(() => CategorySchema))),
    title: Schema.String,
    type: Schema.Literal('category'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'child_episode_count',
        'child_programme_count',
        'contextual_title',
        'id',
        'kind',
        'parent_category',
        'sub_categories',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ChannelSchema = Schema.StructWithRest(
  Schema.Struct({
    has_schedule: Schema.Boolean,
    id: Schema.String,
    master_brand_id: Schema.String,
    master_brand_title: Schema.String,
    on_air: Schema.optionalKey(Schema.Boolean),
    title: Schema.String,
    type: Schema.Literal('channel'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'has_schedule',
        'id',
        'master_brand_id',
        'master_brand_title',
        'on_air',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ClipSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    images: Schema.StructWithRest(
      Schema.Struct({
        inherited_from: Schema.optionalKey(Schema.String),
        standard: Schema.String,
        type: Schema.Literal('image'),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['inherited_from', 'standard', 'type'].includes(key)),
      ),
    ),
    labels: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          editorial: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['category', 'editorial'].includes(key)),
        ),
      ),
    ),
    master_brand: MasterBrandSchema,
    onward_journey: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literal('episode')),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'type'].includes(key)),
        ),
      ),
    ),
    promotion_type: Schema.optionalKey(Schema.Literals(['available_now', 'coming_soon'])),
    synopses: Schema.StructWithRest(
      Schema.Struct({
        editorial: Schema.optionalKey(Schema.String),
        large: Schema.optionalKey(Schema.String),
        medium: Schema.optionalKey(Schema.String),
        small: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['editorial', 'large', 'medium', 'small'].includes(key)),
      ),
    ),
    title: Schema.String,
    tleo_id: Schema.String,
    tleo_type: Schema.optionalKey(Schema.Literals(['episode', 'brand', 'series'])),
    type: Schema.Literal('clip'),
    versions: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          availability: Schema.StructWithRest(
            Schema.Struct({
              accurate_start: Schema.optionalKey(Schema.String),
              end: Schema.optionalKey(Schema.String),
              remaining: Schema.optionalKey(
                Schema.StructWithRest(Schema.Struct({ text: Schema.String }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['text'].includes(key)),
                  ),
                ),
              ),
              start: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['accurate_start', 'end', 'remaining', 'start'].includes(key),
              ),
            ),
          ),
          credits_start: Schema.optionalKey(Schema.Number),
          download: Schema.Boolean,
          duration: Schema.StructWithRest(
            Schema.Struct({ text: Schema.String, value: Schema.String }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['text', 'value'].includes(key)),
            ),
          ),
          events: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String,
                    offset: Schema.Number.check(Schema.isInt()),
                    system: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['name', 'offset', 'system'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String,
                    system: Schema.String,
                    time: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['name', 'system', 'time'].includes(key)),
                  ),
                ),
              ]),
            ),
          ),
          first_broadcast: Schema.optionalKey(Schema.String),
          first_broadcast_date_time: Schema.optionalKey(Schema.String),
          guidance: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                text: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      large: Schema.optionalKey(Schema.String),
                      medium: Schema.optionalKey(Schema.String),
                      small: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['large', 'medium', 'small'].includes(key)),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'text'].includes(key)),
              ),
            ),
          ),
          hd: Schema.Boolean,
          id: Schema.String,
          interactions: Schema.optionalKey(Schema.Array(InteractionSchema)),
          kind: Schema.Literals([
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
          rrc: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.StructWithRest(
                  Schema.Struct({ large: Schema.String, small: Schema.String }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['large', 'small'].includes(key)),
                  ),
                ),
                url: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['description', 'url'].includes(key)),
              ),
            ),
          ),
          service_id: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['version', 'version_large']),
          uhd: Schema.Boolean,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'availability',
              'credits_start',
              'download',
              'duration',
              'events',
              'first_broadcast',
              'first_broadcast_date_time',
              'guidance',
              'hd',
              'id',
              'interactions',
              'kind',
              'rrc',
              'service_id',
              'type',
              'uhd',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'images',
        'labels',
        'master_brand',
        'onward_journey',
        'promotion_type',
        'synopses',
        'title',
        'tleo_id',
        'tleo_type',
        'type',
        'versions',
      ].includes(key),
    ),
  ),
)

export type Clip = Schema.Schema.Type<typeof ClipSchema>

export const GroupSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number),
    episode_sort_direction: Schema.optionalKey(Schema.String),
    group_type: Schema.optionalKey(Schema.Literals(['tleo', 'curated', 'automated', 'event'])),
    id: Schema.String,
    images: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          standard: Schema.String,
          type: Schema.Literal('image'),
          vertical: Schema.String,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['standard', 'type', 'vertical'].includes(key)),
        ),
      ),
    ),
    initial_children: Schema.optionalKey(
      Schema.Array(Schema.Union([EpisodeSchema, BroadcastSchema])),
    ),
    master_brand: Schema.optionalKey(MasterBrandSchema),
    related_links: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({ kind: Schema.String, title: Schema.String, url: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['kind', 'title', 'url'].includes(key)),
          ),
        ),
      ),
    ),
    short_title: Schema.optionalKey(Schema.String),
    stacked: Schema.optionalKey(Schema.Boolean),
    synopses: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          large: Schema.optionalKey(Schema.String),
          medium: Schema.optionalKey(Schema.String),
          small: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['large', 'medium', 'small'].includes(key)),
        ),
      ),
    ),
    title: Schema.optionalKey(Schema.String),
    type: Schema.Literals(['group', 'group_large']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'count',
        'episode_sort_direction',
        'group_type',
        'id',
        'images',
        'initial_children',
        'master_brand',
        'related_links',
        'short_title',
        'stacked',
        'synopses',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const IblSchema = Schema.Unknown

export type Ibl = Schema.Schema.Type<typeof IblSchema>

export const PromotionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    images: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          inherited_from: Schema.optionalKey(Schema.String),
          standard: Schema.String,
          type: Schema.Literal('image'),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['inherited_from', 'standard', 'type'].includes(key)),
        ),
      ),
    ),
    labels: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ promotion: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['promotion'].includes(key)),
        ),
      ),
    ),
    subtitle: Schema.optionalKey(Schema.String),
    synopses: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          large: Schema.optionalKey(Schema.String),
          medium: Schema.optionalKey(Schema.String),
          small: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['large', 'medium', 'small'].includes(key)),
        ),
      ),
    ),
    title: Schema.optionalKey(Schema.String),
    type: Schema.Literal('promotion'),
    url: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'images', 'labels', 'subtitle', 'synopses', 'title', 'type', 'url'].includes(key),
    ),
  ),
)

export type Promotion = Schema.Schema.Type<typeof PromotionSchema>

export const RegionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    kind: Schema.Literals(['regional', 'national']),
    short_id: Schema.String,
    title: Schema.String,
    type: Schema.Literal('region'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'kind', 'short_id', 'title', 'type'].includes(key)),
  ),
)

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const SearchGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    episode: EpisodeSchema,
    id: Schema.String,
    type: Schema.Literal('search_group'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['episode', 'id', 'type'].includes(key)),
  ),
)

export type SearchGroup = Schema.Schema.Type<typeof SearchGroupSchema>

export const StoreVersionSchema = Schema.StructWithRest(
  Schema.Struct({
    download: Schema.Boolean,
    duration: Schema.StructWithRest(Schema.Struct({ text: Schema.String, value: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['text', 'value'].includes(key)),
      ),
    ),
    guidance: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String,
          text: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                large: Schema.optionalKey(Schema.String),
                medium: Schema.optionalKey(Schema.String),
                small: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['large', 'medium', 'small'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'text'].includes(key)),
        ),
      ),
    ),
    hd: Schema.Boolean,
    id: Schema.String,
    kind: Schema.String,
    store_id: Schema.String,
    store_profile: Schema.String,
    store_session: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          ceiling: Schema.optionalKey(Schema.Number),
          stats: Schema.Struct({
            assetName: Schema.optionalKey(Schema.String),
            contentType: Schema.optionalKey(Schema.String),
            contentVariant: Schema.optionalKey(Schema.String),
            episodeName: Schema.optionalKey(Schema.String),
            parentPID: Schema.optionalKey(Schema.String),
            parentPIDType: Schema.optionalKey(Schema.String),
            productVariant: Schema.optionalKey(Schema.String),
            viewerId: Schema.optionalKey(Schema.String),
          }),
          token: Schema.String,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ceiling', 'stats', 'token'].includes(key)),
        ),
      ),
    ),
    type: Schema.Literal('store_version'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'download',
        'duration',
        'guidance',
        'hd',
        'id',
        'kind',
        'store_id',
        'store_profile',
        'store_session',
        'type',
      ].includes(key),
    ),
  ),
)

export type StoreVersion = Schema.Schema.Type<typeof StoreVersionSchema>

export const TrailerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    kind: Schema.Literals([
      'available_now',
      'watch_now',
      'coming_soon',
      'streaming_now_sounds',
      'other',
    ]),
    message: Schema.String,
    title: Schema.String,
    type: Schema.Literal('trailer'),
    version_id: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'kind', 'message', 'title', 'type', 'version_id'].includes(key),
    ),
  ),
)

export type Trailer = Schema.Schema.Type<typeof TrailerSchema>

export const UserRecommendationSchema = Schema.StructWithRest(
  Schema.Struct({
    algorithm: Schema.String,
    episode: EpisodeSchema,
    type: Schema.Literal('user_recommendation'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['algorithm', 'episode', 'type'].includes(key)),
  ),
)

export type UserRecommendation = Schema.Schema.Type<typeof UserRecommendationSchema>

export const VersionSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.StructWithRest(
      Schema.Struct({
        accurate_start: Schema.optionalKey(Schema.String),
        end: Schema.optionalKey(Schema.String),
        remaining: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ text: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))),
          ),
        ),
        start: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['accurate_start', 'end', 'remaining', 'start'].includes(key),
        ),
      ),
    ),
    credits_start: Schema.optionalKey(Schema.Number),
    download: Schema.Boolean,
    duration: Schema.StructWithRest(Schema.Struct({ text: Schema.String, value: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['text', 'value'].includes(key)),
      ),
    ),
    events: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              name: Schema.String,
              offset: Schema.Number.check(Schema.isInt()),
              system: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['name', 'offset', 'system'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({ name: Schema.String, system: Schema.String, time: Schema.String }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['name', 'system', 'time'].includes(key)),
            ),
          ),
        ]),
      ),
    ),
    first_broadcast: Schema.optionalKey(Schema.String),
    first_broadcast_date_time: Schema.optionalKey(Schema.String),
    guidance: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String,
          text: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                large: Schema.optionalKey(Schema.String),
                medium: Schema.optionalKey(Schema.String),
                small: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['large', 'medium', 'small'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'text'].includes(key)),
        ),
      ),
    ),
    hd: Schema.Boolean,
    id: Schema.String,
    interactions: Schema.optionalKey(Schema.Array(InteractionSchema)),
    kind: Schema.Literals([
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
    rrc: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.StructWithRest(
            Schema.Struct({ large: Schema.String, small: Schema.String }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['large', 'small'].includes(key)),
            ),
          ),
          url: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['description', 'url'].includes(key)),
        ),
      ),
    ),
    service_id: Schema.optionalKey(Schema.String),
    type: Schema.Literals(['version', 'version_large']),
    uhd: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availability',
        'credits_start',
        'download',
        'duration',
        'events',
        'first_broadcast',
        'first_broadcast_date_time',
        'guidance',
        'hd',
        'id',
        'interactions',
        'kind',
        'rrc',
        'service_id',
        'type',
        'uhd',
      ].includes(key),
    ),
  ),
)

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const WatchingSchema = Schema.StructWithRest(
  Schema.Struct({
    episode: EpisodeSchema,
    has_next: Schema.Boolean,
    offset: Schema.optionalKey(Schema.Number),
    programme: ProgrammeSchema,
    progress: Schema.optionalKey(Schema.Number),
    remaining: Schema.optionalKey(Schema.Number),
    status: Schema.optionalKey(Schema.Literals(['current', 'next', 'ended'])),
    type: Schema.Literal('watching'),
    urn: Schema.String,
    version: VersionSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'episode',
        'has_next',
        'offset',
        'programme',
        'progress',
        'remaining',
        'status',
        'type',
        'urn',
        'version',
      ].includes(key),
    ),
  ),
)

export type Watching = Schema.Schema.Type<typeof WatchingSchema>

export const AvailabilityParamsSchema = Schema.Literals(['all', 'available']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('available')),
)
export const CategoryParamsSchema = Schema.String
export const ChannelParamsSchema = Schema.String
export const IdentityCookieParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const InitialChildCountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(4)))
export const LangParamsSchema = Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi'])
export const MixinParamsSchema = Schema.Union([
  Schema.Literal('live'),
  Schema.Literal('promotions'),
])
export const PageParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
)
export const PerPageParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
)
export const PidParamsSchema = Schema.String.check(
  Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
  Schema.makeFilter((input) => [...input].length >= 8, {
    expected: 'a string of at least 8 characters',
  }),
)
export const QParamsSchema = Schema.String
export const RightsParamsSchema = Schema.Literals(['mobile', 'tv', 'web']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('web')),
)
export const SortParamsSchema = Schema.String
export const SortDirectionParamsSchema = Schema.Literals(['asc', 'desc'])

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
}

export const getAtozLetterProgrammesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ letter: Schema.String.check(Schema.isPattern(/[a-z](0-9)/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
      sort: Schema.Literal('title'),
      sort_direction: Schema.Literals(['asc', 'desc']),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']) }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']) }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getCategoriesCategoryEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['recent', 'popular'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getCategoriesCategoryHighlightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      mixin: Schema.optionalKey(
        Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getCategoriesCategoryProgrammesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getChannelsChannelBroadcastsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      mixin: Schema.optionalKey(
        Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      from: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getChannelsChannelHighlightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      live: Schema.optionalKey(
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
      mixin: Schema.optionalKey(
        Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getChannelsChannelProgrammesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getChannelsChannelScheduleDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String, date: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getClipsPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getEpisodesPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      mixin: Schema.optionalKey(
        Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getEpisodesPidNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getEpisodesPidPostrollsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getEpisodesPidPrerollsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getEpisodesPidRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getGroupsPopularEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
      sort: Schema.String,
      sort_direction: Schema.Literals(['asc', 'desc']),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      mixin: Schema.optionalKey(
        Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getGroupsPidEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
      sort: Schema.String,
      sort_direction: Schema.Literals(['asc', 'desc']),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      mixin: Schema.optionalKey(
        Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getHomeHighlightsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      mixin: Schema.optionalKey(
        Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getProgrammesPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getProgrammesPidEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.String.check(
        Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
      initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getRegionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']) }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getSchemaIblJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getSearchSuggestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      availability: Schema.Literals(['all', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('available')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getStatusHandler = defineHandler({ response: Schema.toStandardSchemaV1(IblSchema) })

export const getUserPurchasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      identity_cookie: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getUserRecommendationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      identity_cookie: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})

export const getUserWatchingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      identity_cookie: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IblSchema),
})
