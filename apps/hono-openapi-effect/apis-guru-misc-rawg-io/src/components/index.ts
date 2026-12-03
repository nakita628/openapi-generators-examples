import { Effect, Schema } from 'effect'

export const DeveloperSchema = Schema.Struct({
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Developer' })

export type Developer = Schema.Schema.Type<typeof DeveloperSchema>

export const DeveloperSingleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'DeveloperSingle' })

export type DeveloperSingle = Schema.Schema.Type<typeof DeveloperSingleSchema>

export const GameSchema = Schema.Struct({
  added: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  added_by_status: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  background_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  esrb_rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(
          Schema.Literals([
            'Everyone',
            'Everyone 10+',
            'Teen',
            'Mature',
            'Adults Only',
            'Rating Pending',
          ]),
        ),
        slug: Schema.optionalKey(
          Schema.Literals([
            'everyone',
            'everyone-10-plus',
            'teen',
            'mature',
            'adults-only',
            'rating-pending',
          ]),
        ),
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  metacritic: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  platforms: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        platform: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.String),
            slug: Schema.optionalKey(Schema.String),
          }),
        ),
        released_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
        requirements: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              minimum: Schema.optionalKey(Schema.String),
              recommended: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ),
  ),
  playtime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'in hours', readOnly: true }),
  ),
  rating: Schema.Number,
  rating_top: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ratings: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  ratings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  released: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  reviews_text_count: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  suggestions_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  tba: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Game' })

export type Game = Schema.Schema.Type<typeof GameSchema>

export const GamePersonListSchema = Schema.Struct({
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'GamePersonList' })

export type GamePersonList = Schema.Schema.Type<typeof GamePersonListSchema>

export const GamePlatformMetacriticSchema = Schema.Struct({
  metascore: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'GamePlatformMetacritic' })

export type GamePlatformMetacritic = Schema.Schema.Type<typeof GamePlatformMetacriticSchema>

export const GameSingleSchema = Schema.Struct({
  achievements_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  added: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  added_by_status: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  additions_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  alternative_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({ readOnly: true }),
  ),
  background_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  background_image_additional: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  creators_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  esrb_rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(
          Schema.Literals([
            'Everyone',
            'Everyone 10+',
            'Teen',
            'Mature',
            'Adults Only',
            'Rating Pending',
          ]),
        ),
        slug: Schema.optionalKey(
          Schema.Literals([
            'everyone',
            'everyone-10-plus',
            'teen',
            'mature',
            'adults-only',
            'rating-pending',
          ]),
        ),
      }),
    ),
  ),
  game_series_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  metacritic: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  metacritic_platforms: Schema.optionalKey(
    Schema.Array(GamePlatformMetacriticSchema).annotate({ readOnly: true }),
  ),
  metacritic_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'For example "http://www.metacritic.com/game/playstation-4/the-witcher-3-wild-hunt"',
      readOnly: true,
    }),
  ),
  movies_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name_original: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  parent_achievements_count: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  parents_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  platforms: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        platform: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.String),
            slug: Schema.optionalKey(Schema.String),
          }),
        ),
        released_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
        requirements: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              minimum: Schema.optionalKey(Schema.String),
              recommended: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ),
  ),
  playtime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'in hours', readOnly: true }),
  ),
  rating: Schema.Number,
  rating_top: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ratings: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  ratings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  reactions: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  reddit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  reddit_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  reddit_logo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  reddit_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  reddit_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'For example "https://www.reddit.com/r/uncharted/" or "uncharted"',
      readOnly: true,
    }),
  ),
  released: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  reviews_text_count: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  screenshots_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  suggestions_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  tba: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  twitch_count: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  youtube_count: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'GameSingle' })

export type GameSingle = Schema.Schema.Type<typeof GameSingleSchema>

export const GameStoreFullSchema = Schema.Struct({
  game_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  store_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
}).annotate({ identifier: 'GameStoreFull' })

export type GameStoreFull = Schema.Schema.Type<typeof GameStoreFullSchema>

export const GenreSchema = Schema.Struct({
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Genre' })

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const GenreSingleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'GenreSingle' })

export type GenreSingle = Schema.Schema.Type<typeof GenreSingleSchema>

export const MovieSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  preview: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Movie' })

export type Movie = Schema.Schema.Type<typeof MovieSchema>

export const ParentAchievementSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  percent: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'ParentAchievement' })

export type ParentAchievement = Schema.Schema.Type<typeof ParentAchievementSchema>

export const PersonSchema = Schema.Struct({
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Person' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const PersonSingleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  rating: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  rating_top: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  reviews_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'PersonSingle' })

export type PersonSingle = Schema.Schema.Type<typeof PersonSingleSchema>

export const PlatformSchema = Schema.Struct({
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      readOnly: true,
    }),
  ),
  image_background: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  year_end: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  year_start: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
}).annotate({ identifier: 'Platform' })

export type Platform = Schema.Schema.Type<typeof PlatformSchema>

export const PlatformParentSingleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  platforms: Schema.Array(PlatformSchema),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'PlatformParentSingle' })

export type PlatformParentSingle = Schema.Schema.Type<typeof PlatformParentSingleSchema>

export const PlatformSingleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      readOnly: true,
    }),
  ),
  image_background: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  year_end: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  year_start: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
}).annotate({ identifier: 'PlatformSingle' })

export type PlatformSingle = Schema.Schema.Type<typeof PlatformSingleSchema>

export const PositionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Position' })

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const PublisherSchema = Schema.Struct({
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Publisher' })

export type Publisher = Schema.Schema.Type<typeof PublisherSchema>

export const PublisherSingleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'PublisherSingle' })

export type PublisherSingle = Schema.Schema.Type<typeof PublisherSingleSchema>

export const RedditSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  text: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  username: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  username_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Reddit' })

export type Reddit = Schema.Schema.Type<typeof RedditSchema>

export const ScreenShotSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Set image as hidden or visible.',
  }),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'An image file with size up to 20 MB.',
      readOnly: true,
    }),
  ),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})
  .annotate({ jsonSchemaExamples: [{ hidden: false, image: '@image.jpg' }] })
  .annotate({ identifier: 'ScreenShot' })

export type ScreenShot = Schema.Schema.Type<typeof ScreenShotSchema>

export const StoreSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Store' })

export type Store = Schema.Schema.Type<typeof StoreSchema>

export const StoreSingleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  domain: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'StoreSingle' })

export type StoreSingle = Schema.Schema.Type<typeof StoreSingleSchema>

export const TagSchema = Schema.Struct({
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  language: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagSingleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  games_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image_background: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'TagSingle' })

export type TagSingle = Schema.Schema.Type<typeof TagSingleSchema>

export const TwitchSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  external_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  language: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  published: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'Twitch' })

export type Twitch = Schema.Schema.Type<typeof TwitchSchema>

export const YoutubeSchema = Schema.Struct({
  channel_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  channel_title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  comments_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  dislike_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  favorite_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  thumbnails: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'Youtube' })

export type Youtube = Schema.Schema.Type<typeof YoutubeSchema>
