import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const MasterBrandSchema = Type.Object(
  {
    attribution: Type.String(),
    id: Type.String(),
    ident_id: Type.Optional(Type.String()),
    titles: Type.Object(
      { large: Type.String(), medium: Type.String(), small: Type.String() },
      { additionalProperties: false },
    ),
  },
  { ref: 'master_brand', additionalProperties: false },
)

export type MasterBrand = Static<typeof MasterBrandSchema>

export const InteractionSchema = Type.Object(
  {
    interaction_points: Type.Object(
      { show_from: Type.Number(), skip_to: Type.Number() },
      { additionalProperties: false },
    ),
    subtype: Type.Union([
      Type.String(),
      Type.Union([
        Type.Literal('intro'),
        Type.Literal('recap'),
        Type.Literal('this-episode-preview'),
        Type.Literal('next-episode-teaser'),
      ]),
    ]),
    title: Type.Object(
      {
        long: Type.Union([
          Type.String(),
          Type.Union([
            Type.Literal('Skip intro'),
            Type.Literal('Skip recap'),
            Type.Literal('Skip preview'),
          ]),
        ]),
        short: Type.Union([Type.String(), Type.Literal('Skip')]),
      },
      { additionalProperties: false },
    ),
    type: Type.Union([Type.String(), Type.Literal('skip')]),
  },
  { ref: 'interaction', additionalProperties: false },
)

export type Interaction = Static<typeof InteractionSchema>

export const EpisodeSchema = Type.Object(
  {
    audio_described: Type.Boolean(),
    categories: Type.Array(Type.String()),
    childrens: Type.Optional(Type.Boolean()),
    editorial_subtitle: Type.Optional(Type.String()),
    editorial_title: Type.Optional(Type.String()),
    event_group_id: Type.Optional(Type.String()),
    guidance: Type.Boolean(),
    has_credits: Type.Optional(Type.Boolean()),
    id: Type.String(),
    images: Type.Object(
      {
        character_image: Type.Optional(Type.String()),
        inherited_from: Type.Optional(Type.String()),
        live: Type.Optional(Type.String()),
        portrait: Type.Optional(Type.String()),
        promotional: Type.Optional(Type.String()),
        promotional_with_logo: Type.Optional(Type.String()),
        standard: Type.String(),
        type: Type.Literal('image'),
      },
      { additionalProperties: false },
    ),
    labels: Type.Optional(
      Type.Object(
        {
          category: Type.Optional(Type.String()),
          editorial: Type.Optional(Type.String()),
          editorial_category: Type.Optional(Type.String()),
          time: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    lexical_sort_letter: Type.String(),
    live: Type.Optional(Type.Boolean()),
    live_subtitle: Type.Optional(Type.String()),
    live_title: Type.Optional(Type.String()),
    master_brand: MasterBrandSchema,
    next_broadcast: Type.Optional(
      Type.Object(
        { channel_title: Type.String(), scheduled_start: Type.String() },
        { additionalProperties: false },
      ),
    ),
    numeric_tleo_position: Type.Optional(Type.Number()),
    original_title: Type.Optional(Type.String()),
    parent_id: Type.Optional(Type.String()),
    parent_position: Type.Optional(Type.Number()),
    preview_id: Type.Optional(Type.String()),
    programme_type: Type.Optional(
      Type.Union([
        Type.Literal('narrative'),
        Type.Literal('sequential'),
        Type.Literal('self-contained'),
        Type.Literal('strand'),
        Type.Literal('unclassified'),
        Type.Literal('one-off'),
      ]),
    ),
    promoted: Type.Optional(Type.Boolean()),
    related_links: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String(),
            kind: Type.String(),
            title: Type.String(),
            type: Type.Literal('link'),
            url: Type.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    release_date: Type.Optional(Type.String()),
    release_date_time: Type.Optional(Type.String()),
    requires_ab: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('u13'),
          Type.Literal('u16'),
          Type.Literal('u18'),
          Type.Literal('o18'),
        ]),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    requires_sign_in: Type.Boolean(),
    requires_tv_licence: Type.Optional(Type.Boolean()),
    signed: Type.Boolean(),
    slice_id: Type.Optional(Type.String()),
    slice_subtitle: Type.Optional(Type.String()),
    status: Type.Union([Type.Literal('available'), Type.Literal('unavailable')]),
    subtitle: Type.Optional(Type.String()),
    synopses: Type.Object(
      {
        editorial: Type.Optional(Type.String()),
        large: Type.Optional(Type.String()),
        live: Type.Optional(Type.String()),
        medium: Type.Optional(Type.String()),
        preview: Type.Optional(Type.String()),
        programme_small: Type.Optional(Type.String()),
        small: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
    tests: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          status: Type.Literal('active'),
          variants: Type.Array(
            Type.Object({
              data: Type.Object({
                images: Type.Object({
                  standard: Type.String(),
                  type: Type.Union([Type.Literal('episode'), Type.Literal('episode_large')]),
                }),
              }),
              id: Type.String(),
            }),
          ),
        }),
      ),
    ),
    title: Type.String(),
    tleo_id: Type.String(),
    tleo_type: Type.Union([Type.Literal('episode'), Type.Literal('brand'), Type.Literal('series')]),
    type: Type.Union([Type.Literal('episode'), Type.Literal('episode_large')]),
    versions: Type.Array(
      Type.Union([
        Type.Object(
          {
            availability: Type.Object(
              {
                accurate_start: Type.Optional(Type.String()),
                end: Type.Optional(Type.String()),
                remaining: Type.Optional(
                  Type.Object({ text: Type.String() }, { additionalProperties: false }),
                ),
                start: Type.String(),
              },
              { additionalProperties: false },
            ),
            credits_start: Type.Optional(Type.Number()),
            download: Type.Boolean(),
            duration: Type.Object(
              { text: Type.String(), value: Type.String() },
              { additionalProperties: false },
            ),
            events: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Object(
                    { name: Type.String(), offset: Type.Integer(), system: Type.String() },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    { name: Type.String(), system: Type.String(), time: Type.String() },
                    { additionalProperties: false },
                  ),
                ]),
              ),
            ),
            first_broadcast: Type.Optional(Type.String()),
            first_broadcast_date_time: Type.Optional(Type.String()),
            guidance: Type.Optional(
              Type.Object(
                {
                  id: Type.String(),
                  text: Type.Optional(
                    Type.Object(
                      {
                        large: Type.Optional(Type.String()),
                        medium: Type.Optional(Type.String()),
                        small: Type.Optional(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            hd: Type.Boolean(),
            id: Type.String(),
            interactions: Type.Optional(Type.Array(InteractionSchema)),
            kind: Type.Union([
              Type.Literal('legal'),
              Type.Literal('editorial'),
              Type.Literal('technical-replacement'),
              Type.Literal('original'),
              Type.Literal('iplayer-version'),
              Type.Literal('lengthened'),
              Type.Literal('shortened'),
              Type.Literal('pre-watershed'),
              Type.Literal('post-watershed'),
              Type.Literal('warnings-higher'),
              Type.Literal('warnings-lower'),
              Type.Literal('warnings-none'),
              Type.Literal('duplication'),
              Type.Literal('open-subtitled'),
              Type.Literal('other'),
              Type.Literal('audio-described'),
              Type.Literal('signed'),
              Type.Literal('webcast'),
              Type.Literal('simulcast'),
            ]),
            rrc: Type.Optional(
              Type.Object(
                {
                  description: Type.Object(
                    { large: Type.String(), small: Type.String() },
                    { additionalProperties: false },
                  ),
                  url: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
            ),
            service_id: Type.Optional(Type.String()),
            type: Type.Union([Type.Literal('version'), Type.Literal('version_large')]),
            uhd: Type.Boolean(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            download: Type.Boolean(),
            duration: Type.Object(
              { text: Type.String(), value: Type.String() },
              { additionalProperties: false },
            ),
            guidance: Type.Optional(
              Type.Object(
                {
                  id: Type.String(),
                  text: Type.Optional(
                    Type.Object(
                      {
                        large: Type.Optional(Type.String()),
                        medium: Type.Optional(Type.String()),
                        small: Type.Optional(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            hd: Type.Boolean(),
            id: Type.String(),
            kind: Type.String(),
            store_id: Type.String(),
            store_profile: Type.String(),
            store_session: Type.Optional(
              Type.Object(
                {
                  ceiling: Type.Optional(Type.Number()),
                  stats: Type.Object({
                    assetName: Type.Optional(Type.String()),
                    contentType: Type.Optional(Type.String()),
                    contentVariant: Type.Optional(Type.String()),
                    episodeName: Type.Optional(Type.String()),
                    parentPID: Type.Optional(Type.String()),
                    parentPIDType: Type.Optional(Type.String()),
                    productVariant: Type.Optional(Type.String()),
                    viewerId: Type.Optional(Type.String()),
                  }),
                  token: Type.String(),
                },
                { additionalProperties: false },
              ),
            ),
            type: Type.Literal('store_version'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { ref: 'episode', additionalProperties: false },
)

export type Episode = Static<typeof EpisodeSchema>

export const ProgrammeSchema = Type.Object(
  {
    categories: Type.Array(Type.String()),
    count: Type.Number(),
    id: Type.String(),
    images: Type.Object(
      {
        inherited_from: Type.Optional(Type.String()),
        standard: Type.String(),
        type: Type.Literal('image'),
      },
      { additionalProperties: false },
    ),
    initial_children: Type.Array(EpisodeSchema),
    labels: Type.Optional(
      Type.Object({ category: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    lexical_sort_letter: Type.String(),
    master_brand: MasterBrandSchema,
    programme_type: Type.Optional(
      Type.Union([
        Type.Literal('narrative'),
        Type.Literal('sequential'),
        Type.Literal('self-contained'),
        Type.Literal('strand'),
        Type.Literal('unclassified'),
        Type.Literal('one-off'),
      ]),
    ),
    status: Type.Union([Type.Literal('available'), Type.Literal('unavailable')]),
    synopses: Type.Object(
      {
        large: Type.Optional(Type.String()),
        medium: Type.Optional(Type.String()),
        small: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
    title: Type.String(),
    tleo_type: Type.Optional(
      Type.Union([Type.Literal('brand'), Type.Literal('series'), Type.Literal('episode')]),
    ),
    type: Type.Union([Type.Literal('programme'), Type.Literal('programme_large')]),
  },
  { ref: 'programme', additionalProperties: false },
)

export type Programme = Static<typeof ProgrammeSchema>

export const AddedSchema = Type.Object(
  { programme: ProgrammeSchema, type: Type.Literal('added'), urn: Type.String() },
  { ref: 'added', additionalProperties: false },
)

export type Added = Static<typeof AddedSchema>

export const BroadcastSchema = Type.Object(
  {
    available_on_hd_service: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    blanked: Type.Boolean(),
    channel_title: Type.Optional(Type.String()),
    duration: Type.Optional(
      Type.Object({ text: Type.String(), value: Type.String() }, { additionalProperties: false }),
    ),
    episode: EpisodeSchema,
    episode_id: Type.String(),
    events: Type.Optional(
      Type.Array(
        Type.Object(
          { name: Type.String(), system: Type.String(), time: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    id: Type.String(),
    repeat: Type.Boolean(),
    scheduled_end: Type.String(),
    scheduled_start: Type.String(),
    service_id: Type.String(),
    transmission_end: Type.Optional(Type.String()),
    transmission_start: Type.Optional(Type.String()),
    type: Type.Literal('broadcast'),
    version_id: Type.String(),
  },
  { ref: 'broadcast', additionalProperties: false },
)

export type Broadcast = Static<typeof BroadcastSchema>

export const CategorySchema = Type.Cyclic(
  {
    CategorySchema: Type.Object(
      {
        child_episode_count: Type.Optional(Type.Number()),
        child_programme_count: Type.Optional(Type.Number()),
        contextual_title: Type.Optional(Type.String()),
        id: Type.String(),
        kind: Type.Union([
          Type.Literal('genre'),
          Type.Literal('accessibility'),
          Type.Literal('national'),
          Type.Literal('childrens'),
        ]),
        parent_category: Type.Optional(Type.String()),
        sub_categories: Type.Optional(Type.Array(Type.Ref('CategorySchema'))),
        title: Type.String(),
        type: Type.Literal('category'),
      },
      { additionalProperties: false },
    ),
  },
  'CategorySchema',
  { ref: 'category' },
)

export type Category = Static<typeof CategorySchema>

export const ChannelSchema = Type.Object(
  {
    has_schedule: Type.Boolean(),
    id: Type.String(),
    master_brand_id: Type.String(),
    master_brand_title: Type.String(),
    on_air: Type.Optional(Type.Boolean()),
    title: Type.String(),
    type: Type.Literal('channel'),
  },
  { ref: 'channel', additionalProperties: false },
)

export type Channel = Static<typeof ChannelSchema>

export const ClipSchema = Type.Object(
  {
    id: Type.String(),
    images: Type.Object(
      {
        inherited_from: Type.Optional(Type.String()),
        standard: Type.String(),
        type: Type.Literal('image'),
      },
      { additionalProperties: false },
    ),
    labels: Type.Optional(
      Type.Object(
        { category: Type.Optional(Type.String()), editorial: Type.Optional(Type.String()) },
        { additionalProperties: false },
      ),
    ),
    master_brand: MasterBrandSchema,
    onward_journey: Type.Optional(
      Type.Object(
        { id: Type.Optional(Type.String()), type: Type.Optional(Type.Literal('episode')) },
        { additionalProperties: false },
      ),
    ),
    promotion_type: Type.Optional(
      Type.Union([Type.Literal('available_now'), Type.Literal('coming_soon')]),
    ),
    synopses: Type.Object(
      {
        editorial: Type.Optional(Type.String()),
        large: Type.Optional(Type.String()),
        medium: Type.Optional(Type.String()),
        small: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
    title: Type.String(),
    tleo_id: Type.String(),
    tleo_type: Type.Optional(
      Type.Union([Type.Literal('episode'), Type.Literal('brand'), Type.Literal('series')]),
    ),
    type: Type.Literal('clip'),
    versions: Type.Array(
      Type.Object(
        {
          availability: Type.Object(
            {
              accurate_start: Type.Optional(Type.String()),
              end: Type.Optional(Type.String()),
              remaining: Type.Optional(
                Type.Object({ text: Type.String() }, { additionalProperties: false }),
              ),
              start: Type.String(),
            },
            { additionalProperties: false },
          ),
          credits_start: Type.Optional(Type.Number()),
          download: Type.Boolean(),
          duration: Type.Object(
            { text: Type.String(), value: Type.String() },
            { additionalProperties: false },
          ),
          events: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object(
                  { name: Type.String(), offset: Type.Integer(), system: Type.String() },
                  { additionalProperties: false },
                ),
                Type.Object(
                  { name: Type.String(), system: Type.String(), time: Type.String() },
                  { additionalProperties: false },
                ),
              ]),
            ),
          ),
          first_broadcast: Type.Optional(Type.String()),
          first_broadcast_date_time: Type.Optional(Type.String()),
          guidance: Type.Optional(
            Type.Object(
              {
                id: Type.String(),
                text: Type.Optional(
                  Type.Object(
                    {
                      large: Type.Optional(Type.String()),
                      medium: Type.Optional(Type.String()),
                      small: Type.Optional(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          hd: Type.Boolean(),
          id: Type.String(),
          interactions: Type.Optional(Type.Array(InteractionSchema)),
          kind: Type.Union([
            Type.Literal('legal'),
            Type.Literal('editorial'),
            Type.Literal('technical-replacement'),
            Type.Literal('original'),
            Type.Literal('iplayer-version'),
            Type.Literal('lengthened'),
            Type.Literal('shortened'),
            Type.Literal('pre-watershed'),
            Type.Literal('post-watershed'),
            Type.Literal('warnings-higher'),
            Type.Literal('warnings-lower'),
            Type.Literal('warnings-none'),
            Type.Literal('duplication'),
            Type.Literal('open-subtitled'),
            Type.Literal('other'),
            Type.Literal('audio-described'),
            Type.Literal('signed'),
            Type.Literal('webcast'),
            Type.Literal('simulcast'),
          ]),
          rrc: Type.Optional(
            Type.Object(
              {
                description: Type.Object(
                  { large: Type.String(), small: Type.String() },
                  { additionalProperties: false },
                ),
                url: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
          service_id: Type.Optional(Type.String()),
          type: Type.Union([Type.Literal('version'), Type.Literal('version_large')]),
          uhd: Type.Boolean(),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'clip', additionalProperties: false },
)

export type Clip = Static<typeof ClipSchema>

export const GroupSchema = Type.Object(
  {
    count: Type.Optional(Type.Number()),
    episode_sort_direction: Type.Optional(Type.String()),
    group_type: Type.Optional(
      Type.Union([
        Type.Literal('tleo'),
        Type.Literal('curated'),
        Type.Literal('automated'),
        Type.Literal('event'),
      ]),
    ),
    id: Type.String(),
    images: Type.Optional(
      Type.Object(
        { standard: Type.String(), type: Type.Literal('image'), vertical: Type.String() },
        { additionalProperties: false },
      ),
    ),
    initial_children: Type.Optional(Type.Array(Type.Union([EpisodeSchema, BroadcastSchema]))),
    master_brand: Type.Optional(MasterBrandSchema),
    related_links: Type.Optional(
      Type.Array(
        Type.Object(
          { kind: Type.String(), title: Type.String(), url: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    short_title: Type.Optional(Type.String()),
    stacked: Type.Optional(Type.Boolean()),
    synopses: Type.Optional(
      Type.Object(
        {
          large: Type.Optional(Type.String()),
          medium: Type.Optional(Type.String()),
          small: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    title: Type.Optional(Type.String()),
    type: Type.Union([Type.Literal('group'), Type.Literal('group_large')]),
  },
  { ref: 'group', additionalProperties: false },
)

export type Group = Static<typeof GroupSchema>

export const IblSchema = Type.Any({ ref: 'ibl' })

export type Ibl = Static<typeof IblSchema>

export const PromotionSchema = Type.Object(
  {
    id: Type.String(),
    images: Type.Optional(
      Type.Object(
        {
          inherited_from: Type.Optional(Type.String()),
          standard: Type.String(),
          type: Type.Literal('image'),
        },
        { additionalProperties: false },
      ),
    ),
    labels: Type.Optional(
      Type.Object({ promotion: Type.String() }, { additionalProperties: false }),
    ),
    subtitle: Type.Optional(Type.String()),
    synopses: Type.Optional(
      Type.Object(
        {
          large: Type.Optional(Type.String()),
          medium: Type.Optional(Type.String()),
          small: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    title: Type.Optional(Type.String()),
    type: Type.Literal('promotion'),
    url: Type.Optional(Type.String()),
  },
  { ref: 'promotion', additionalProperties: false },
)

export type Promotion = Static<typeof PromotionSchema>

export const RegionSchema = Type.Object(
  {
    id: Type.String(),
    kind: Type.Union([Type.Literal('regional'), Type.Literal('national')]),
    short_id: Type.String(),
    title: Type.String(),
    type: Type.Literal('region'),
  },
  { ref: 'region', additionalProperties: false },
)

export type Region = Static<typeof RegionSchema>

export const SearchGroupSchema = Type.Object(
  { episode: EpisodeSchema, id: Type.String(), type: Type.Literal('search_group') },
  { ref: 'search_group', additionalProperties: false },
)

export type SearchGroup = Static<typeof SearchGroupSchema>

export const StoreVersionSchema = Type.Object(
  {
    download: Type.Boolean(),
    duration: Type.Object(
      { text: Type.String(), value: Type.String() },
      { additionalProperties: false },
    ),
    guidance: Type.Optional(
      Type.Object(
        {
          id: Type.String(),
          text: Type.Optional(
            Type.Object(
              {
                large: Type.Optional(Type.String()),
                medium: Type.Optional(Type.String()),
                small: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    hd: Type.Boolean(),
    id: Type.String(),
    kind: Type.String(),
    store_id: Type.String(),
    store_profile: Type.String(),
    store_session: Type.Optional(
      Type.Object(
        {
          ceiling: Type.Optional(Type.Number()),
          stats: Type.Object({
            assetName: Type.Optional(Type.String()),
            contentType: Type.Optional(Type.String()),
            contentVariant: Type.Optional(Type.String()),
            episodeName: Type.Optional(Type.String()),
            parentPID: Type.Optional(Type.String()),
            parentPIDType: Type.Optional(Type.String()),
            productVariant: Type.Optional(Type.String()),
            viewerId: Type.Optional(Type.String()),
          }),
          token: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
    type: Type.Literal('store_version'),
  },
  { ref: 'store_version', additionalProperties: false },
)

export type StoreVersion = Static<typeof StoreVersionSchema>

export const TrailerSchema = Type.Object(
  {
    id: Type.String(),
    kind: Type.Union([
      Type.Literal('available_now'),
      Type.Literal('watch_now'),
      Type.Literal('coming_soon'),
      Type.Literal('streaming_now_sounds'),
      Type.Literal('other'),
    ]),
    message: Type.String(),
    title: Type.String(),
    type: Type.Literal('trailer'),
    version_id: Type.String(),
  },
  { ref: 'trailer', additionalProperties: false },
)

export type Trailer = Static<typeof TrailerSchema>

export const UserRecommendationSchema = Type.Object(
  { algorithm: Type.String(), episode: EpisodeSchema, type: Type.Literal('user_recommendation') },
  { ref: 'user_recommendation', additionalProperties: false },
)

export type UserRecommendation = Static<typeof UserRecommendationSchema>

export const VersionSchema = Type.Object(
  {
    availability: Type.Object(
      {
        accurate_start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        remaining: Type.Optional(
          Type.Object({ text: Type.String() }, { additionalProperties: false }),
        ),
        start: Type.String(),
      },
      { additionalProperties: false },
    ),
    credits_start: Type.Optional(Type.Number()),
    download: Type.Boolean(),
    duration: Type.Object(
      { text: Type.String(), value: Type.String() },
      { additionalProperties: false },
    ),
    events: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            { name: Type.String(), offset: Type.Integer(), system: Type.String() },
            { additionalProperties: false },
          ),
          Type.Object(
            { name: Type.String(), system: Type.String(), time: Type.String() },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    first_broadcast: Type.Optional(Type.String()),
    first_broadcast_date_time: Type.Optional(Type.String()),
    guidance: Type.Optional(
      Type.Object(
        {
          id: Type.String(),
          text: Type.Optional(
            Type.Object(
              {
                large: Type.Optional(Type.String()),
                medium: Type.Optional(Type.String()),
                small: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    hd: Type.Boolean(),
    id: Type.String(),
    interactions: Type.Optional(Type.Array(InteractionSchema)),
    kind: Type.Union([
      Type.Literal('legal'),
      Type.Literal('editorial'),
      Type.Literal('technical-replacement'),
      Type.Literal('original'),
      Type.Literal('iplayer-version'),
      Type.Literal('lengthened'),
      Type.Literal('shortened'),
      Type.Literal('pre-watershed'),
      Type.Literal('post-watershed'),
      Type.Literal('warnings-higher'),
      Type.Literal('warnings-lower'),
      Type.Literal('warnings-none'),
      Type.Literal('duplication'),
      Type.Literal('open-subtitled'),
      Type.Literal('other'),
      Type.Literal('audio-described'),
      Type.Literal('signed'),
      Type.Literal('webcast'),
      Type.Literal('simulcast'),
    ]),
    rrc: Type.Optional(
      Type.Object(
        {
          description: Type.Object(
            { large: Type.String(), small: Type.String() },
            { additionalProperties: false },
          ),
          url: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    service_id: Type.Optional(Type.String()),
    type: Type.Union([Type.Literal('version'), Type.Literal('version_large')]),
    uhd: Type.Boolean(),
  },
  { ref: 'version', additionalProperties: false },
)

export type Version = Static<typeof VersionSchema>

export const WatchingSchema = Type.Object(
  {
    episode: EpisodeSchema,
    has_next: Type.Boolean(),
    offset: Type.Optional(Type.Number()),
    programme: ProgrammeSchema,
    progress: Type.Optional(Type.Number()),
    remaining: Type.Optional(Type.Number()),
    status: Type.Optional(
      Type.Union([Type.Literal('current'), Type.Literal('next'), Type.Literal('ended')]),
    ),
    type: Type.Literal('watching'),
    urn: Type.String(),
    version: VersionSchema,
  },
  { ref: 'watching', additionalProperties: false },
)

export type Watching = Static<typeof WatchingSchema>

export const AvailabilityParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
    ),
  ),
)
export const CategoryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChannelParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdentityCookieParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const InitialChildCountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 4,
          () => 'must be <= 4',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const LangParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('en'),
      Type.Literal('cy'),
      Type.Literal('ga'),
      Type.Literal('gd'),
      Type.Literal('pi'),
    ]),
  ),
)
export const MixinParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PidParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
)
export const QParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RightsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
        default: 'web',
      }),
    ),
  ),
)
export const SortParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortDirectionParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
}
