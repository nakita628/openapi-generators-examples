import { t } from 'elysia'

export const MasterBrandSchema = t.Object(
  {
    attribution: t.String(),
    id: t.String(),
    ident_id: t.Optional(t.String()),
    titles: t.Object(
      { large: t.String(), medium: t.String(), small: t.String() },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const InteractionSchema = t.Object(
  {
    interaction_points: t.Object(
      { show_from: t.Number(), skip_to: t.Number() },
      { additionalProperties: false },
    ),
    subtype: t.Union([
      t.String(),
      t.UnionEnum(['intro', 'recap', 'this-episode-preview', 'next-episode-teaser'], {
        default: undefined,
      }),
    ]),
    title: t.Object(
      {
        long: t.Union([
          t.String(),
          t.UnionEnum(['Skip intro', 'Skip recap', 'Skip preview'], { default: undefined }),
        ]),
        short: t.Union([t.String(), t.Literal('Skip')]),
      },
      { additionalProperties: false },
    ),
    type: t.Union([t.String(), t.Literal('skip')]),
  },
  { additionalProperties: false },
)

export const EpisodeSchema = t.Object(
  {
    audio_described: t.Boolean(),
    categories: t.Array(t.String()),
    childrens: t.Optional(t.Boolean()),
    editorial_subtitle: t.Optional(t.String()),
    editorial_title: t.Optional(t.String()),
    event_group_id: t.Optional(t.String()),
    guidance: t.Boolean(),
    has_credits: t.Optional(t.Boolean()),
    id: t.String(),
    images: t.Object(
      {
        character_image: t.Optional(t.String()),
        inherited_from: t.Optional(t.String()),
        live: t.Optional(t.String()),
        portrait: t.Optional(t.String()),
        promotional: t.Optional(t.String()),
        promotional_with_logo: t.Optional(t.String()),
        standard: t.String(),
        type: t.Literal('image'),
      },
      { additionalProperties: false },
    ),
    labels: t.Optional(
      t.Object(
        {
          category: t.Optional(t.String()),
          editorial: t.Optional(t.String()),
          editorial_category: t.Optional(t.String()),
          time: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    lexical_sort_letter: t.String(),
    live: t.Optional(t.Boolean()),
    live_subtitle: t.Optional(t.String()),
    live_title: t.Optional(t.String()),
    master_brand: MasterBrandSchema,
    next_broadcast: t.Optional(
      t.Object(
        { channel_title: t.String(), scheduled_start: t.String() },
        { additionalProperties: false },
      ),
    ),
    numeric_tleo_position: t.Optional(t.Number()),
    original_title: t.Optional(t.String()),
    parent_id: t.Optional(t.String()),
    parent_position: t.Optional(t.Number()),
    preview_id: t.Optional(t.String()),
    programme_type: t.Optional(
      t.UnionEnum(
        ['narrative', 'sequential', 'self-contained', 'strand', 'unclassified', 'one-off'],
        { default: undefined },
      ),
    ),
    promoted: t.Optional(t.Boolean()),
    related_links: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String(),
            kind: t.String(),
            title: t.String(),
            type: t.Literal('link'),
            url: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    release_date: t.Optional(t.String()),
    release_date_time: t.Optional(t.String()),
    requires_ab: t.Optional(
      t.Array(t.UnionEnum(['u13', 'u16', 'u18', 'o18'], { default: undefined }), {
        minItems: 1,
        uniqueItems: true,
      }),
    ),
    requires_sign_in: t.Boolean(),
    requires_tv_licence: t.Optional(t.Boolean()),
    signed: t.Boolean(),
    slice_id: t.Optional(t.String()),
    slice_subtitle: t.Optional(t.String()),
    status: t.UnionEnum(['available', 'unavailable'], { default: undefined }),
    subtitle: t.Optional(t.String()),
    synopses: t.Object(
      {
        editorial: t.Optional(t.String()),
        large: t.Optional(t.String()),
        live: t.Optional(t.String()),
        medium: t.Optional(t.String()),
        preview: t.Optional(t.String()),
        programme_small: t.Optional(t.String()),
        small: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
    tests: t.Optional(
      t.Array(
        t.Object({
          id: t.String(),
          status: t.Literal('active'),
          variants: t.Array(
            t.Object({
              data: t.Object({
                images: t.Object({
                  standard: t.String(),
                  type: t.UnionEnum(['episode', 'episode_large'], { default: undefined }),
                }),
              }),
              id: t.String(),
            }),
          ),
        }),
      ),
    ),
    title: t.String(),
    tleo_id: t.String(),
    tleo_type: t.UnionEnum(['episode', 'brand', 'series'], { default: undefined }),
    type: t.UnionEnum(['episode', 'episode_large'], { default: undefined }),
    versions: t.Array(
      t.Union([
        t.Object(
          {
            availability: t.Object(
              {
                accurate_start: t.Optional(t.String()),
                end: t.Optional(t.String()),
                remaining: t.Optional(
                  t.Object({ text: t.String() }, { additionalProperties: false }),
                ),
                start: t.String(),
              },
              { additionalProperties: false },
            ),
            credits_start: t.Optional(t.Number()),
            download: t.Boolean(),
            duration: t.Object(
              { text: t.String(), value: t.String() },
              { additionalProperties: false },
            ),
            events: t.Optional(
              t.Array(
                t.Union([
                  t.Object(
                    {
                      name: t.String(),
                      offset: t.Integer({ maximum: 9007199254740991 }),
                      system: t.String(),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    { name: t.String(), system: t.String(), time: t.String() },
                    { additionalProperties: false },
                  ),
                ]),
              ),
            ),
            first_broadcast: t.Optional(t.String()),
            first_broadcast_date_time: t.Optional(t.String()),
            guidance: t.Optional(
              t.Object(
                {
                  id: t.String(),
                  text: t.Optional(
                    t.Object(
                      {
                        large: t.Optional(t.String()),
                        medium: t.Optional(t.String()),
                        small: t.Optional(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            hd: t.Boolean(),
            id: t.String(),
            interactions: t.Optional(t.Array(InteractionSchema)),
            kind: t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
            rrc: t.Optional(
              t.Object(
                {
                  description: t.Object(
                    { large: t.String(), small: t.String() },
                    { additionalProperties: false },
                  ),
                  url: t.Optional(t.String()),
                },
                { additionalProperties: false },
              ),
            ),
            service_id: t.Optional(t.String()),
            type: t.UnionEnum(['version', 'version_large'], { default: undefined }),
            uhd: t.Boolean(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            download: t.Boolean(),
            duration: t.Object(
              { text: t.String(), value: t.String() },
              { additionalProperties: false },
            ),
            guidance: t.Optional(
              t.Object(
                {
                  id: t.String(),
                  text: t.Optional(
                    t.Object(
                      {
                        large: t.Optional(t.String()),
                        medium: t.Optional(t.String()),
                        small: t.Optional(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            hd: t.Boolean(),
            id: t.String(),
            kind: t.String(),
            store_id: t.String(),
            store_profile: t.String(),
            store_session: t.Optional(
              t.Object(
                {
                  ceiling: t.Optional(t.Number()),
                  stats: t.Object({
                    assetName: t.Optional(t.String()),
                    contentType: t.Optional(t.String()),
                    contentVariant: t.Optional(t.String()),
                    episodeName: t.Optional(t.String()),
                    parentPID: t.Optional(t.String()),
                    parentPIDType: t.Optional(t.String()),
                    productVariant: t.Optional(t.String()),
                    viewerId: t.Optional(t.String()),
                  }),
                  token: t.String(),
                },
                { additionalProperties: false },
              ),
            ),
            type: t.Literal('store_version'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ProgrammeSchema = t.Object(
  {
    categories: t.Array(t.String()),
    count: t.Number(),
    id: t.String(),
    images: t.Object(
      { inherited_from: t.Optional(t.String()), standard: t.String(), type: t.Literal('image') },
      { additionalProperties: false },
    ),
    initial_children: t.Array(EpisodeSchema),
    labels: t.Optional(
      t.Object({ category: t.Optional(t.String()) }, { additionalProperties: false }),
    ),
    lexical_sort_letter: t.String(),
    master_brand: MasterBrandSchema,
    programme_type: t.Optional(
      t.UnionEnum(
        ['narrative', 'sequential', 'self-contained', 'strand', 'unclassified', 'one-off'],
        { default: undefined },
      ),
    ),
    status: t.UnionEnum(['available', 'unavailable'], { default: undefined }),
    synopses: t.Object(
      {
        large: t.Optional(t.String()),
        medium: t.Optional(t.String()),
        small: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
    title: t.String(),
    tleo_type: t.Optional(t.UnionEnum(['brand', 'series', 'episode'], { default: undefined })),
    type: t.UnionEnum(['programme', 'programme_large'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const AddedSchema = t.Object(
  { programme: ProgrammeSchema, type: t.Literal('added'), urn: t.String() },
  { additionalProperties: false },
)

export const BroadcastSchema = t.Object(
  {
    available_on_hd_service: t.Optional(t.Union([t.String(), t.Null()])),
    blanked: t.Boolean(),
    channel_title: t.Optional(t.String()),
    duration: t.Optional(
      t.Object({ text: t.String(), value: t.String() }, { additionalProperties: false }),
    ),
    episode: EpisodeSchema,
    episode_id: t.String(),
    events: t.Optional(
      t.Array(
        t.Object(
          { name: t.String(), system: t.String(), time: t.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    id: t.String(),
    repeat: t.Boolean(),
    scheduled_end: t.String(),
    scheduled_start: t.String(),
    service_id: t.String(),
    transmission_end: t.Optional(t.String()),
    transmission_start: t.Optional(t.String()),
    type: t.Literal('broadcast'),
    version_id: t.String(),
  },
  { additionalProperties: false },
)

export const CategorySchema = t.Recursive((Self) =>
  t.Object(
    {
      child_episode_count: t.Optional(t.Number()),
      child_programme_count: t.Optional(t.Number()),
      contextual_title: t.Optional(t.String()),
      id: t.String(),
      kind: t.UnionEnum(['genre', 'accessibility', 'national', 'childrens'], {
        default: undefined,
      }),
      parent_category: t.Optional(t.String()),
      sub_categories: t.Optional(t.Array(Self)),
      title: t.String(),
      type: t.Literal('category'),
    },
    { additionalProperties: false },
  ),
)

export const ChannelSchema = t.Object(
  {
    has_schedule: t.Boolean(),
    id: t.String(),
    master_brand_id: t.String(),
    master_brand_title: t.String(),
    on_air: t.Optional(t.Boolean()),
    title: t.String(),
    type: t.Literal('channel'),
  },
  { additionalProperties: false },
)

export const ClipSchema = t.Object(
  {
    id: t.String(),
    images: t.Object(
      { inherited_from: t.Optional(t.String()), standard: t.String(), type: t.Literal('image') },
      { additionalProperties: false },
    ),
    labels: t.Optional(
      t.Object(
        { category: t.Optional(t.String()), editorial: t.Optional(t.String()) },
        { additionalProperties: false },
      ),
    ),
    master_brand: MasterBrandSchema,
    onward_journey: t.Optional(
      t.Object(
        { id: t.Optional(t.String()), type: t.Optional(t.Literal('episode')) },
        { additionalProperties: false },
      ),
    ),
    promotion_type: t.Optional(
      t.UnionEnum(['available_now', 'coming_soon'], { default: undefined }),
    ),
    synopses: t.Object(
      {
        editorial: t.Optional(t.String()),
        large: t.Optional(t.String()),
        medium: t.Optional(t.String()),
        small: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
    title: t.String(),
    tleo_id: t.String(),
    tleo_type: t.Optional(t.UnionEnum(['episode', 'brand', 'series'], { default: undefined })),
    type: t.Literal('clip'),
    versions: t.Array(
      t.Object(
        {
          availability: t.Object(
            {
              accurate_start: t.Optional(t.String()),
              end: t.Optional(t.String()),
              remaining: t.Optional(
                t.Object({ text: t.String() }, { additionalProperties: false }),
              ),
              start: t.String(),
            },
            { additionalProperties: false },
          ),
          credits_start: t.Optional(t.Number()),
          download: t.Boolean(),
          duration: t.Object(
            { text: t.String(), value: t.String() },
            { additionalProperties: false },
          ),
          events: t.Optional(
            t.Array(
              t.Union([
                t.Object(
                  {
                    name: t.String(),
                    offset: t.Integer({ maximum: 9007199254740991 }),
                    system: t.String(),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  { name: t.String(), system: t.String(), time: t.String() },
                  { additionalProperties: false },
                ),
              ]),
            ),
          ),
          first_broadcast: t.Optional(t.String()),
          first_broadcast_date_time: t.Optional(t.String()),
          guidance: t.Optional(
            t.Object(
              {
                id: t.String(),
                text: t.Optional(
                  t.Object(
                    {
                      large: t.Optional(t.String()),
                      medium: t.Optional(t.String()),
                      small: t.Optional(t.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          hd: t.Boolean(),
          id: t.String(),
          interactions: t.Optional(t.Array(InteractionSchema)),
          kind: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          rrc: t.Optional(
            t.Object(
              {
                description: t.Object(
                  { large: t.String(), small: t.String() },
                  { additionalProperties: false },
                ),
                url: t.Optional(t.String()),
              },
              { additionalProperties: false },
            ),
          ),
          service_id: t.Optional(t.String()),
          type: t.UnionEnum(['version', 'version_large'], { default: undefined }),
          uhd: t.Boolean(),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const GroupSchema = t.Object(
  {
    count: t.Optional(t.Number()),
    episode_sort_direction: t.Optional(t.String()),
    group_type: t.Optional(
      t.UnionEnum(['tleo', 'curated', 'automated', 'event'], { default: undefined }),
    ),
    id: t.String(),
    images: t.Optional(
      t.Object(
        { standard: t.String(), type: t.Literal('image'), vertical: t.String() },
        { additionalProperties: false },
      ),
    ),
    initial_children: t.Optional(t.Array(t.Union([EpisodeSchema, BroadcastSchema]))),
    master_brand: t.Optional(MasterBrandSchema),
    related_links: t.Optional(
      t.Array(
        t.Object(
          { kind: t.String(), title: t.String(), url: t.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    short_title: t.Optional(t.String()),
    stacked: t.Optional(t.Boolean()),
    synopses: t.Optional(
      t.Object(
        {
          large: t.Optional(t.String()),
          medium: t.Optional(t.String()),
          small: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    title: t.Optional(t.String()),
    type: t.UnionEnum(['group', 'group_large'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const IblSchema = t.Unknown()

export const PromotionSchema = t.Object(
  {
    id: t.String(),
    images: t.Optional(
      t.Object(
        { inherited_from: t.Optional(t.String()), standard: t.String(), type: t.Literal('image') },
        { additionalProperties: false },
      ),
    ),
    labels: t.Optional(t.Object({ promotion: t.String() }, { additionalProperties: false })),
    subtitle: t.Optional(t.String()),
    synopses: t.Optional(
      t.Object(
        {
          large: t.Optional(t.String()),
          medium: t.Optional(t.String()),
          small: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    title: t.Optional(t.String()),
    type: t.Literal('promotion'),
    url: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const RegionSchema = t.Object(
  {
    id: t.String(),
    kind: t.UnionEnum(['regional', 'national'], { default: undefined }),
    short_id: t.String(),
    title: t.String(),
    type: t.Literal('region'),
  },
  { additionalProperties: false },
)

export const SearchGroupSchema = t.Object(
  { episode: EpisodeSchema, id: t.String(), type: t.Literal('search_group') },
  { additionalProperties: false },
)

export const StoreVersionSchema = t.Object(
  {
    download: t.Boolean(),
    duration: t.Object({ text: t.String(), value: t.String() }, { additionalProperties: false }),
    guidance: t.Optional(
      t.Object(
        {
          id: t.String(),
          text: t.Optional(
            t.Object(
              {
                large: t.Optional(t.String()),
                medium: t.Optional(t.String()),
                small: t.Optional(t.String()),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    hd: t.Boolean(),
    id: t.String(),
    kind: t.String(),
    store_id: t.String(),
    store_profile: t.String(),
    store_session: t.Optional(
      t.Object(
        {
          ceiling: t.Optional(t.Number()),
          stats: t.Object({
            assetName: t.Optional(t.String()),
            contentType: t.Optional(t.String()),
            contentVariant: t.Optional(t.String()),
            episodeName: t.Optional(t.String()),
            parentPID: t.Optional(t.String()),
            parentPIDType: t.Optional(t.String()),
            productVariant: t.Optional(t.String()),
            viewerId: t.Optional(t.String()),
          }),
          token: t.String(),
        },
        { additionalProperties: false },
      ),
    ),
    type: t.Literal('store_version'),
  },
  { additionalProperties: false },
)

export const TrailerSchema = t.Object(
  {
    id: t.String(),
    kind: t.UnionEnum(
      ['available_now', 'watch_now', 'coming_soon', 'streaming_now_sounds', 'other'],
      { default: undefined },
    ),
    message: t.String(),
    title: t.String(),
    type: t.Literal('trailer'),
    version_id: t.String(),
  },
  { additionalProperties: false },
)

export const UserRecommendationSchema = t.Object(
  { algorithm: t.String(), episode: EpisodeSchema, type: t.Literal('user_recommendation') },
  { additionalProperties: false },
)

export const VersionSchema = t.Object(
  {
    availability: t.Object(
      {
        accurate_start: t.Optional(t.String()),
        end: t.Optional(t.String()),
        remaining: t.Optional(t.Object({ text: t.String() }, { additionalProperties: false })),
        start: t.String(),
      },
      { additionalProperties: false },
    ),
    credits_start: t.Optional(t.Number()),
    download: t.Boolean(),
    duration: t.Object({ text: t.String(), value: t.String() }, { additionalProperties: false }),
    events: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              name: t.String(),
              offset: t.Integer({ maximum: 9007199254740991 }),
              system: t.String(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            { name: t.String(), system: t.String(), time: t.String() },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    first_broadcast: t.Optional(t.String()),
    first_broadcast_date_time: t.Optional(t.String()),
    guidance: t.Optional(
      t.Object(
        {
          id: t.String(),
          text: t.Optional(
            t.Object(
              {
                large: t.Optional(t.String()),
                medium: t.Optional(t.String()),
                small: t.Optional(t.String()),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    hd: t.Boolean(),
    id: t.String(),
    interactions: t.Optional(t.Array(InteractionSchema)),
    kind: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    rrc: t.Optional(
      t.Object(
        {
          description: t.Object(
            { large: t.String(), small: t.String() },
            { additionalProperties: false },
          ),
          url: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    service_id: t.Optional(t.String()),
    type: t.UnionEnum(['version', 'version_large'], { default: undefined }),
    uhd: t.Boolean(),
  },
  { additionalProperties: false },
)

export const WatchingSchema = t.Object(
  {
    episode: EpisodeSchema,
    has_next: t.Boolean(),
    offset: t.Optional(t.Number()),
    programme: ProgrammeSchema,
    progress: t.Optional(t.Number()),
    remaining: t.Optional(t.Number()),
    status: t.Optional(t.UnionEnum(['current', 'next', 'ended'], { default: undefined })),
    type: t.Literal('watching'),
    urn: t.String(),
    version: VersionSchema,
  },
  { additionalProperties: false },
)
