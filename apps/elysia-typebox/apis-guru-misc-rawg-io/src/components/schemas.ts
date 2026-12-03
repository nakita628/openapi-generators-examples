import { t } from 'elysia'

export const DeveloperSchema = t.Object({
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const DeveloperSingleSchema = t.Object({
  description: t.Optional(t.String({ title: 'Description' })),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const GameSchema = t.Object({
  added: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Added', readOnly: true }),
  ),
  added_by_status: t.ReadonlyOptional(t.Object({}, { title: 'Added by status', readOnly: true })),
  background_image: t.ReadonlyOptional(
    t.String({ format: 'uri', title: 'Background image', readOnly: true }),
  ),
  esrb_rating: t.Optional(
    t.Union([
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(
          t.UnionEnum(
            ['Everyone', 'Everyone 10+', 'Teen', 'Mature', 'Adults Only', 'Rating Pending'],
            { default: undefined },
          ),
        ),
        slug: t.Optional(
          t.UnionEnum(
            ['everyone', 'everyone-10-plus', 'teen', 'mature', 'adults-only', 'rating-pending'],
            { default: undefined },
          ),
        ),
      }),
      t.Null(),
    ]),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  metacritic: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Metacritic', readOnly: true }),
  ),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  platforms: t.Optional(
    t.Array(
      t.Object({
        platform: t.Optional(
          t.Object({
            id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            name: t.Optional(t.String()),
            slug: t.Optional(t.String()),
          }),
        ),
        released_at: t.Optional(t.Union([t.String(), t.Null()])),
        requirements: t.Optional(
          t.Union([
            t.Object({ minimum: t.Optional(t.String()), recommended: t.Optional(t.String()) }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  playtime: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Playtime',
      description: 'in hours',
      readOnly: true,
    }),
  ),
  rating: t.Number({ title: 'Rating' }),
  rating_top: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rating top', readOnly: true }),
  ),
  ratings: t.ReadonlyOptional(t.Object({}, { title: 'Ratings', readOnly: true })),
  ratings_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ratings count', readOnly: true }),
  ),
  released: t.ReadonlyOptional(t.Date({ title: 'Released', readOnly: true })),
  reviews_text_count: t.ReadonlyOptional(t.String({ title: 'Reviews text count', readOnly: true })),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
  suggestions_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Suggestions count', readOnly: true }),
  ),
  tba: t.ReadonlyOptional(t.Boolean({ title: 'TBA', readOnly: true })),
  updated: t.ReadonlyOptional(t.Date({ title: 'Updated', readOnly: true })),
})

export const GamePersonListSchema = t.Object({
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Image', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const GamePlatformMetacriticSchema = t.Object({
  metascore: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Metascore', readOnly: true }),
  ),
  url: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Url', readOnly: true })),
})

export const GameSingleSchema = t.Object({
  achievements_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Achievements count', readOnly: true }),
  ),
  added: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Added', readOnly: true }),
  ),
  added_by_status: t.ReadonlyOptional(t.Object({}, { title: 'Added by status', readOnly: true })),
  additions_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Additions count', readOnly: true }),
  ),
  alternative_names: t.ReadonlyOptional(
    t.Array(t.String({ minLength: 1, maxLength: 200, title: 'Alternative names' }), {
      readOnly: true,
    }),
  ),
  background_image: t.ReadonlyOptional(
    t.String({ format: 'uri', title: 'Background image', readOnly: true }),
  ),
  background_image_additional: t.ReadonlyOptional(
    t.String({ title: 'Background image additional', readOnly: true }),
  ),
  creators_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Creators count', readOnly: true }),
  ),
  description: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Description', readOnly: true })),
  esrb_rating: t.Optional(
    t.Union([
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(
          t.UnionEnum(
            ['Everyone', 'Everyone 10+', 'Teen', 'Mature', 'Adults Only', 'Rating Pending'],
            { default: undefined },
          ),
        ),
        slug: t.Optional(
          t.UnionEnum(
            ['everyone', 'everyone-10-plus', 'teen', 'mature', 'adults-only', 'rating-pending'],
            { default: undefined },
          ),
        ),
      }),
      t.Null(),
    ]),
  ),
  game_series_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Game series count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  metacritic: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Metacritic', readOnly: true }),
  ),
  metacritic_platforms: t.ReadonlyOptional(
    t.Array(GamePlatformMetacriticSchema, { readOnly: true }),
  ),
  metacritic_url: t.ReadonlyOptional(
    t.String({
      minLength: 1,
      title: 'Metacritic url',
      description:
        'For example "http://www.metacritic.com/game/playstation-4/the-witcher-3-wild-hunt"',
      readOnly: true,
    }),
  ),
  movies_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Movies count', readOnly: true }),
  ),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  name_original: t.ReadonlyOptional(
    t.String({ minLength: 1, title: 'Name original', readOnly: true }),
  ),
  parent_achievements_count: t.ReadonlyOptional(
    t.String({ title: 'Parent achievements count', readOnly: true }),
  ),
  parents_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Parents count', readOnly: true }),
  ),
  platforms: t.Optional(
    t.Array(
      t.Object({
        platform: t.Optional(
          t.Object({
            id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            name: t.Optional(t.String()),
            slug: t.Optional(t.String()),
          }),
        ),
        released_at: t.Optional(t.Union([t.String(), t.Null()])),
        requirements: t.Optional(
          t.Union([
            t.Object({ minimum: t.Optional(t.String()), recommended: t.Optional(t.String()) }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  playtime: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Playtime',
      description: 'in hours',
      readOnly: true,
    }),
  ),
  rating: t.Number({ title: 'Rating' }),
  rating_top: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rating top', readOnly: true }),
  ),
  ratings: t.ReadonlyOptional(t.Object({}, { title: 'Ratings', readOnly: true })),
  ratings_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ratings count', readOnly: true }),
  ),
  reactions: t.ReadonlyOptional(t.Object({}, { title: 'Reactions', readOnly: true })),
  reddit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Reddit count', readOnly: true }),
  ),
  reddit_description: t.ReadonlyOptional(
    t.String({ minLength: 1, title: 'Reddit description', readOnly: true }),
  ),
  reddit_logo: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Reddit logo', readOnly: true }),
  ),
  reddit_name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Reddit name', readOnly: true })),
  reddit_url: t.ReadonlyOptional(
    t.String({
      minLength: 1,
      title: 'Reddit url',
      description: 'For example "https://www.reddit.com/r/uncharted/" or "uncharted"',
      readOnly: true,
    }),
  ),
  released: t.ReadonlyOptional(t.Date({ title: 'Released', readOnly: true })),
  reviews_text_count: t.ReadonlyOptional(t.String({ title: 'Reviews text count', readOnly: true })),
  screenshots_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Screenshots count', readOnly: true }),
  ),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
  suggestions_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Suggestions count', readOnly: true }),
  ),
  tba: t.ReadonlyOptional(t.Boolean({ title: 'TBA', readOnly: true })),
  twitch_count: t.ReadonlyOptional(t.String({ title: 'Twitch count', readOnly: true })),
  updated: t.ReadonlyOptional(t.Date({ title: 'Updated', readOnly: true })),
  website: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Website', readOnly: true }),
  ),
  youtube_count: t.ReadonlyOptional(t.String({ title: 'Youtube count', readOnly: true })),
})

export const GameStoreFullSchema = t.Object({
  game_id: t.ReadonlyOptional(t.String({ title: 'Game id', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  store_id: t.ReadonlyOptional(t.String({ title: 'Store id', readOnly: true })),
  url: t.String({ format: 'uri', minLength: 1, maxLength: 500, title: 'Url' }),
})

export const GenreSchema = t.Object({
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const GenreSingleSchema = t.Object({
  description: t.Optional(t.String({ title: 'Description' })),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const MovieSchema = t.Object({
  data: t.ReadonlyOptional(t.Object({}, { title: 'Data', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  preview: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Preview', readOnly: true })),
})

export const ParentAchievementSchema = t.Object({
  description: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Description', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Image', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  percent: t.ReadonlyOptional(t.String({ title: 'Percent', readOnly: true })),
})

export const PersonSchema = t.Object({
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Image', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const PersonSingleSchema = t.Object({
  description: t.Optional(t.String({ minLength: 1, title: 'Description' })),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Image', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, title: 'Name' }),
  rating: t.ReadonlyOptional(t.String({ title: 'Rating', readOnly: true })),
  rating_top: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rating top', readOnly: true }),
  ),
  reviews_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Reviews count', readOnly: true }),
  ),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
  updated: t.ReadonlyOptional(t.Date({ title: 'Updated', readOnly: true })),
})

export const PlatformSchema = t.Object({
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(
    t.Union([t.String({ format: 'uri', title: 'Image', readOnly: true }), t.Null()]),
  ),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
  year_end: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'Year end' }), t.Null()]),
  ),
  year_start: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'Year start' }), t.Null()]),
  ),
})

export const PlatformParentSingleSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  platforms: t.Array(PlatformSchema),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const PlatformSingleSchema = t.Object({
  description: t.Optional(t.String({ title: 'Description' })),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(
    t.Union([t.String({ format: 'uri', title: 'Image', readOnly: true }), t.Null()]),
  ),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
  year_end: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'Year end' }), t.Null()]),
  ),
  year_start: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'Year start' }), t.Null()]),
  ),
})

export const PositionSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const PublisherSchema = t.Object({
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const PublisherSingleSchema = t.Object({
  description: t.Optional(t.String({ title: 'Description' })),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const RedditSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image', readOnly: true }),
  ),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  text: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Text', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', minLength: 1, title: 'Url', readOnly: true })),
  username: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Username', readOnly: true })),
  username_url: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Username url', readOnly: true }),
  ),
})

export const ScreenShotSchema = t.Object(
  {
    height: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Height', readOnly: true }),
    ),
    hidden: t.Optional(
      t.Boolean({
        title: 'Hidden',
        description: 'Set image as hidden or visible.',
        default: false,
      }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    image: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        title: 'Image',
        description: 'An image file with size up to 20 MB.',
        readOnly: true,
      }),
    ),
    width: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Width', readOnly: true }),
    ),
  },
  { example: { hidden: false, image: '@image.jpg' } },
)

export const StoreSchema = t.Object({
  domain: t.Optional(t.Union([t.String({ maxLength: 255, title: 'Domain' }), t.Null()])),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const StoreSingleSchema = t.Object({
  description: t.Optional(t.String({ title: 'Description' })),
  domain: t.Optional(t.Union([t.String({ maxLength: 255, title: 'Domain' }), t.Null()])),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const TagSchema = t.Object({
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  language: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Language', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const TagSingleSchema = t.Object({
  description: t.Optional(t.String({ title: 'Description' })),
  games_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Games count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image_background: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Image background', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.ReadonlyOptional(
    t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, title: 'Slug', readOnly: true }),
  ),
})

export const TwitchSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  description: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Description', readOnly: true })),
  external_id: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'External id', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  language: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Language', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  published: t.ReadonlyOptional(t.Date({ title: 'Published', readOnly: true })),
  thumbnail: t.ReadonlyOptional(
    t.String({ format: 'uri', minLength: 1, title: 'Thumbnail', readOnly: true }),
  ),
  view_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'View count', readOnly: true }),
  ),
})

export const YoutubeSchema = t.Object({
  channel_id: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Channel id', readOnly: true })),
  channel_title: t.ReadonlyOptional(
    t.String({ minLength: 1, title: 'Channel title', readOnly: true }),
  ),
  comments_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Comments count', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  description: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Description', readOnly: true })),
  dislike_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Dislike count', readOnly: true }),
  ),
  external_id: t.ReadonlyOptional(t.String({ minLength: 1, title: 'External id', readOnly: true })),
  favorite_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Favorite count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  like_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Like count', readOnly: true }),
  ),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  thumbnails: t.ReadonlyOptional(t.Object({}, { title: 'Thumbnails', readOnly: true })),
  view_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'View count', readOnly: true }),
  ),
})
