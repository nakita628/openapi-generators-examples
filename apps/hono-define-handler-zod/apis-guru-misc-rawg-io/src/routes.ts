import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeveloperSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Developer = z.infer<typeof DeveloperSchema>

export const DeveloperSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type DeveloperSingle = z.infer<typeof DeveloperSingleSchema>

export const GameSchema = z.object({
  added: z.int().meta({ readOnly: true }).exactOptional(),
  added_by_status: z.object({}).meta({ readOnly: true }).exactOptional(),
  background_image: z.url().meta({ readOnly: true }).exactOptional(),
  esrb_rating: z
    .object({
      id: z.int().exactOptional(),
      name: z
        .enum(['Everyone', 'Everyone 10+', 'Teen', 'Mature', 'Adults Only', 'Rating Pending'])
        .exactOptional(),
      slug: z
        .enum(['everyone', 'everyone-10-plus', 'teen', 'mature', 'adults-only', 'rating-pending'])
        .exactOptional(),
    })
    .nullable()
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  metacritic: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  platforms: z
    .array(
      z.object({
        platform: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            slug: z.string().exactOptional(),
          })
          .exactOptional(),
        released_at: z.string().nullable().exactOptional(),
        requirements: z
          .object({ minimum: z.string().exactOptional(), recommended: z.string().exactOptional() })
          .nullable()
          .exactOptional(),
      }),
    )
    .exactOptional(),
  playtime: z.int().meta({ description: 'in hours', readOnly: true }).exactOptional(),
  rating: z.number(),
  rating_top: z.int().meta({ readOnly: true }).exactOptional(),
  ratings: z.object({}).meta({ readOnly: true }).exactOptional(),
  ratings_count: z.int().meta({ readOnly: true }).exactOptional(),
  released: z.iso.date().meta({ readOnly: true }).exactOptional(),
  reviews_text_count: z.string().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  suggestions_count: z.int().meta({ readOnly: true }).exactOptional(),
  tba: z.boolean().meta({ readOnly: true }).exactOptional(),
  updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const GamePersonListSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type GamePersonList = z.infer<typeof GamePersonListSchema>

export const GamePlatformMetacriticSchema = z.object({
  metascore: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.string().min(1).meta({ readOnly: true }).exactOptional(),
})

export type GamePlatformMetacritic = z.infer<typeof GamePlatformMetacriticSchema>

export const GameSingleSchema = z.object({
  achievements_count: z.int().meta({ readOnly: true }).exactOptional(),
  added: z.int().meta({ readOnly: true }).exactOptional(),
  added_by_status: z.object({}).meta({ readOnly: true }).exactOptional(),
  additions_count: z.int().meta({ readOnly: true }).exactOptional(),
  alternative_names: z.array(z.string().min(1).max(200)).meta({ readOnly: true }).exactOptional(),
  background_image: z.url().meta({ readOnly: true }).exactOptional(),
  background_image_additional: z.string().meta({ readOnly: true }).exactOptional(),
  creators_count: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  esrb_rating: z
    .object({
      id: z.int().exactOptional(),
      name: z
        .enum(['Everyone', 'Everyone 10+', 'Teen', 'Mature', 'Adults Only', 'Rating Pending'])
        .exactOptional(),
      slug: z
        .enum(['everyone', 'everyone-10-plus', 'teen', 'mature', 'adults-only', 'rating-pending'])
        .exactOptional(),
    })
    .nullable()
    .exactOptional(),
  game_series_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  metacritic: z.int().meta({ readOnly: true }).exactOptional(),
  metacritic_platforms: z
    .array(GamePlatformMetacriticSchema)
    .meta({ readOnly: true })
    .exactOptional(),
  metacritic_url: z
    .string()
    .min(1)
    .meta({
      description:
        'For example "http://www.metacritic.com/game/playstation-4/the-witcher-3-wild-hunt"',
      readOnly: true,
    })
    .exactOptional(),
  movies_count: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  name_original: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  parent_achievements_count: z.string().meta({ readOnly: true }).exactOptional(),
  parents_count: z.int().meta({ readOnly: true }).exactOptional(),
  platforms: z
    .array(
      z.object({
        platform: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            slug: z.string().exactOptional(),
          })
          .exactOptional(),
        released_at: z.string().nullable().exactOptional(),
        requirements: z
          .object({ minimum: z.string().exactOptional(), recommended: z.string().exactOptional() })
          .nullable()
          .exactOptional(),
      }),
    )
    .exactOptional(),
  playtime: z.int().meta({ description: 'in hours', readOnly: true }).exactOptional(),
  rating: z.number(),
  rating_top: z.int().meta({ readOnly: true }).exactOptional(),
  ratings: z.object({}).meta({ readOnly: true }).exactOptional(),
  ratings_count: z.int().meta({ readOnly: true }).exactOptional(),
  reactions: z.object({}).meta({ readOnly: true }).exactOptional(),
  reddit_count: z.int().meta({ readOnly: true }).exactOptional(),
  reddit_description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  reddit_logo: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  reddit_name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  reddit_url: z
    .string()
    .min(1)
    .meta({
      description: 'For example "https://www.reddit.com/r/uncharted/" or "uncharted"',
      readOnly: true,
    })
    .exactOptional(),
  released: z.iso.date().meta({ readOnly: true }).exactOptional(),
  reviews_text_count: z.string().meta({ readOnly: true }).exactOptional(),
  screenshots_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  suggestions_count: z.int().meta({ readOnly: true }).exactOptional(),
  tba: z.boolean().meta({ readOnly: true }).exactOptional(),
  twitch_count: z.string().meta({ readOnly: true }).exactOptional(),
  updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  website: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  youtube_count: z.string().meta({ readOnly: true }).exactOptional(),
})

export type GameSingle = z.infer<typeof GameSingleSchema>

export const GameStoreFullSchema = z.object({
  game_id: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  store_id: z.string().meta({ readOnly: true }).exactOptional(),
  url: z.url().min(1).max(500),
})

export type GameStoreFull = z.infer<typeof GameStoreFullSchema>

export const GenreSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Genre = z.infer<typeof GenreSchema>

export const GenreSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type GenreSingle = z.infer<typeof GenreSingleSchema>

export const MovieSchema = z.object({
  data: z.object({}).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  preview: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Movie = z.infer<typeof MovieSchema>

export const ParentAchievementSchema = z.object({
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  percent: z.string().meta({ readOnly: true }).exactOptional(),
})

export type ParentAchievement = z.infer<typeof ParentAchievementSchema>

export const PersonSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Person = z.infer<typeof PersonSchema>

export const PersonSingleSchema = z.object({
  description: z.string().min(1).exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1),
  rating: z.string().meta({ readOnly: true }).exactOptional(),
  rating_top: z.int().meta({ readOnly: true }).exactOptional(),
  reviews_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type PersonSingle = z.infer<typeof PersonSingleSchema>

export const PlatformSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().nullable().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  year_end: z.int().min(0).max(32767).nullable().exactOptional(),
  year_start: z.int().min(0).max(32767).nullable().exactOptional(),
})

export type Platform = z.infer<typeof PlatformSchema>

export const PlatformParentSingleSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  platforms: z.array(PlatformSchema),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type PlatformParentSingle = z.infer<typeof PlatformParentSingleSchema>

export const PlatformSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().nullable().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  year_end: z.int().min(0).max(32767).nullable().exactOptional(),
  year_start: z.int().min(0).max(32767).nullable().exactOptional(),
})

export type PlatformSingle = z.infer<typeof PlatformSingleSchema>

export const PositionSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Position = z.infer<typeof PositionSchema>

export const PublisherSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Publisher = z.infer<typeof PublisherSchema>

export const PublisherSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type PublisherSingle = z.infer<typeof PublisherSingleSchema>

export const RedditSchema = z.object({
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  text: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  url: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  username: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  username_url: z.url().min(1).meta({ readOnly: true }).exactOptional(),
})

export type Reddit = z.infer<typeof RedditSchema>

export const ScreenShotSchema = z
  .object({
    height: z.int().meta({ readOnly: true }).exactOptional(),
    hidden: z
      .boolean()
      .default(false)
      .meta({ description: 'Set image as hidden or visible.' })
      .exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    image: z
      .url()
      .meta({ description: 'An image file with size up to 20 MB.', readOnly: true })
      .exactOptional(),
    width: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ examples: [{ hidden: false, image: '@image.jpg' }] })

export type ScreenShot = z.infer<typeof ScreenShotSchema>

export const StoreSchema = z.object({
  domain: z.string().max(255).nullable().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Store = z.infer<typeof StoreSchema>

export const StoreSingleSchema = z.object({
  description: z.string().exactOptional(),
  domain: z.string().max(255).nullable().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type StoreSingle = z.infer<typeof StoreSingleSchema>

export const TagSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  language: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TagSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type TagSingle = z.infer<typeof TagSingleSchema>

export const TwitchSchema = z.object({
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  external_id: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  language: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  published: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  thumbnail: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  view_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Twitch = z.infer<typeof TwitchSchema>

export const YoutubeSchema = z.object({
  channel_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  channel_title: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  comments_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  dislike_count: z.int().meta({ readOnly: true }).exactOptional(),
  external_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  favorite_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  like_count: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  thumbnails: z.object({}).meta({ readOnly: true }).exactOptional(),
  view_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Youtube = z.infer<typeof YoutubeSchema>

export const getCreatorRolesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PositionSchema),
  }),
})

export const getCreatorsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PersonSchema),
  }),
})

export const getCreatorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PersonSingleSchema,
})

export const getDevelopersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(DeveloperSchema),
  }),
})

export const getDevelopersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeveloperSingleSchema,
})

export const getGamesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    search_precise: z.stringbool().exactOptional(),
    search_exact: z.stringbool().exactOptional(),
    parent_platforms: z.string().exactOptional(),
    platforms: z.string().exactOptional(),
    stores: z.string().exactOptional(),
    developers: z.string().exactOptional(),
    publishers: z.string().exactOptional(),
    genres: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    creators: z.string().exactOptional(),
    dates: z.string().exactOptional(),
    updated: z.string().exactOptional(),
    platforms_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    metacritic: z.string().exactOptional(),
    exclude_collection: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    exclude_additions: z.stringbool().exactOptional(),
    exclude_parents: z.stringbool().exactOptional(),
    exclude_game_series: z.stringbool().exactOptional(),
    exclude_stores: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GameSchema),
  }),
})

export const getGamesGamePkAdditionsHandler = defineHandler({
  param: z.object({ game_pk: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GameSchema),
  }),
})

export const getGamesGamePkDevelopmentTeamHandler = defineHandler({
  param: z.object({ game_pk: z.string() }),
  query: z.object({
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GamePersonListSchema),
  }),
})

export const getGamesGamePkGameSeriesHandler = defineHandler({
  param: z.object({ game_pk: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GameSchema),
  }),
})

export const getGamesGamePkParentGamesHandler = defineHandler({
  param: z.object({ game_pk: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GameSchema),
  }),
})

export const getGamesGamePkScreenshotsHandler = defineHandler({
  param: z.object({ game_pk: z.string() }),
  query: z.object({
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ScreenShotSchema),
  }),
})

export const getGamesGamePkStoresHandler = defineHandler({
  param: z.object({ game_pk: z.string() }),
  query: z.object({
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GameStoreFullSchema),
  }),
})

export const getGamesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GameSingleSchema,
})

export const getGamesIdAchievementsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ParentAchievementSchema,
})

export const getGamesIdMoviesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MovieSchema,
})

export const getGamesIdRedditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RedditSchema,
})

export const getGamesIdSuggestedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GameSingleSchema,
})

export const getGamesIdTwitchHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TwitchSchema,
})

export const getGamesIdYoutubeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: YoutubeSchema,
})

export const getGenresHandler = defineHandler({
  query: z.object({
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GenreSchema),
  }),
})

export const getGenresIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GenreSingleSchema,
})

export const getPlatformsHandler = defineHandler({
  query: z.object({
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PlatformSchema),
  }),
})

export const getPlatformsListsParentsHandler = defineHandler({
  query: z.object({
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PlatformParentSingleSchema),
  }),
})

export const getPlatformsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PlatformSingleSchema,
})

export const getPublishersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PublisherSchema),
  }),
})

export const getPublishersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PublisherSingleSchema,
})

export const getStoresHandler = defineHandler({
  query: z.object({
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(StoreSchema),
  }),
})

export const getStoresIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: StoreSingleSchema,
})

export const getTagsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(TagSchema),
  }),
})

export const getTagsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TagSingleSchema,
})
