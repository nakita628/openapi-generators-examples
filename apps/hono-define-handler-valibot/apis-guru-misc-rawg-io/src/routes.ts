import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeveloperSchema = v.object({
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Developer = v.InferOutput<typeof DeveloperSchema>

export const DeveloperSingleSchema = v.object({
  description: v.optional(v.string()),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type DeveloperSingle = v.InferOutput<typeof DeveloperSingleSchema>

export const GameSchema = v.object({
  added: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  added_by_status: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  background_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  esrb_rating: v.optional(
    v.nullable(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          name: v.picklist([
            'Everyone',
            'Everyone 10+',
            'Teen',
            'Mature',
            'Adults Only',
            'Rating Pending',
          ]),
          slug: v.picklist([
            'everyone',
            'everyone-10-plus',
            'teen',
            'mature',
            'adults-only',
            'rating-pending',
          ]),
        }),
      ),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  metacritic: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true }))),
  platforms: v.optional(
    v.array(
      v.partial(
        v.object({
          platform: v.partial(
            v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
          ),
          released_at: v.nullable(v.string()),
          requirements: v.nullable(
            v.partial(v.object({ minimum: v.string(), recommended: v.string() })),
          ),
        }),
      ),
    ),
  ),
  playtime: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('in hours'),
      v.metadata({ readOnly: true }),
    ),
  ),
  rating: v.number(),
  rating_top: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ratings: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  ratings_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  released: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  reviews_text_count: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
  suggestions_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  tba: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Game = v.InferOutput<typeof GameSchema>

export const GamePersonListSchema = v.object({
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type GamePersonList = v.InferOutput<typeof GamePersonListSchema>

export const GamePlatformMetacriticSchema = v.partial(
  v.object({
    metascore: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    url: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  }),
)

export type GamePlatformMetacritic = v.InferOutput<typeof GamePlatformMetacriticSchema>

export const GameSingleSchema = v.object({
  achievements_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  added: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  added_by_status: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  additions_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  alternative_names: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))),
      v.metadata({ readOnly: true }),
    ),
  ),
  background_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  background_image_additional: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  creators_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  esrb_rating: v.optional(
    v.nullable(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          name: v.picklist([
            'Everyone',
            'Everyone 10+',
            'Teen',
            'Mature',
            'Adults Only',
            'Rating Pending',
          ]),
          slug: v.picklist([
            'everyone',
            'everyone-10-plus',
            'teen',
            'mature',
            'adults-only',
            'rating-pending',
          ]),
        }),
      ),
    ),
  ),
  game_series_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  metacritic: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  metacritic_platforms: v.optional(
    v.pipe(v.array(GamePlatformMetacriticSchema), v.metadata({ readOnly: true })),
  ),
  metacritic_url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'For example "http://www.metacritic.com/game/playstation-4/the-witcher-3-wild-hunt"',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  movies_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true }))),
  name_original: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  parent_achievements_count: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  parents_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  platforms: v.optional(
    v.array(
      v.partial(
        v.object({
          platform: v.partial(
            v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
          ),
          released_at: v.nullable(v.string()),
          requirements: v.nullable(
            v.partial(v.object({ minimum: v.string(), recommended: v.string() })),
          ),
        }),
      ),
    ),
  ),
  playtime: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('in hours'),
      v.metadata({ readOnly: true }),
    ),
  ),
  rating: v.number(),
  rating_top: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ratings: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  ratings_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  reactions: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  reddit_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  reddit_description: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  reddit_logo: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  reddit_name: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  reddit_url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('For example "https://www.reddit.com/r/uncharted/" or "uncharted"'),
      v.metadata({ readOnly: true }),
    ),
  ),
  released: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  reviews_text_count: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  screenshots_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
  suggestions_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  tba: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  twitch_count: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  website: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  youtube_count: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type GameSingle = v.InferOutput<typeof GameSingleSchema>

export const GameStoreFullSchema = v.object({
  game_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  store_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(500)),
})

export type GameStoreFull = v.InferOutput<typeof GameStoreFullSchema>

export const GenreSchema = v.object({
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Genre = v.InferOutput<typeof GenreSchema>

export const GenreSingleSchema = v.object({
  description: v.optional(v.string()),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type GenreSingle = v.InferOutput<typeof GenreSingleSchema>

export const MovieSchema = v.partial(
  v.object({
    data: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    preview: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type Movie = v.InferOutput<typeof MovieSchema>

export const ParentAchievementSchema = v.partial(
  v.object({
    description: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    percent: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type ParentAchievement = v.InferOutput<typeof ParentAchievementSchema>

export const PersonSchema = v.object({
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Person = v.InferOutput<typeof PersonSchema>

export const PersonSingleSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  rating: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  rating_top: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  reviews_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type PersonSingle = v.InferOutput<typeof PersonSingleSchema>

export const PlatformSchema = v.object({
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(
    v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
  ),
  image_background: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
  year_end: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  ),
  year_start: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  ),
})

export type Platform = v.InferOutput<typeof PlatformSchema>

export const PlatformParentSingleSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  platforms: v.array(PlatformSchema),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type PlatformParentSingle = v.InferOutput<typeof PlatformParentSingleSchema>

export const PlatformSingleSchema = v.object({
  description: v.optional(v.string()),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(
    v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
  ),
  image_background: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
  year_end: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  ),
  year_start: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  ),
})

export type PlatformSingle = v.InferOutput<typeof PlatformSingleSchema>

export const PositionSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const PublisherSchema = v.object({
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Publisher = v.InferOutput<typeof PublisherSchema>

export const PublisherSingleSchema = v.object({
  description: v.optional(v.string()),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type PublisherSingle = v.InferOutput<typeof PublisherSingleSchema>

export const RedditSchema = v.partial(
  v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    image: v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    text: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    url: v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    username: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    username_url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Reddit = v.InferOutput<typeof RedditSchema>

export const ScreenShotSchema = v.pipe(
  v.object({
    height: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    hidden: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Set image as hidden or visible.'),
    ),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    image: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('An image file with size up to 20 MB.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    width: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ examples: [{ hidden: false, image: '@image.jpg' }] }),
)

export type ScreenShot = v.InferOutput<typeof ScreenShotSchema>

export const StoreSchema = v.object({
  domain: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Store = v.InferOutput<typeof StoreSchema>

export const StoreSingleSchema = v.object({
  description: v.optional(v.string()),
  domain: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type StoreSingle = v.InferOutput<typeof StoreSingleSchema>

export const TagSchema = v.object({
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  language: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Tag = v.InferOutput<typeof TagSchema>

export const TagSingleSchema = v.object({
  description: v.optional(v.string()),
  games_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image_background: v.optional(
    v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type TagSingle = v.InferOutput<typeof TagSingleSchema>

export const TwitchSchema = v.partial(
  v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    description: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    external_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    language: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    published: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    thumbnail: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      v.metadata({ readOnly: true }),
    ),
    view_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  }),
)

export type Twitch = v.InferOutput<typeof TwitchSchema>

export const YoutubeSchema = v.partial(
  v.object({
    channel_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    channel_title: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    comments_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    description: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    dislike_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    external_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    favorite_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    like_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    thumbnails: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    view_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  }),
)

export type Youtube = v.InferOutput<typeof YoutubeSchema>

export const getCreatorRolesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PositionSchema),
  }),
})

export const getCreatorsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PersonSchema),
  }),
})

export const getCreatorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PersonSingleSchema,
})

export const getDevelopersHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeveloperSchema),
  }),
})

export const getDevelopersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeveloperSingleSchema,
})

export const getGamesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      search_precise: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search_exact: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      parent_platforms: v.string(),
      platforms: v.string(),
      stores: v.string(),
      developers: v.string(),
      publishers: v.string(),
      genres: v.string(),
      tags: v.string(),
      creators: v.string(),
      dates: v.string(),
      updated: v.string(),
      platforms_count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      metacritic: v.string(),
      exclude_collection: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      exclude_additions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      exclude_parents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      exclude_game_series: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      exclude_stores: v.string(),
      ordering: v.string(),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GameSchema),
  }),
})

export const getGamesGamePkAdditionsHandler = defineHandler({
  param: v.object({ game_pk: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GameSchema),
  }),
})

export const getGamesGamePkDevelopmentTeamHandler = defineHandler({
  param: v.object({ game_pk: v.string() }),
  query: v.partial(
    v.object({
      ordering: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GamePersonListSchema),
  }),
})

export const getGamesGamePkGameSeriesHandler = defineHandler({
  param: v.object({ game_pk: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GameSchema),
  }),
})

export const getGamesGamePkParentGamesHandler = defineHandler({
  param: v.object({ game_pk: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GameSchema),
  }),
})

export const getGamesGamePkScreenshotsHandler = defineHandler({
  param: v.object({ game_pk: v.string() }),
  query: v.partial(
    v.object({
      ordering: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ScreenShotSchema),
  }),
})

export const getGamesGamePkStoresHandler = defineHandler({
  param: v.object({ game_pk: v.string() }),
  query: v.partial(
    v.object({
      ordering: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GameStoreFullSchema),
  }),
})

export const getGamesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GameSingleSchema,
})

export const getGamesIdAchievementsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ParentAchievementSchema,
})

export const getGamesIdMoviesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MovieSchema,
})

export const getGamesIdRedditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RedditSchema,
})

export const getGamesIdSuggestedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GameSingleSchema,
})

export const getGamesIdTwitchHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TwitchSchema,
})

export const getGamesIdYoutubeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: YoutubeSchema,
})

export const getGenresHandler = defineHandler({
  query: v.partial(
    v.object({
      ordering: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GenreSchema),
  }),
})

export const getGenresIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: GenreSingleSchema,
})

export const getPlatformsHandler = defineHandler({
  query: v.partial(
    v.object({
      ordering: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PlatformSchema),
  }),
})

export const getPlatformsListsParentsHandler = defineHandler({
  query: v.partial(
    v.object({
      ordering: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PlatformParentSingleSchema),
  }),
})

export const getPlatformsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PlatformSingleSchema,
})

export const getPublishersHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PublisherSchema),
  }),
})

export const getPublishersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PublisherSingleSchema,
})

export const getStoresHandler = defineHandler({
  query: v.partial(
    v.object({
      ordering: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(StoreSchema),
  }),
})

export const getStoresIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: StoreSingleSchema,
})

export const getTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TagSchema),
  }),
})

export const getTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TagSingleSchema,
})
