import * as v from 'valibot'

export const DeveloperSchema = v.pipe(
  v.object({
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Developer' }),
)

export type Developer = v.InferOutput<typeof DeveloperSchema>

export const DeveloperSingleSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'DeveloperSingle' }),
)

export type DeveloperSingle = v.InferOutput<typeof DeveloperSingleSchema>

export const GameSchema = v.pipe(
  v.object({
    added: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    added_by_status: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
    background_image: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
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
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    metacritic: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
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
  }),
  v.metadata({ ref: 'Game' }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const GamePersonListSchema = v.pipe(
  v.object({
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'GamePersonList' }),
)

export type GamePersonList = v.InferOutput<typeof GamePersonListSchema>

export const GamePlatformMetacriticSchema = v.pipe(
  v.partial(
    v.object({
      metascore: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      url: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'GamePlatformMetacritic' }),
)

export type GamePlatformMetacritic = v.InferOutput<typeof GamePlatformMetacriticSchema>

export const GameSingleSchema = v.pipe(
  v.object({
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
    background_image: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    ),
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
    movies_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    name: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    ),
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
    reddit_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'GameSingle' }),
)

export type GameSingle = v.InferOutput<typeof GameSingleSchema>

export const GameStoreFullSchema = v.pipe(
  v.object({
    game_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    store_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(500)),
  }),
  v.metadata({ ref: 'GameStoreFull' }),
)

export type GameStoreFull = v.InferOutput<typeof GameStoreFullSchema>

export const GenreSchema = v.pipe(
  v.object({
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Genre' }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const GenreSingleSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'GenreSingle' }),
)

export type GenreSingle = v.InferOutput<typeof GenreSingleSchema>

export const MovieSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.object({}), v.metadata({ readOnly: true })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      preview: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Movie' }),
)

export type Movie = v.InferOutput<typeof MovieSchema>

export const ParentAchievementSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      percent: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'ParentAchievement' }),
)

export type ParentAchievement = v.InferOutput<typeof ParentAchievementSchema>

export const PersonSchema = v.pipe(
  v.object({
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const PersonSingleSchema = v.pipe(
  v.object({
    description: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'PersonSingle' }),
)

export type PersonSingle = v.InferOutput<typeof PersonSingleSchema>

export const PlatformSchema = v.pipe(
  v.object({
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    image: v.optional(
      v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
    ),
    image_background: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Platform' }),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const PlatformParentSingleSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    platforms: v.array(PlatformSchema),
    slug: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'PlatformParentSingle' }),
)

export type PlatformParentSingle = v.InferOutput<typeof PlatformParentSingleSchema>

export const PlatformSingleSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    image: v.optional(
      v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
    ),
    image_background: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'PlatformSingle' }),
)

export type PlatformSingle = v.InferOutput<typeof PlatformSingleSchema>

export const PositionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Position' }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const PublisherSchema = v.pipe(
  v.object({
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Publisher' }),
)

export type Publisher = v.InferOutput<typeof PublisherSchema>

export const PublisherSingleSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'PublisherSingle' }),
)

export type PublisherSingle = v.InferOutput<typeof PublisherSingleSchema>

export const RedditSchema = v.pipe(
  v.partial(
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
      image: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1)),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      text: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      url: v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      username: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      username_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Reddit' }),
)

export type Reddit = v.InferOutput<typeof RedditSchema>

export const ScreenShotSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ScreenShot' }),
)

export type ScreenShot = v.InferOutput<typeof ScreenShotSchema>

export const StoreSchema = v.pipe(
  v.object({
    domain: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Store' }),
)

export type Store = v.InferOutput<typeof StoreSchema>

export const StoreSingleSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    domain: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'StoreSingle' }),
)

export type StoreSingle = v.InferOutput<typeof StoreSingleSchema>

export const TagSchema = v.pipe(
  v.object({
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagSingleSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    games_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'TagSingle' }),
)

export type TagSingle = v.InferOutput<typeof TagSingleSchema>

export const TwitchSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Twitch' }),
)

export type Twitch = v.InferOutput<typeof TwitchSchema>

export const YoutubeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Youtube' }),
)

export type Youtube = v.InferOutput<typeof YoutubeSchema>
