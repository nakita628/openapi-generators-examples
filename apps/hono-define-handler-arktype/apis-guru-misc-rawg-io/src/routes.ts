import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeveloperSchema = type({
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type Developer = typeof DeveloperSchema.infer

export const DeveloperSingleSchema = type({
  'description?': 'string',
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type DeveloperSingle = typeof DeveloperSingleSchema.infer

export const GameSchema = type({
  'added?': 'number.integer',
  'added_by_status?': type({}),
  'background_image?': 'string.url',
  'esrb_rating?': type(
    type({
      'id?': 'number.integer',
      'name?': "'Everyone' | 'Everyone 10+' | 'Teen' | 'Mature' | 'Adults Only' | 'Rating Pending'",
      'slug?':
        "'everyone' | 'everyone-10-plus' | 'teen' | 'mature' | 'adults-only' | 'rating-pending'",
    }),
  ).or('null'),
  'id?': 'number.integer',
  'metacritic?': 'number.integer',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'platforms?': type(
    type({
      'platform?': type({ 'id?': 'number.integer', 'name?': 'string', 'slug?': 'string' }),
      'released_at?': 'string | null',
      'requirements?': type(type({ 'minimum?': 'string', 'recommended?': 'string' })).or('null'),
    }),
  ).array(),
  'playtime?': type('number.integer').describe('in hours'),
  rating: 'number',
  'rating_top?': 'number.integer',
  'ratings?': type({}),
  'ratings_count?': 'number.integer',
  'released?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'reviews_text_count?': 'string',
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'suggestions_count?': 'number.integer',
  'tba?': 'boolean',
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Game = typeof GameSchema.infer

export const GamePersonListSchema = type({
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image?': 'string.url',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type GamePersonList = typeof GamePersonListSchema.infer

export const GamePlatformMetacriticSchema = type({
  'metascore?': 'number.integer',
  'url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type GamePlatformMetacritic = typeof GamePlatformMetacriticSchema.infer

export const GameSingleSchema = type({
  'achievements_count?': 'number.integer',
  'added?': 'number.integer',
  'added_by_status?': type({}),
  'additions_count?': 'number.integer',
  'alternative_names?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).array(),
  'background_image?': 'string.url',
  'background_image_additional?': 'string',
  'creators_count?': 'number.integer',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'esrb_rating?': type(
    type({
      'id?': 'number.integer',
      'name?': "'Everyone' | 'Everyone 10+' | 'Teen' | 'Mature' | 'Adults Only' | 'Rating Pending'",
      'slug?':
        "'everyone' | 'everyone-10-plus' | 'teen' | 'mature' | 'adults-only' | 'rating-pending'",
    }),
  ).or('null'),
  'game_series_count?': 'number.integer',
  'id?': 'number.integer',
  'metacritic?': 'number.integer',
  'metacritic_platforms?': type(GamePlatformMetacriticSchema).array(),
  'metacritic_url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('For example "http://www.metacritic.com/game/playstation-4/the-witcher-3-wild-hunt"'),
  'movies_count?': 'number.integer',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name_original?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parent_achievements_count?': 'string',
  'parents_count?': 'number.integer',
  'platforms?': type(
    type({
      'platform?': type({ 'id?': 'number.integer', 'name?': 'string', 'slug?': 'string' }),
      'released_at?': 'string | null',
      'requirements?': type(type({ 'minimum?': 'string', 'recommended?': 'string' })).or('null'),
    }),
  ).array(),
  'playtime?': type('number.integer').describe('in hours'),
  rating: 'number',
  'rating_top?': 'number.integer',
  'ratings?': type({}),
  'ratings_count?': 'number.integer',
  'reactions?': type({}),
  'reddit_count?': 'number.integer',
  'reddit_description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'reddit_logo?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'reddit_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'reddit_url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('For example "https://www.reddit.com/r/uncharted/" or "uncharted"'),
  'released?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'reviews_text_count?': 'string',
  'screenshots_count?': 'number.integer',
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'suggestions_count?': 'number.integer',
  'tba?': 'boolean',
  'twitch_count?': 'string',
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'website?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'youtube_count?': 'string',
})

export type GameSingle = typeof GameSingleSchema.infer

export const GameStoreFullSchema = type({
  'game_id?': 'string',
  'id?': 'number.integer',
  'store_id?': 'string',
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
})

export type GameStoreFull = typeof GameStoreFullSchema.infer

export const GenreSchema = type({
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type Genre = typeof GenreSchema.infer

export const GenreSingleSchema = type({
  'description?': 'string',
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type GenreSingle = typeof GenreSingleSchema.infer

export const MovieSchema = type({
  'data?': type({}),
  'id?': 'number.integer',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'preview?': 'string.url',
})

export type Movie = typeof MovieSchema.infer

export const ParentAchievementSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'number.integer',
  'image?': 'string.url',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'percent?': 'string',
})

export type ParentAchievement = typeof ParentAchievementSchema.infer

export const PersonSchema = type({
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image?': 'string.url',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type Person = typeof PersonSchema.infer

export const PersonSingleSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image?': 'string.url',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'rating?': 'string',
  'rating_top?': 'number.integer',
  'reviews_count?': 'number.integer',
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PersonSingle = typeof PersonSingleSchema.infer

export const PlatformSchema = type({
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image?': 'string.url | null',
  'image_background?': 'string.url',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'year_end?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'year_start?': 'number.integer >= 0 & number.integer <= 32767 | null',
})

export type Platform = typeof PlatformSchema.infer

export const PlatformParentSingleSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  platforms: type(PlatformSchema).array(),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type PlatformParentSingle = typeof PlatformParentSingleSchema.infer

export const PlatformSingleSchema = type({
  'description?': 'string',
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image?': 'string.url | null',
  'image_background?': 'string.url',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'year_end?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'year_start?': 'number.integer >= 0 & number.integer <= 32767 | null',
})

export type PlatformSingle = typeof PlatformSingleSchema.infer

export const PositionSchema = type({
  'id?': 'number.integer',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type Position = typeof PositionSchema.infer

export const PublisherSchema = type({
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type Publisher = typeof PublisherSchema.infer

export const PublisherSingleSchema = type({
  'description?': 'string',
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type PublisherSingle = typeof PublisherSingleSchema.infer

export const RedditSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer',
  'image?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'text?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'username?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'username_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type Reddit = typeof RedditSchema.infer

export const ScreenShotSchema = type({
  'height?': 'number.integer',
  'hidden?': type('boolean').describe('Set image as hidden or visible.'),
  'id?': 'number.integer',
  'image?': type('string.url').describe('An image file with size up to 20 MB.'),
  'width?': 'number.integer',
})

export type ScreenShot = typeof ScreenShotSchema.infer

export const StoreSchema = type({
  'domain?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type Store = typeof StoreSchema.infer

export const StoreSingleSchema = type({
  'description?': 'string',
  'domain?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type StoreSingle = typeof StoreSingleSchema.infer

export const TagSchema = type({
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'language?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type Tag = typeof TagSchema.infer

export const TagSingleSchema = type({
  'description?': 'string',
  'games_count?': 'number.integer',
  'id?': 'number.integer',
  'image_background?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
})

export type TagSingle = typeof TagSingleSchema.infer

export const TwitchSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'external_id?': 'number.integer',
  'id?': 'number.integer',
  'language?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'published?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'thumbnail?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'view_count?': 'number.integer',
})

export type Twitch = typeof TwitchSchema.infer

export const YoutubeSchema = type({
  'channel_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'channel_title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'comments_count?': 'number.integer',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'dislike_count?': 'number.integer',
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'favorite_count?': 'number.integer',
  'id?': 'number.integer',
  'like_count?': 'number.integer',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'thumbnails?': type({}),
  'view_count?': 'number.integer',
})

export type Youtube = typeof YoutubeSchema.infer

export const getCreatorRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PositionSchema).array(),
    })['~standard'],
  },
})

export const getCreatorsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PersonSchema).array(),
    })['~standard'],
  },
})

export const getCreatorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PersonSingleSchema['~standard'] },
})

export const getDevelopersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeveloperSchema).array(),
    })['~standard'],
  },
})

export const getDevelopersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DeveloperSingleSchema['~standard'] },
})

export const getGamesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'search_precise?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parent_platforms?': 'string',
      'platforms?': 'string',
      'stores?': 'string',
      'developers?': 'string',
      'publishers?': 'string',
      'genres?': 'string',
      'tags?': 'string',
      'creators?': 'string',
      'dates?': 'string',
      'updated?': 'string',
      'platforms_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'metacritic?': 'string',
      'exclude_collection?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'exclude_additions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_game_series?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_stores?': 'string',
      'ordering?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
    })['~standard'],
  },
})

export const getGamesGamePkAdditionsHandler = defineHandler({
  param: { '~standard': type({ game_pk: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
    })['~standard'],
  },
})

export const getGamesGamePkDevelopmentTeamHandler = defineHandler({
  param: { '~standard': type({ game_pk: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GamePersonListSchema).array(),
    })['~standard'],
  },
})

export const getGamesGamePkGameSeriesHandler = defineHandler({
  param: { '~standard': type({ game_pk: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
    })['~standard'],
  },
})

export const getGamesGamePkParentGamesHandler = defineHandler({
  param: { '~standard': type({ game_pk: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
    })['~standard'],
  },
})

export const getGamesGamePkScreenshotsHandler = defineHandler({
  param: { '~standard': type({ game_pk: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ScreenShotSchema).array(),
    })['~standard'],
  },
})

export const getGamesGamePkStoresHandler = defineHandler({
  param: { '~standard': type({ game_pk: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameStoreFullSchema).array(),
    })['~standard'],
  },
})

export const getGamesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GameSingleSchema['~standard'] },
})

export const getGamesIdAchievementsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ParentAchievementSchema['~standard'] },
})

export const getGamesIdMoviesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MovieSchema['~standard'] },
})

export const getGamesIdRedditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RedditSchema['~standard'] },
})

export const getGamesIdSuggestedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GameSingleSchema['~standard'] },
})

export const getGamesIdTwitchHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TwitchSchema['~standard'] },
})

export const getGamesIdYoutubeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': YoutubeSchema['~standard'] },
})

export const getGenresHandler = defineHandler({
  query: {
    '~standard': type({
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GenreSchema).array(),
    })['~standard'],
  },
})

export const getGenresIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GenreSingleSchema['~standard'] },
})

export const getPlatformsHandler = defineHandler({
  query: {
    '~standard': type({
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PlatformSchema).array(),
    })['~standard'],
  },
})

export const getPlatformsListsParentsHandler = defineHandler({
  query: {
    '~standard': type({
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PlatformParentSingleSchema).array(),
    })['~standard'],
  },
})

export const getPlatformsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PlatformSingleSchema['~standard'] },
})

export const getPublishersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PublisherSchema).array(),
    })['~standard'],
  },
})

export const getPublishersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PublisherSingleSchema['~standard'] },
})

export const getStoresHandler = defineHandler({
  query: {
    '~standard': type({
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(StoreSchema).array(),
    })['~standard'],
  },
})

export const getStoresIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': StoreSingleSchema['~standard'] },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TagSchema).array(),
    })['~standard'],
  },
})

export const getTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TagSingleSchema['~standard'] },
})
