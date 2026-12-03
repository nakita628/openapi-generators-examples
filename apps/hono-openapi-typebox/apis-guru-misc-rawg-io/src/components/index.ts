import { Type, type Static } from 'typebox'

export const DeveloperSchema = Type.Object(
  {
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'Developer' },
)

export type Developer = Static<typeof DeveloperSchema>

export const DeveloperSingleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'DeveloperSingle' },
)

export type DeveloperSingle = Static<typeof DeveloperSingleSchema>

export const GameSchema = Type.Object(
  {
    added: Type.Optional(Type.Integer({ readOnly: true })),
    added_by_status: Type.Optional(Type.Object({}, { readOnly: true })),
    background_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    esrb_rating: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(Type.Integer()),
          name: Type.Optional(
            Type.Union([
              Type.Literal('Everyone'),
              Type.Literal('Everyone 10+'),
              Type.Literal('Teen'),
              Type.Literal('Mature'),
              Type.Literal('Adults Only'),
              Type.Literal('Rating Pending'),
            ]),
          ),
          slug: Type.Optional(
            Type.Union([
              Type.Literal('everyone'),
              Type.Literal('everyone-10-plus'),
              Type.Literal('teen'),
              Type.Literal('mature'),
              Type.Literal('adults-only'),
              Type.Literal('rating-pending'),
            ]),
          ),
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    metacritic: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    platforms: Type.Optional(
      Type.Array(
        Type.Object({
          platform: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.Integer()),
              name: Type.Optional(Type.String()),
              slug: Type.Optional(Type.String()),
            }),
          ),
          released_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          requirements: Type.Optional(
            Type.Union([
              Type.Object({
                minimum: Type.Optional(Type.String()),
                recommended: Type.Optional(Type.String()),
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    playtime: Type.Optional(Type.Integer({ description: 'in hours', readOnly: true })),
    rating: Type.Number(),
    rating_top: Type.Optional(Type.Integer({ readOnly: true })),
    ratings: Type.Optional(Type.Object({}, { readOnly: true })),
    ratings_count: Type.Optional(Type.Integer({ readOnly: true })),
    released: Type.Optional(Type.String({ format: 'date', readOnly: true })),
    reviews_text_count: Type.Optional(Type.String({ readOnly: true })),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
    suggestions_count: Type.Optional(Type.Integer({ readOnly: true })),
    tba: Type.Optional(Type.Boolean({ readOnly: true })),
    updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const GamePersonListSchema = Type.Object(
  {
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'GamePersonList' },
)

export type GamePersonList = Static<typeof GamePersonListSchema>

export const GamePlatformMetacriticSchema = Type.Object(
  {
    metascore: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  },
  { ref: 'GamePlatformMetacritic' },
)

export type GamePlatformMetacritic = Static<typeof GamePlatformMetacriticSchema>

export const GameSingleSchema = Type.Object(
  {
    achievements_count: Type.Optional(Type.Integer({ readOnly: true })),
    added: Type.Optional(Type.Integer({ readOnly: true })),
    added_by_status: Type.Optional(Type.Object({}, { readOnly: true })),
    additions_count: Type.Optional(Type.Integer({ readOnly: true })),
    alternative_names: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 200 }), { readOnly: true }),
    ),
    background_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    background_image_additional: Type.Optional(Type.String({ readOnly: true })),
    creators_count: Type.Optional(Type.Integer({ readOnly: true })),
    description: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    esrb_rating: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(Type.Integer()),
          name: Type.Optional(
            Type.Union([
              Type.Literal('Everyone'),
              Type.Literal('Everyone 10+'),
              Type.Literal('Teen'),
              Type.Literal('Mature'),
              Type.Literal('Adults Only'),
              Type.Literal('Rating Pending'),
            ]),
          ),
          slug: Type.Optional(
            Type.Union([
              Type.Literal('everyone'),
              Type.Literal('everyone-10-plus'),
              Type.Literal('teen'),
              Type.Literal('mature'),
              Type.Literal('adults-only'),
              Type.Literal('rating-pending'),
            ]),
          ),
        }),
        Type.Null(),
      ]),
    ),
    game_series_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    metacritic: Type.Optional(Type.Integer({ readOnly: true })),
    metacritic_platforms: Type.Optional(
      Type.Array(GamePlatformMetacriticSchema, { readOnly: true }),
    ),
    metacritic_url: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'For example "http://www.metacritic.com/game/playstation-4/the-witcher-3-wild-hunt"',
        readOnly: true,
      }),
    ),
    movies_count: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    name_original: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    parent_achievements_count: Type.Optional(Type.String({ readOnly: true })),
    parents_count: Type.Optional(Type.Integer({ readOnly: true })),
    platforms: Type.Optional(
      Type.Array(
        Type.Object({
          platform: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.Integer()),
              name: Type.Optional(Type.String()),
              slug: Type.Optional(Type.String()),
            }),
          ),
          released_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          requirements: Type.Optional(
            Type.Union([
              Type.Object({
                minimum: Type.Optional(Type.String()),
                recommended: Type.Optional(Type.String()),
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    playtime: Type.Optional(Type.Integer({ description: 'in hours', readOnly: true })),
    rating: Type.Number(),
    rating_top: Type.Optional(Type.Integer({ readOnly: true })),
    ratings: Type.Optional(Type.Object({}, { readOnly: true })),
    ratings_count: Type.Optional(Type.Integer({ readOnly: true })),
    reactions: Type.Optional(Type.Object({}, { readOnly: true })),
    reddit_count: Type.Optional(Type.Integer({ readOnly: true })),
    reddit_description: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    reddit_logo: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    reddit_name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    reddit_url: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'For example "https://www.reddit.com/r/uncharted/" or "uncharted"',
        readOnly: true,
      }),
    ),
    released: Type.Optional(Type.String({ format: 'date', readOnly: true })),
    reviews_text_count: Type.Optional(Type.String({ readOnly: true })),
    screenshots_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
    suggestions_count: Type.Optional(Type.Integer({ readOnly: true })),
    tba: Type.Optional(Type.Boolean({ readOnly: true })),
    twitch_count: Type.Optional(Type.String({ readOnly: true })),
    updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    website: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    youtube_count: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'GameSingle' },
)

export type GameSingle = Static<typeof GameSingleSchema>

export const GameStoreFullSchema = Type.Object(
  {
    game_id: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    store_id: Type.Optional(Type.String({ readOnly: true })),
    url: Type.String({ format: 'uri', minLength: 1, maxLength: 500 }),
  },
  { ref: 'GameStoreFull' },
)

export type GameStoreFull = Static<typeof GameStoreFullSchema>

export const GenreSchema = Type.Object(
  {
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'Genre' },
)

export type Genre = Static<typeof GenreSchema>

export const GenreSingleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'GenreSingle' },
)

export type GenreSingle = Static<typeof GenreSingleSchema>

export const MovieSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({}, { readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    preview: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Movie' },
)

export type Movie = Static<typeof MovieSchema>

export const ParentAchievementSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    percent: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'ParentAchievement' },
)

export type ParentAchievement = Static<typeof ParentAchievementSchema>

export const PersonSchema = Type.Object(
  {
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const PersonSingleSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ minLength: 1 })),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1 }),
    rating: Type.Optional(Type.String({ readOnly: true })),
    rating_top: Type.Optional(Type.Integer({ readOnly: true })),
    reviews_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
    updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'PersonSingle' },
)

export type PersonSingle = Static<typeof PersonSingleSchema>

export const PlatformSchema = Type.Object(
  {
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.Union([Type.String({ format: 'uri', readOnly: true }), Type.Null()])),
    image_background: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
    year_end: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    year_start: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
  },
  { ref: 'Platform' },
)

export type Platform = Static<typeof PlatformSchema>

export const PlatformParentSingleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    platforms: Type.Array(PlatformSchema),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'PlatformParentSingle' },
)

export type PlatformParentSingle = Static<typeof PlatformParentSingleSchema>

export const PlatformSingleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.Union([Type.String({ format: 'uri', readOnly: true }), Type.Null()])),
    image_background: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
    year_end: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    year_start: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
  },
  { ref: 'PlatformSingle' },
)

export type PlatformSingle = Static<typeof PlatformSingleSchema>

export const PositionSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'Position' },
)

export type Position = Static<typeof PositionSchema>

export const PublisherSchema = Type.Object(
  {
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'Publisher' },
)

export type Publisher = Static<typeof PublisherSchema>

export const PublisherSingleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'PublisherSingle' },
)

export type PublisherSingle = Static<typeof PublisherSingleSchema>

export const RedditSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    text: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    username: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    username_url: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
  },
  { ref: 'Reddit' },
)

export type Reddit = Static<typeof RedditSchema>

export const ScreenShotSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ readOnly: true })),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Set image as hidden or visible.', default: false }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'An image file with size up to 20 MB.',
        readOnly: true,
      }),
    ),
    width: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'ScreenShot', examples: [{ hidden: false, image: '@image.jpg' }] },
)

export type ScreenShot = Static<typeof ScreenShotSchema>

export const StoreSchema = Type.Object(
  {
    domain: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'Store' },
)

export type Store = Static<typeof StoreSchema>

export const StoreSingleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    domain: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'StoreSingle' },
)

export type StoreSingle = Static<typeof StoreSingleSchema>

export const TagSchema = Type.Object(
  {
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    language: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagSingleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    games_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image_background: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, readOnly: true })),
  },
  { ref: 'TagSingle' },
)

export type TagSingle = Static<typeof TagSingleSchema>

export const TwitchSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    external_id: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    language: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    published: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    thumbnail: Type.Optional(Type.String({ format: 'uri', minLength: 1, readOnly: true })),
    view_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Twitch' },
)

export type Twitch = Static<typeof TwitchSchema>

export const YoutubeSchema = Type.Object(
  {
    channel_id: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    channel_title: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    comments_count: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    dislike_count: Type.Optional(Type.Integer({ readOnly: true })),
    external_id: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    favorite_count: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    like_count: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    thumbnails: Type.Optional(Type.Object({}, { readOnly: true })),
    view_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Youtube' },
)

export type Youtube = Static<typeof YoutubeSchema>
