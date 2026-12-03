import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserAnimeListStatusFilterSchema = Schema.Literals([
  'all',
  'watching',
  'completed',
  'onhold',
  'dropped',
  'plantowatch',
]).annotate({ description: "User's anime list status filter options" })

export type UserAnimeListStatusFilter = Schema.Schema.Type<typeof UserAnimeListStatusFilterSchema>

export const AnimeSearchQueryOrderbySchema = Schema.Literals([
  'mal_id',
  'title',
  'start_date',
  'end_date',
  'episodes',
  'score',
  'scored_by',
  'rank',
  'popularity',
  'members',
  'favorites',
]).annotate({ description: 'Available Anime order_by properties' })

export type AnimeSearchQueryOrderby = Schema.Schema.Type<typeof AnimeSearchQueryOrderbySchema>

export const AnimeSearchQueryRatingSchema = Schema.Literals([
  'g',
  'pg',
  'pg13',
  'r17',
  'r',
  'rx',
]).annotate({
  description:
    'Available Anime audience ratings<br><br><b>Ratings</b><br><ul><li>G - All Ages</li><li>PG - Children</li><li>PG-13 - Teens 13 or older</li><li>R - 17+ (violence & profanity)</li><li>R+ - Mild Nudity</li><li>Rx - Hentai</li></ul>',
})

export type AnimeSearchQueryRating = Schema.Schema.Type<typeof AnimeSearchQueryRatingSchema>

export const AnimeSearchQueryStatusSchema = Schema.Literals([
  'airing',
  'complete',
  'upcoming',
]).annotate({ description: 'Available Anime statuses' })

export type AnimeSearchQueryStatus = Schema.Schema.Type<typeof AnimeSearchQueryStatusSchema>

export const AnimeTypesSchema = Schema.Literals([
  'TV',
  'OVA',
  'Movie',
  'Special',
  'ONA',
  'Music',
  'CM',
  'PV',
  'TV Special',
]).annotate({ description: 'Anime Type' })

export type AnimeTypes = Schema.Schema.Type<typeof AnimeTypesSchema>

export const AnimeSearchQueryTypeSchema = AnimeTypesSchema.annotate({
  description: 'Available Anime types',
})

export type AnimeSearchQueryType = Schema.Schema.Type<typeof AnimeSearchQueryTypeSchema>

export const CharactersSearchQueryOrderbySchema = Schema.Literals([
  'mal_id',
  'name',
  'favorites',
]).annotate({ description: 'Available Character order_by properties' })

export type CharactersSearchQueryOrderby = Schema.Schema.Type<
  typeof CharactersSearchQueryOrderbySchema
>

export const ClubSearchQueryCategorySchema = Schema.Literals([
  'anime',
  'manga',
  'actors_and_artists',
  'characters',
  'cities_and_neighborhoods',
  'companies',
  'conventions',
  'games',
  'japan',
  'music',
  'other',
  'schools',
]).annotate({ description: 'Club Search Query Category' })

export type ClubSearchQueryCategory = Schema.Schema.Type<typeof ClubSearchQueryCategorySchema>

export const ClubSearchQueryOrderbySchema = Schema.Literals([
  'mal_id',
  'name',
  'members_count',
  'created',
]).annotate({ description: 'Club Search Query OrderBy' })

export type ClubSearchQueryOrderby = Schema.Schema.Type<typeof ClubSearchQueryOrderbySchema>

export const ClubSearchQueryTypeSchema = Schema.Literals(['public', 'private', 'secret']).annotate({
  description: 'Club Search Query Type',
})

export type ClubSearchQueryType = Schema.Schema.Type<typeof ClubSearchQueryTypeSchema>

export const UsersSearchQueryGenderSchema = Schema.Literals([
  'any',
  'male',
  'female',
  'nonbinary',
]).annotate({ description: 'Users Search Query Gender.' })

export type UsersSearchQueryGender = Schema.Schema.Type<typeof UsersSearchQueryGenderSchema>

export const GenreQueryFilterSchema = Schema.Literals([
  'genres',
  'explicit_genres',
  'themes',
  'demographics',
]).annotate({ description: 'Filter genres by type' })

export type GenreQueryFilter = Schema.Schema.Type<typeof GenreQueryFilterSchema>

export const MagazinesQueryOrderbySchema = Schema.Literals(['mal_id', 'name', 'count']).annotate({
  description: 'Order by magazine data',
})

export type MagazinesQueryOrderby = Schema.Schema.Type<typeof MagazinesQueryOrderbySchema>

export const UserMangaListStatusFilterSchema = Schema.Literals([
  'all',
  'reading',
  'completed',
  'onhold',
  'dropped',
  'plantoread',
]).annotate({ description: "User's anime list status filter options" })

export type UserMangaListStatusFilter = Schema.Schema.Type<typeof UserMangaListStatusFilterSchema>

export const MangaSearchQueryOrderbySchema = Schema.Literals([
  'mal_id',
  'title',
  'start_date',
  'end_date',
  'chapters',
  'volumes',
  'score',
  'scored_by',
  'rank',
  'popularity',
  'members',
  'favorites',
]).annotate({ description: 'Available Manga order_by properties' })

export type MangaSearchQueryOrderby = Schema.Schema.Type<typeof MangaSearchQueryOrderbySchema>

export const MangaSearchQueryStatusSchema = Schema.Literals([
  'publishing',
  'complete',
  'hiatus',
  'discontinued',
  'upcoming',
]).annotate({ description: 'Available Manga statuses' })

export type MangaSearchQueryStatus = Schema.Schema.Type<typeof MangaSearchQueryStatusSchema>

export const MangaSearchQueryTypeSchema = Schema.Literals([
  'manga',
  'novel',
  'lightnovel',
  'oneshot',
  'doujin',
  'manhwa',
  'manhua',
]).annotate({ description: 'Available Manga types' })

export type MangaSearchQueryType = Schema.Schema.Type<typeof MangaSearchQueryTypeSchema>

export const PeopleSearchQueryOrderbySchema = Schema.Literals([
  'mal_id',
  'name',
  'birthday',
  'favorites',
]).annotate({ description: 'Available People order_by properties' })

export type PeopleSearchQueryOrderby = Schema.Schema.Type<typeof PeopleSearchQueryOrderbySchema>

export const ProducersQueryOrderbySchema = Schema.Literals([
  'mal_id',
  'count',
  'favorites',
  'established',
]).annotate({ description: 'Producers Search Query Order By' })

export type ProducersQueryOrderby = Schema.Schema.Type<typeof ProducersQueryOrderbySchema>

export const SearchQuerySortSchema = Schema.Literals(['desc', 'asc']).annotate({
  description: 'Search query sort direction',
})

export type SearchQuerySort = Schema.Schema.Type<typeof SearchQuerySortSchema>

export const TopAnimeFilterSchema = Schema.Literals([
  'airing',
  'upcoming',
  'bypopularity',
  'favorite',
]).annotate({ description: 'Top items filter types' })

export type TopAnimeFilter = Schema.Schema.Type<typeof TopAnimeFilterSchema>

export const TopMangaFilterSchema = Schema.Literals([
  'publishing',
  'upcoming',
  'bypopularity',
  'favorite',
]).annotate({ description: 'Top items filter types' })

export type TopMangaFilter = Schema.Schema.Type<typeof TopMangaFilterSchema>

export const TopReviewsTypeEnumSchema = Schema.Literals(['anime', 'manga']).annotate({
  description: 'The type of reviews to filter by. Defaults to anime.',
})

export type TopReviewsTypeEnum = Schema.Schema.Type<typeof TopReviewsTypeEnumSchema>

export const PaginationSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    Schema.Struct({
      last_visible_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      has_next_page: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const AnimeEpisodesSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          mal_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "MyAnimeList URL. This is the URL of the episode's video. If there is no video url, this will be null.",
            }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
          title_japanese: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Title Japanese' }),
          ),
          title_romanji: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'title_romanji' }),
          ),
          aired: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Aired Date ISO8601' }),
          ),
          score: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Aggregated episode score (1.00 - 5.00) based on MyAnimeList user voting',
            }),
          ),
          filler: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Filler episode' })),
          recap: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Recap episode' })),
          forum_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Episode discussion forum URL' }),
          ),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Anime Episodes Resource' })

export type AnimeEpisodes = Schema.Schema.Type<typeof AnimeEpisodesSchema>

export const CommonImagesSchema = Schema.Struct({
  jpg: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
    }).annotate({ description: 'Available images in JPG' }),
  ),
})

export type CommonImages = Schema.Schema.Type<typeof CommonImagesSchema>

export const NewsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        mal_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
        ),
        url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
        date: Schema.optionalKey(Schema.String.annotate({ description: 'Post Date ISO8601' })),
        author_username: Schema.optionalKey(
          Schema.String.annotate({ description: 'Author MyAnimeList Username' }),
        ),
        author_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'Author Profile URL' }),
        ),
        forum_url: Schema.optionalKey(Schema.String.annotate({ description: 'Forum topic URL' })),
        images: Schema.optionalKey(CommonImagesSchema),
        comments: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Comment count' }),
        ),
        excerpt: Schema.optionalKey(Schema.String.annotate({ description: 'Excerpt' })),
      }),
    ),
  ),
})

export type News = Schema.Schema.Type<typeof NewsSchema>

export const AnimeNewsSchema = (() => {
  const M0 = PaginationSchema
  const M1 = NewsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Anime News Resource' })

export type AnimeNews = Schema.Schema.Type<typeof AnimeNewsSchema>

export const AnimeVideosEpisodesSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          mal_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'MyAnimeList ID or Episode Number',
            }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Episode Title' })),
          episode: Schema.optionalKey(Schema.String.annotate({ description: 'Episode Subtitle' })),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'Episode Page URL' })),
          images: Schema.optionalKey(CommonImagesSchema),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Anime Videos Episodes Resource' })

export type AnimeVideosEpisodes = Schema.Schema.Type<typeof AnimeVideosEpisodesSchema>

export const CharacterPicturesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        image_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Default JPG Image Size URL' }),
        ),
        large_image_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Large JPG Image Size URL' }),
        ),
      }),
    ),
  ),
}).annotate({ description: 'Character Pictures' })

export type CharacterPictures = Schema.Schema.Type<typeof CharacterPicturesSchema>

export const UserImagesSchema = Schema.Struct({
  jpg: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
    }).annotate({ description: 'Available images in JPG' }),
  ),
  webp: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL WEBP' }),
      ),
    }).annotate({ description: 'Available images in WEBP' }),
  ),
})

export type UserImages = Schema.Schema.Type<typeof UserImagesSchema>

export const ClubMemberSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        username: Schema.optionalKey(Schema.String.annotate({ description: "User's username" })),
        url: Schema.optionalKey(Schema.String.annotate({ description: 'User URL' })),
        images: Schema.optionalKey(UserImagesSchema),
      }),
    ),
  ),
}).annotate({ description: 'Club Member' })

export type ClubMember = Schema.Schema.Type<typeof ClubMemberSchema>

export const MangaNewsSchema = (() => {
  const M0 = PaginationSchema
  const M1 = NewsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Manga News Resource' })

export type MangaNews = Schema.Schema.Type<typeof MangaNewsSchema>

export const MangaImagesSchema = Schema.Struct({
  jpg: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
      small_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Small Image URL JPG' }),
      ),
      large_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
    }).annotate({ description: 'Available images in JPG' }),
  ),
  webp: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL WEBP' }),
      ),
      small_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Small Image URL WEBP' }),
      ),
      large_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL WEBP' }),
      ),
    }).annotate({ description: 'Available images in WEBP' }),
  ),
})

export type MangaImages = Schema.Schema.Type<typeof MangaImagesSchema>

export const MangaPicturesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MangaImagesSchema)),
}).annotate({ description: 'Manga Pictures' })

export type MangaPictures = Schema.Schema.Type<typeof MangaPicturesSchema>

export const PeopleImagesSchema = Schema.Struct({
  jpg: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
    }).annotate({ description: 'Available images in JPG' }),
  ),
})

export type PeopleImages = Schema.Schema.Type<typeof PeopleImagesSchema>

export const PersonPicturesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PeopleImagesSchema)),
}).annotate({ description: 'Character Pictures' })

export type PersonPictures = Schema.Schema.Type<typeof PersonPicturesSchema>

export const AnimeImagesSchema = Schema.Struct({
  jpg: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
      small_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Small Image URL JPG' }),
      ),
      large_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
    }).annotate({ description: 'Available images in JPG' }),
  ),
  webp: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL WEBP' }),
      ),
      small_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Small Image URL WEBP' }),
      ),
      large_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL WEBP' }),
      ),
    }).annotate({ description: 'Available images in WEBP' }),
  ),
})

export type AnimeImages = Schema.Schema.Type<typeof AnimeImagesSchema>

export const TrailerBaseSchema = Schema.Struct({
  youtube_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'YouTube ID' }),
  ),
  url: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'YouTube URL' })),
  embed_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Parsed Embed URL' }),
  ),
}).annotate({ description: 'Youtube Details' })

export type TrailerBase = Schema.Schema.Type<typeof TrailerBaseSchema>

export const TitleSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Title type' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title value' })),
})

export type Title = Schema.Schema.Type<typeof TitleSchema>

export const DaterangeSchema = Schema.Struct({
  from: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Date ISO8601' })),
  to: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Date ISO8601' })),
  prop: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.Struct({
          day: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Day' }),
          ),
          month: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Month' }),
          ),
          year: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Year' }),
          ),
        }).annotate({ description: 'Date Prop From' }),
      ),
      to: Schema.optionalKey(
        Schema.Struct({
          day: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Day' }),
          ),
          month: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Month' }),
          ),
          year: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Year' }),
          ),
        }).annotate({ description: 'Date Prop To' }),
      ),
      string: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Raw parsed string' }),
      ),
    }).annotate({ description: 'Date Prop' }),
  ),
}).annotate({ description: 'Date range' })

export type Daterange = Schema.Schema.Type<typeof DaterangeSchema>

export const BroadcastSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Day of the week' }),
  ),
  time: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Time in 24 hour format' }),
  ),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Timezone (Tz Database format https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)',
    }),
  ),
  string: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Raw parsed broadcast string' }),
  ),
}).annotate({ description: 'Broadcast Details' })

export type Broadcast = Schema.Schema.Type<typeof BroadcastSchema>

export const MalUrlSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of resource' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource Name/Title' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
}).annotate({ description: 'Parsed URL Data' })

export type MalUrl = Schema.Schema.Type<typeof MalUrlSchema>

export const AnimeSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(AnimeImagesSchema),
  trailer: Schema.optionalKey(TrailerBaseSchema),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the entry is pending approval on MAL or not' }),
  ),
  titles: Schema.optionalKey(Schema.Array(TitleSchema).annotate({ description: 'All titles' })),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title', jsonSchemaDeprecated: true }),
  ),
  title_english: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'English Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  title_japanese: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Japanese Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  title_synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Other Titles',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(Schema.NullOr(AnimeTypesSchema)),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Original Material/Source adapted from' }),
  ),
  episodes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Episode count' }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['Finished Airing', 'Currently Airing', 'Not yet aired']),
    ).annotate({ description: 'Airing status' }),
  ),
  airing: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Airing boolean' })),
  aired: Schema.optionalKey(DaterangeSchema),
  duration: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Parsed raw duration' }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'G - All Ages',
        'PG - Children',
        'PG-13 - Teens 13 or older',
        'R - 17+ (violence & profanity)',
        'R+ - Mild Nudity',
        'Rx - Hentai',
      ]),
    ).annotate({ description: 'Anime audience rating' }),
  ),
  score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Score' }),
  ),
  scored_by: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Number of users' }),
  ),
  rank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Ranking' }),
  ),
  popularity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Popularity' }),
  ),
  members: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have added this entry to their list',
    }),
  ),
  favorites: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  synopsis: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Synopsis' })),
  background: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Background' }),
  ),
  season: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['summer', 'winter', 'spring', 'fall'])).annotate({
      description: 'Season',
    }),
  ),
  year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Year' }),
  ),
  broadcast: Schema.optionalKey(BroadcastSchema),
  producers: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  licensors: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  studios: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  explicit_genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  themes: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  demographics: Schema.optionalKey(Schema.Array(MalUrlSchema)),
}).annotate({ description: 'Anime Resource' })

export type Anime = Schema.Schema.Type<typeof AnimeSchema>

export const MangaSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(MangaImagesSchema),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the entry is pending approval on MAL or not' }),
  ),
  titles: Schema.optionalKey(Schema.Array(TitleSchema).annotate({ description: 'All Titles' })),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title', jsonSchemaDeprecated: true }),
  ),
  title_english: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'English Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  title_japanese: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Japanese Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'Manga',
        'Novel',
        'Light Novel',
        'One-shot',
        'Doujinshi',
        'Manhua',
        'Manhwa',
        'OEL',
      ]),
    ).annotate({ description: 'Manga Type' }),
  ),
  chapters: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Chapter count' }),
  ),
  volumes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Volume count' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'Finished',
      'Publishing',
      'On Hiatus',
      'Discontinued',
      'Not yet published',
    ]).annotate({ description: 'Publishing status' }),
  ),
  publishing: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Publishing boolean' })),
  published: Schema.optionalKey(DaterangeSchema),
  score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Score' }),
  ),
  scored_by: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Number of users' }),
  ),
  rank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Ranking' }),
  ),
  popularity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Popularity' }),
  ),
  members: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have added this entry to their list',
    }),
  ),
  favorites: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  synopsis: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Synopsis' })),
  background: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Background' }),
  ),
  authors: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  serializations: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  explicit_genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  themes: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  demographics: Schema.optionalKey(Schema.Array(MalUrlSchema)),
}).annotate({ description: 'Manga Resource' })

export type Manga = Schema.Schema.Type<typeof MangaSchema>

export const CharacterImagesSchema = Schema.Struct({
  jpg: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL JPG' }),
      ),
      small_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Small Image URL JPG' }),
      ),
    }).annotate({ description: 'Available images in JPG' }),
  ),
  webp: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Image URL WEBP' }),
      ),
      small_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Small Image URL WEBP' }),
      ),
    }).annotate({ description: 'Available images in WEBP' }),
  ),
})

export type CharacterImages = Schema.Schema.Type<typeof CharacterImagesSchema>

export const CharacterSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(CharacterImagesSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  name_kanji: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Name' })),
  nicknames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Other Names' }),
  ),
  favorites: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  about: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Biography' })),
}).annotate({ description: 'Character Resource' })

export type Character = Schema.Schema.Type<typeof CharacterSchema>

export const PersonSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  website_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "Person's website URL" }),
  ),
  images: Schema.optionalKey(PeopleImagesSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  given_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Given Name' }),
  ),
  family_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Family Name' }),
  ),
  alternate_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Other Names' }),
  ),
  birthday: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Birthday Date ISO8601' }),
  ),
  favorites: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  about: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Biography' })),
}).annotate({ description: 'Person Resource' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const RandomSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(Schema.Union([AnimeSchema, MangaSchema, CharacterSchema, PersonSchema])),
  ),
}).annotate({ description: 'Random Resources' })

export type Random = Schema.Schema.Type<typeof RandomSchema>

export const PaginationPlusSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    Schema.Struct({
      last_visible_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      has_next_page: Schema.optionalKey(Schema.Boolean),
      current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      items: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
})

export type PaginationPlus = Schema.Schema.Type<typeof PaginationPlusSchema>

export const SchedulesSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(AnimeSchema)) })
  const M1 = PaginationPlusSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Anime resources currently airing' })

export type Schedules = Schema.Schema.Type<typeof SchedulesSchema>

export const UsersSearchSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'MyAnimeList Username' }),
          ),
          images: Schema.optionalKey(UserImagesSchema),
          last_online: Schema.optionalKey(
            Schema.String.annotate({ description: 'Last Online Date ISO8601' }),
          ),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'User Results' })

export type UsersSearch = Schema.Schema.Type<typeof UsersSearchSchema>

export const SeasonsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        year: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Year' }),
        ),
        seasons: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'List of available seasons' }),
        ),
      }),
    ),
  ),
}).annotate({ description: 'List of available seasons' })

export type Seasons = Schema.Schema.Type<typeof SeasonsSchema>

export const AnimeReviewSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList review URL' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Entry type' })),
  reactions: Schema.optionalKey(
    Schema.Struct({
      overall: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Overall reaction count' }),
      ),
      nice: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Nice reaction count' }),
      ),
      love_it: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Love it reaction count' }),
      ),
      funny: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Funny reaction count' }),
      ),
      confusing: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Confusing reaction count' }),
      ),
      informative: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Informative reaction count' }),
      ),
      well_written: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Well written reaction count',
        }),
      ),
      creative: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Creative reaction count' }),
      ),
    }).annotate({ description: 'User reaction count on the review' }),
  ),
  date: Schema.optionalKey(Schema.String.annotate({ description: 'Review created date ISO8601' })),
  review: Schema.optionalKey(Schema.String.annotate({ description: 'Review content' })),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of user votes on the Review',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Review tags' })),
  is_spoiler: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The review contains spoiler' }),
  ),
  is_preliminary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The review was made before the entry was completed' }),
  ),
  episodes_watched: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of episodes watched' }),
  ),
})

export type AnimeReview = Schema.Schema.Type<typeof AnimeReviewSchema>

export const MangaReviewSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList review URL' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Entry type' })),
  reactions: Schema.optionalKey(
    Schema.Struct({
      overall: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Overall reaction count' }),
      ),
      nice: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Nice reaction count' }),
      ),
      love_it: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Love it reaction count' }),
      ),
      funny: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Funny reaction count' }),
      ),
      confusing: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Confusing reaction count' }),
      ),
      informative: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Informative reaction count' }),
      ),
      well_written: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Well written reaction count',
        }),
      ),
      creative: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Creative reaction count' }),
      ),
    }).annotate({ description: 'User reaction count on the review' }),
  ),
  date: Schema.optionalKey(Schema.String.annotate({ description: 'Review created date ISO8601' })),
  review: Schema.optionalKey(Schema.String.annotate({ description: 'Review content' })),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of user votes on the Review',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Review tags' })),
  is_spoiler: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The review contains spoiler' }),
  ),
  is_preliminary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The review was made before the entry was completed' }),
  ),
})

export type MangaReview = Schema.Schema.Type<typeof MangaReviewSchema>

export const ReviewsCollectionSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.Union([AnimeReviewSchema, MangaReviewSchema]))),
}).annotate({ description: 'Anime & Manga Reviews Resource' })

export type ReviewsCollection = Schema.Schema.Type<typeof ReviewsCollectionSchema>

export const UserMetaSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList Username' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList Profile URL' })),
  images: Schema.optionalKey(UserImagesSchema),
})

export type UserMeta = Schema.Schema.Type<typeof UserMetaSchema>

export const UserFriendsSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({ user: Schema.optionalKey(UserMetaSchema) }).fields,
          ...Schema.Struct({
            last_online: Schema.optionalKey(
              Schema.String.annotate({ description: 'Last Online Date ISO8601 format' }),
            ),
            friends_since: Schema.optionalKey(
              Schema.String.annotate({ description: 'Friends Since Date ISO8601 format' }),
            ),
          }).fields,
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'User Friends' })

export type UserFriends = Schema.Schema.Type<typeof UserFriendsSchema>

export const UserClubsSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          mal_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Club Name' })),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'Club URL' })),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'User Clubs' })

export type UserClubs = Schema.Schema.Type<typeof UserClubsSchema>

export const AnimeMetaSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(AnimeImagesSchema),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Entry title' })),
})

export type AnimeMeta = Schema.Schema.Type<typeof AnimeMetaSchema>

export const WatchEpisodesSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          entry: Schema.optionalKey(AnimeMetaSchema),
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                mal_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'MyAnimeList ID' }),
                ),
                url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
                title: Schema.optionalKey(Schema.String.annotate({ description: 'Episode Title' })),
                premium: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'For MyAnimeList Premium Users' }),
                ),
              }),
            ).annotate({ description: 'Recent Episodes (max 2 listed)' }),
          ),
          region_locked: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Region Locked Episode' }),
          ),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Watch Episodes' })

export type WatchEpisodes = Schema.Schema.Type<typeof WatchEpisodesSchema>

export const TrailerImagesSchema = Schema.Struct({
  images: Schema.optionalKey(
    Schema.Struct({
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Default Image Size URL (120x90)' }),
      ),
      small_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Small Image Size URL (640x480)' }),
      ),
      medium_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Medium Image Size URL (320x180)' }),
      ),
      large_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Large Image Size URL (480x360)' }),
      ),
      maximum_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Maximum Image Size URL (1280x720)' }),
      ),
    }),
  ),
}).annotate({ description: 'Youtube Images' })

export type TrailerImages = Schema.Schema.Type<typeof TrailerImagesSchema>

export const TrailerSchema = (() => {
  const M0 = TrailerBaseSchema
  const M1 = TrailerImagesSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Youtube Details' })

export type Trailer = Schema.Schema.Type<typeof TrailerSchema>

export const WatchPromosSchema = (() => {
  const M0 = PaginationSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Promo Title' })),
          entry: Schema.optionalKey(AnimeMetaSchema),
          trailer: Schema.optionalKey(TrailerSchema),
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Watch Promos' })

export type WatchPromos = Schema.Schema.Type<typeof WatchPromosSchema>

export const AnimeCharactersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        character: Schema.optionalKey(
          Schema.Struct({
            mal_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
            ),
            url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
            images: Schema.optionalKey(CharacterImagesSchema),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Character Name' })),
          }).annotate({ description: 'Character details' }),
        ),
        role: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
        voice_actors: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              person: Schema.optionalKey(
                Schema.Struct({
                  mal_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  url: Schema.optionalKey(Schema.String),
                  images: Schema.optionalKey(PeopleImagesSchema),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              language: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ),
  ),
}).annotate({ description: 'Anime Characters Resource' })

export type AnimeCharacters = Schema.Schema.Type<typeof AnimeCharactersSchema>

export const AnimeSearchSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(AnimeSchema)) })
  const M1 = PaginationPlusSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Anime Collection Resource' })

export type AnimeSearch = Schema.Schema.Type<typeof AnimeSearchSchema>

export const AnimeEpisodeSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
  title_japanese: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Title Japanese' }),
  ),
  title_romanji: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'title_romanji' }),
  ),
  duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Episode duration in seconds',
    }),
  ),
  aired: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Aired Date ISO8601' }),
  ),
  filler: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Filler episode' })),
  recap: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Recap episode' })),
  synopsis: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Episode Synopsis' }),
  ),
}).annotate({ description: 'Anime Episode Resource' })

export type AnimeEpisode = Schema.Schema.Type<typeof AnimeEpisodeSchema>

export const AnimeFullSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(AnimeImagesSchema),
  trailer: Schema.optionalKey(TrailerBaseSchema),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the entry is pending approval on MAL or not' }),
  ),
  titles: Schema.optionalKey(Schema.Array(TitleSchema).annotate({ description: 'All titles' })),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title', jsonSchemaDeprecated: true }),
  ),
  title_english: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'English Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  title_japanese: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Japanese Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  title_synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Other Titles',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(Schema.NullOr(AnimeTypesSchema)),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Original Material/Source adapted from' }),
  ),
  episodes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Episode count' }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['Finished Airing', 'Currently Airing', 'Not yet aired']),
    ).annotate({ description: 'Airing status' }),
  ),
  airing: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Airing boolean' })),
  aired: Schema.optionalKey(DaterangeSchema),
  duration: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Parsed raw duration' }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'G - All Ages',
        'PG - Children',
        'PG-13 - Teens 13 or older',
        'R - 17+ (violence & profanity)',
        'R+ - Mild Nudity',
        'Rx - Hentai',
      ]),
    ).annotate({ description: 'Anime audience rating' }),
  ),
  score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Score' }),
  ),
  scored_by: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Number of users' }),
  ),
  rank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Ranking' }),
  ),
  popularity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Popularity' }),
  ),
  members: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have added this entry to their list',
    }),
  ),
  favorites: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  synopsis: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Synopsis' })),
  background: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Background' }),
  ),
  season: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['summer', 'winter', 'spring', 'fall'])).annotate({
      description: 'Season',
    }),
  ),
  year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Year' }),
  ),
  broadcast: Schema.optionalKey(BroadcastSchema),
  producers: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  licensors: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  studios: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  explicit_genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  themes: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  demographics: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  relations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation type' })),
        entry: Schema.optionalKey(Schema.Array(MalUrlSchema)),
      }),
    ),
  ),
  theme: Schema.optionalKey(
    Schema.Struct({
      openings: Schema.optionalKey(Schema.Array(Schema.String)),
      endings: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  external: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  streaming: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ description: 'Full anime Resource' })

export type AnimeFull = Schema.Schema.Type<typeof AnimeFullSchema>

export const AnimeRelationsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation type' })),
        entry: Schema.optionalKey(Schema.Array(MalUrlSchema)),
      }),
    ),
  ),
}).annotate({ description: 'Anime Relations' })

export type AnimeRelations = Schema.Schema.Type<typeof AnimeRelationsSchema>

export const AnimeStaffSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        person: Schema.optionalKey(
          Schema.Struct({
            mal_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
            ),
            url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
            images: Schema.optionalKey(PeopleImagesSchema),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
          }).annotate({ description: 'Person details' }),
        ),
        positions: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'Staff Positions' }),
        ),
      }),
    ),
  ),
}).annotate({ description: 'Anime Staff Resource' })

export type AnimeStaff = Schema.Schema.Type<typeof AnimeStaffSchema>

export const AnimeStatisticsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      watching: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users watching the resource',
        }),
      ),
      completed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have completed the resource',
        }),
      ),
      on_hold: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have put the resource on hold',
        }),
      ),
      dropped: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have dropped the resource',
        }),
      ),
      plan_to_watch: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have planned to watch the resource',
        }),
      ),
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of users who have the resource added to their lists',
        }),
      ),
      scores: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Scoring value' }),
            ),
            votes: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of votes for this score',
              }),
            ),
            percentage: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Percentage of votes for this score' }),
            ),
          }),
        ),
      ),
    }),
  ),
}).annotate({ description: 'Anime Statistics Resource' })

export type AnimeStatistics = Schema.Schema.Type<typeof AnimeStatisticsSchema>

export const AnimeThemesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      openings: Schema.optionalKey(Schema.Array(Schema.String)),
      endings: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
}).annotate({ description: 'Anime Opening and Ending Themes' })

export type AnimeThemes = Schema.Schema.Type<typeof AnimeThemesSchema>

export const AnimeVideosSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      promo: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
            trailer: Schema.optionalKey(TrailerSchema),
          }),
        ),
      ),
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            mal_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
            ),
            url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
            title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
            episode: Schema.optionalKey(Schema.String.annotate({ description: 'Episode' })),
            images: Schema.optionalKey(CommonImagesSchema),
          }),
        ),
      ),
      music_videos: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
            video: Schema.optionalKey(TrailerSchema),
            meta: Schema.optionalKey(
              Schema.Struct({
                title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                author: Schema.optionalKey(Schema.NullOr(Schema.String)),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
}).annotate({ description: 'Anime Videos Resource' })

export type AnimeVideos = Schema.Schema.Type<typeof AnimeVideosSchema>

export const CharacterAnimeSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
        anime: Schema.optionalKey(AnimeMetaSchema),
      }),
    ),
  ),
}).annotate({ description: 'Character casted in anime' })

export type CharacterAnime = Schema.Schema.Type<typeof CharacterAnimeSchema>

export const CharactersSearchSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(CharacterSchema)) })
  const M1 = PaginationPlusSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Characters Search Resource' })

export type CharactersSearch = Schema.Schema.Type<typeof CharactersSearchSchema>

export const MangaMetaSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(MangaImagesSchema),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Entry title' })),
})

export type MangaMeta = Schema.Schema.Type<typeof MangaMetaSchema>

export const PersonMetaSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(PeopleImagesSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Entry name' })),
})

export type PersonMeta = Schema.Schema.Type<typeof PersonMetaSchema>

export const CharacterFullSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(CharacterImagesSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  name_kanji: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Name' })),
  nicknames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Other Names' }),
  ),
  favorites: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  about: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Biography' })),
  anime: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
        anime: Schema.optionalKey(AnimeMetaSchema),
      }),
    ),
  ),
  manga: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
        manga: Schema.optionalKey(MangaMetaSchema),
      }),
    ),
  ),
  voices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        language: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
        person: Schema.optionalKey(PersonMetaSchema),
      }),
    ),
  ),
}).annotate({ description: 'Character Resource' })

export type CharacterFull = Schema.Schema.Type<typeof CharacterFullSchema>

export const CharacterMangaSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
        manga: Schema.optionalKey(MangaMetaSchema),
      }),
    ),
  ),
}).annotate({ description: 'Character casted in manga' })

export type CharacterManga = Schema.Schema.Type<typeof CharacterMangaSchema>

export const CharacterVoiceActorsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        language: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
        person: Schema.optionalKey(PersonMetaSchema),
      }),
    ),
  ),
}).annotate({ description: 'Character voice actors' })

export type CharacterVoiceActors = Schema.Schema.Type<typeof CharacterVoiceActorsSchema>

export const ClubSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Club name' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Club URL' })),
  images: Schema.optionalKey(CommonImagesSchema),
  members: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of club members' }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'actors & artists',
      'anime',
      'characters',
      'cities & neighborhoods',
      'companies',
      'conventions',
      'games',
      'japan',
      'manga',
      'music',
      'others',
      'schools',
    ]).annotate({ description: 'Club Category' }),
  ),
  created: Schema.optionalKey(Schema.String.annotate({ description: 'Date Created ISO8601' })),
  access: Schema.optionalKey(
    Schema.Literals(['public', 'private', 'secret']).annotate({ description: 'Club access' }),
  ),
}).annotate({ description: 'Club Resource' })

export type Club = Schema.Schema.Type<typeof ClubSchema>

export const ClubsSearchSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(ClubSchema)) })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Clubs Search Resource' })

export type ClubsSearch = Schema.Schema.Type<typeof ClubsSearchSchema>

export const ClubRelationsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      anime: Schema.optionalKey(Schema.Array(MalUrlSchema)),
      manga: Schema.optionalKey(Schema.Array(MalUrlSchema)),
      characters: Schema.optionalKey(Schema.Array(MalUrlSchema)),
    }),
  ),
}).annotate({ description: 'Club Relations' })

export type ClubRelations = Schema.Schema.Type<typeof ClubRelationsSchema>

export const ClubStaffSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.optionalKey(Schema.String.annotate({ description: 'User URL' })),
        username: Schema.optionalKey(Schema.String.annotate({ description: "User's username" })),
      }),
    ),
  ),
}).annotate({ description: 'Club Staff Resource' })

export type ClubStaff = Schema.Schema.Type<typeof ClubStaffSchema>

export const MalUrl2Schema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of resource' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Resource Name/Title' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
}).annotate({ description: 'Parsed URL Data' })

export type MalUrl2 = Schema.Schema.Type<typeof MalUrl2Schema>

export const EntryMetaSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  image_url: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Entry Name/Title' })),
}).annotate({ description: 'Entry Meta data' })

export type EntryMeta = Schema.Schema.Type<typeof EntryMetaSchema>

export const RelationSchema = Schema.Struct({
  relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation type' })),
  entry: Schema.optionalKey(
    Schema.Array(MalUrlSchema).annotate({ description: 'Related entries' }),
  ),
}).annotate({ description: 'Related resources' })

export type Relation = Schema.Schema.Type<typeof RelationSchema>

export const UserByIdSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList Username' })),
}).annotate({ description: 'User Meta By ID' })

export type UserById = Schema.Schema.Type<typeof UserByIdSchema>

export const CharacterMetaSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(CharacterImagesSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Entry name' })),
})

export type CharacterMeta = Schema.Schema.Type<typeof CharacterMetaSchema>

export const ExternalLinksSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ description: 'External links' })

export type ExternalLinks = Schema.Schema.Type<typeof ExternalLinksSchema>

export const ForumSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        mal_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
        ),
        url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
        date: Schema.optionalKey(Schema.String.annotate({ description: 'Post Date ISO8601' })),
        author_username: Schema.optionalKey(
          Schema.String.annotate({ description: 'Author MyAnimeList Username' }),
        ),
        author_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'Author Profile URL' }),
        ),
        comments: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Comment count' }),
        ),
        last_comment: Schema.optionalKey(
          Schema.Struct({
            url: Schema.optionalKey(Schema.String.annotate({ description: 'Last comment URL' })),
            author_username: Schema.optionalKey(
              Schema.String.annotate({ description: 'Author MyAnimeList Username' }),
            ),
            author_url: Schema.optionalKey(
              Schema.String.annotate({ description: 'Author Profile URL' }),
            ),
            date: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Last comment date posted ISO8601',
              }),
            ),
          }).annotate({ description: 'Last comment details' }),
        ),
      }),
    ),
  ),
}).annotate({ description: 'Forum Resource' })

export type Forum = Schema.Schema.Type<typeof ForumSchema>

export const GenreSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Genre Name' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Genre's entry count" }),
  ),
}).annotate({ description: 'Genre Resource' })

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const GenresSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GenreSchema)),
}).annotate({ description: 'Genres Collection Resource' })

export type Genres = Schema.Schema.Type<typeof GenresSchema>

export const MagazineSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Magazine Name' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Magazine's manga count" }),
  ),
}).annotate({ description: 'Magazine Resource' })

export type Magazine = Schema.Schema.Type<typeof MagazineSchema>

export const MagazinesSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(MagazineSchema)) })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Magazine Collection Resource' })

export type Magazines = Schema.Schema.Type<typeof MagazinesSchema>

export const MangaCharactersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        character: Schema.optionalKey(CharacterMetaSchema),
        role: Schema.optionalKey(Schema.String.annotate({ description: "Character's Role" })),
      }),
    ),
  ),
}).annotate({ description: 'Manga Characters Resource' })

export type MangaCharacters = Schema.Schema.Type<typeof MangaCharactersSchema>

export const MangaSearchSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(MangaSchema)) })
  const M1 = PaginationPlusSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Manga Search Resource' })

export type MangaSearch = Schema.Schema.Type<typeof MangaSearchSchema>

export const MangaFullSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(MangaImagesSchema),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the entry is pending approval on MAL or not' }),
  ),
  titles: Schema.optionalKey(Schema.Array(TitleSchema).annotate({ description: 'All Titles' })),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title', jsonSchemaDeprecated: true }),
  ),
  title_english: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'English Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  title_japanese: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Japanese Title',
      jsonSchemaDeprecated: true,
    }),
  ),
  title_synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Other Titles',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'Manga',
        'Novel',
        'Light Novel',
        'One-shot',
        'Doujinshi',
        'Manhua',
        'Manhwa',
        'OEL',
      ]),
    ).annotate({ description: 'Manga Type' }),
  ),
  chapters: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Chapter count' }),
  ),
  volumes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Volume count' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'Finished',
      'Publishing',
      'On Hiatus',
      'Discontinued',
      'Not yet published',
    ]).annotate({ description: 'Publishing status' }),
  ),
  publishing: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Publishing boolean' })),
  published: Schema.optionalKey(DaterangeSchema),
  score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Score' }),
  ),
  scored_by: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Number of users' }),
  ),
  rank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Ranking' }),
  ),
  popularity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Popularity' }),
  ),
  members: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have added this entry to their list',
    }),
  ),
  favorites: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  synopsis: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Synopsis' })),
  background: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Background' }),
  ),
  authors: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  serializations: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  explicit_genres: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  themes: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  demographics: Schema.optionalKey(Schema.Array(MalUrlSchema)),
  relations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation type' })),
        entry: Schema.optionalKey(Schema.Array(MalUrlSchema)),
      }),
    ),
  ),
  external: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ description: 'Manga Resource' })

export type MangaFull = Schema.Schema.Type<typeof MangaFullSchema>

export const MangaStatisticsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      reading: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users reading the resource',
        }),
      ),
      completed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have completed the resource',
        }),
      ),
      on_hold: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have put the resource on hold',
        }),
      ),
      dropped: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have dropped the resource',
        }),
      ),
      plan_to_read: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have planned to read the resource',
        }),
      ),
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of users who have the resource added to their lists',
        }),
      ),
      scores: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Scoring value' }),
            ),
            votes: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of votes for this score',
              }),
            ),
            percentage: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Percentage of votes for this score' }),
            ),
          }),
        ),
      ),
    }),
  ),
}).annotate({ description: 'Manga Statistics Resource' })

export type MangaStatistics = Schema.Schema.Type<typeof MangaStatisticsSchema>

export const MoreinfoSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      moreinfo: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Additional information on the entry',
        }),
      ),
    }),
  ),
}).annotate({ description: 'More Info Resource' })

export type Moreinfo = Schema.Schema.Type<typeof MoreinfoSchema>

export const PersonAnimeSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        position: Schema.optionalKey(Schema.String.annotate({ description: "Person's position" })),
        anime: Schema.optionalKey(AnimeMetaSchema),
      }),
    ),
  ),
}).annotate({ description: 'Person anime staff positions' })

export type PersonAnime = Schema.Schema.Type<typeof PersonAnimeSchema>

export const PeopleSearchSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(PersonSchema)) })
  const M1 = PaginationPlusSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'People Search' })

export type PeopleSearch = Schema.Schema.Type<typeof PeopleSearchSchema>

export const PersonFullSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  website_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "Person's website URL" }),
  ),
  images: Schema.optionalKey(PeopleImagesSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  given_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Given Name' }),
  ),
  family_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Family Name' }),
  ),
  alternate_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Other Names' }),
  ),
  birthday: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Birthday Date ISO8601' }),
  ),
  favorites: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of users who have favorited this entry',
    }),
  ),
  about: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Biography' })),
  anime: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        position: Schema.optionalKey(Schema.String.annotate({ description: "Person's position" })),
        anime: Schema.optionalKey(AnimeMetaSchema),
      }),
    ),
  ),
  manga: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        position: Schema.optionalKey(Schema.String.annotate({ description: "Person's position" })),
        manga: Schema.optionalKey(MangaMetaSchema),
      }),
    ),
  ),
  voices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role: Schema.optionalKey(
          Schema.String.annotate({ description: "Person's Character's role in the anime" }),
        ),
        anime: Schema.optionalKey(AnimeMetaSchema),
        character: Schema.optionalKey(CharacterMetaSchema),
      }),
    ),
  ),
}).annotate({ description: 'Person Resource' })

export type PersonFull = Schema.Schema.Type<typeof PersonFullSchema>

export const PersonMangaSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        position: Schema.optionalKey(Schema.String.annotate({ description: "Person's position" })),
        manga: Schema.optionalKey(MangaMetaSchema),
      }),
    ),
  ),
}).annotate({ description: "Person's mangaography" })

export type PersonManga = Schema.Schema.Type<typeof PersonMangaSchema>

export const PersonVoiceActingRolesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role: Schema.optionalKey(
          Schema.String.annotate({ description: "Person's Character's role in the anime" }),
        ),
        anime: Schema.optionalKey(AnimeMetaSchema),
        character: Schema.optionalKey(CharacterMetaSchema),
      }),
    ),
  ),
}).annotate({ description: "Person's voice acting roles" })

export type PersonVoiceActingRoles = Schema.Schema.Type<typeof PersonVoiceActingRolesSchema>

export const PicturesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(Schema.Struct({ images: Schema.optionalKey(AnimeImagesSchema) })),
  ),
}).annotate({ description: 'Pictures Resource' })

export type Pictures = Schema.Schema.Type<typeof PicturesSchema>

export const PicturesVariantsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(Schema.Struct({ images: Schema.optionalKey(CommonImagesSchema) })),
  ),
}).annotate({ description: 'Pictures Resource' })

export type PicturesVariants = Schema.Schema.Type<typeof PicturesVariantsSchema>

export const ProducerSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  titles: Schema.optionalKey(Schema.Array(TitleSchema).annotate({ description: 'All titles' })),
  images: Schema.optionalKey(CommonImagesSchema),
  favorites: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Producers's member favorites count",
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Producers's anime count" }),
  ),
  established: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Established Date ISO8601' }),
  ),
  about: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'About the Producer' }),
  ),
}).annotate({ description: 'Producers Resource' })

export type Producer = Schema.Schema.Type<typeof ProducerSchema>

export const ProducersSchema = (() => {
  const M0 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProducerSchema)) })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Producers Collection Resource' })

export type Producers = Schema.Schema.Type<typeof ProducersSchema>

export const ProducerFullSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  titles: Schema.optionalKey(Schema.Array(TitleSchema).annotate({ description: 'All titles' })),
  images: Schema.optionalKey(CommonImagesSchema),
  favorites: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Producers's member favorites count",
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Producers's anime count" }),
  ),
  established: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Established Date ISO8601' }),
  ),
  about: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'About the Producer' }),
  ),
  external: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ description: 'Producers Resource' })

export type ProducerFull = Schema.Schema.Type<typeof ProducerFullSchema>

export const UserAboutSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        about: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
          }),
        ),
      }),
    ),
  ),
})

export type UserAbout = Schema.Schema.Type<typeof UserAboutSchema>

export const UserFavoritesSchema = Schema.Struct({
  anime: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          start_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        })
        const M1 = AnimeMetaSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: 'Favorite Anime' }),
  ),
  manga: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          start_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        })
        const M1 = MangaMetaSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: 'Favorite Manga' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = CharacterMetaSchema
        const M1 = MalUrl2Schema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: 'Favorite Characters' }),
  ),
  people: Schema.optionalKey(
    Schema.Array(CharacterMetaSchema).annotate({ description: 'Favorite People' }),
  ),
})

export type UserFavorites = Schema.Schema.Type<typeof UserFavoritesSchema>

export const UserProfileFullSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'MyAnimeList ID' }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList Username' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(UserImagesSchema),
  last_online: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Last Online Date ISO8601' }),
  ),
  gender: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'User Gender' })),
  birthday: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Birthday Date ISO8601' }),
  ),
  location: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Location' })),
  joined: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Joined Date ISO8601' }),
  ),
  statistics: Schema.optionalKey(
    Schema.Struct({
      anime: Schema.optionalKey(
        Schema.Struct({
          days_watched: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Number of days spent watching Anime' }),
          ),
          mean_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Mean Score' }),
          ),
          watching: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Watching' }),
          ),
          completed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Completed' }),
          ),
          on_hold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime On-Hold' }),
          ),
          dropped: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Dropped' }),
          ),
          plan_to_watch: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Planned to Watch' }),
          ),
          total_entries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total Anime entries on User list',
            }),
          ),
          rewatched: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime re-watched' }),
          ),
          episodes_watched: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of Anime Episodes Watched',
            }),
          ),
        }).annotate({ description: 'Anime Statistics' }),
      ),
      manga: Schema.optionalKey(
        Schema.Struct({
          days_read: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Number of days spent reading Manga' }),
          ),
          mean_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Mean Score' }),
          ),
          reading: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Reading' }),
          ),
          completed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Completed' }),
          ),
          on_hold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga On-Hold' }),
          ),
          dropped: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Dropped' }),
          ),
          plan_to_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Planned to Read' }),
          ),
          total_entries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total Manga entries on User list',
            }),
          ),
          reread: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga re-read' }),
          ),
          chapters_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of Manga Chapters Read',
            }),
          ),
          volumes_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of Manga Volumes Read',
            }),
          ),
        }).annotate({ description: 'Manga Statistics' }),
      ),
    }),
  ),
  external: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ description: 'Transform the resource into an array.' })

export type UserProfileFull = Schema.Schema.Type<typeof UserProfileFullSchema>

export const HistorySchema = Schema.Struct({
  entry: Schema.optionalKey(MalUrlSchema),
  increment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of episodes/chapters watched/read',
    }),
  ),
  date: Schema.optionalKey(Schema.String.annotate({ description: 'Date ISO8601' })),
}).annotate({ description: 'Transform the resource into an array.' })

export type History = Schema.Schema.Type<typeof HistorySchema>

export const UserHistorySchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(HistorySchema)),
})

export type UserHistory = Schema.Schema.Type<typeof UserHistorySchema>

export const UserUpdatesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      anime: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ...Schema.Struct({ entry: Schema.optionalKey(AnimeMetaSchema) }).fields,
            ...Schema.Struct({
              score: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              status: Schema.optionalKey(Schema.String),
              episodes_seen: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              episodes_total: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())),
              ),
              date: Schema.optionalKey(Schema.String.annotate({ description: 'ISO8601 format' })),
            }).fields,
          }),
        ).annotate({ description: 'Last updated Anime' }),
      ),
      manga: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ...Schema.Struct({ entry: Schema.optionalKey(MangaMetaSchema) }).fields,
            ...Schema.Struct({
              score: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              status: Schema.optionalKey(Schema.String),
              chapters_read: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              chapters_total: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())),
              ),
              volumes_read: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              volumes_total: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              date: Schema.optionalKey(Schema.String.annotate({ description: 'ISO8601 format' })),
            }).fields,
          }),
        ).annotate({ description: 'Last updated Manga' }),
      ),
    }),
  ),
})

export type UserUpdates = Schema.Schema.Type<typeof UserUpdatesSchema>

export const UserProfileSchema = Schema.Struct({
  mal_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'MyAnimeList ID' }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList Username' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
  images: Schema.optionalKey(UserImagesSchema),
  last_online: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Last Online Date ISO8601' }),
  ),
  gender: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'User Gender' })),
  birthday: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Birthday Date ISO8601' }),
  ),
  location: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Location' })),
  joined: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Joined Date ISO8601' }),
  ),
})

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const UsersTempSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        mal_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'MyAnimeList ID' }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({ description: 'MyAnimeList Username' }),
        ),
        url: Schema.optionalKey(Schema.String.annotate({ description: 'MyAnimeList URL' })),
        images: Schema.optionalKey(
          Schema.Struct({
            jpg: Schema.optionalKey(
              Schema.Struct({
                image_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Image URL JPG (225x335)' }),
                ),
              }).annotate({ description: 'Available images in JPG' }),
            ),
            webp: Schema.optionalKey(
              Schema.Struct({
                image_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Image URL WEBP (225x335)' }),
                ),
              }).annotate({ description: 'Available images in WEBP' }),
            ),
          }).annotate({ description: 'Images' }),
        ),
        last_online: Schema.optionalKey(
          Schema.String.annotate({ description: 'Last Online Date ISO8601' }),
        ),
        gender: Schema.optionalKey(Schema.String.annotate({ description: 'User Gender' })),
        birthday: Schema.optionalKey(
          Schema.String.annotate({ description: 'Birthday Date ISO8601' }),
        ),
        location: Schema.optionalKey(Schema.String.annotate({ description: 'Location' })),
        joined: Schema.optionalKey(Schema.String.annotate({ description: 'Joined Date ISO8601' })),
        anime_stats: Schema.optionalKey(
          Schema.Struct({
            days_watched: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Number of days spent watching Anime' }),
            ),
            mean_score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Mean Score' }),
            ),
            watching: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Watching' }),
            ),
            completed: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Completed' }),
            ),
            on_hold: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime On-Hold' }),
            ),
            dropped: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Dropped' }),
            ),
            plan_to_watch: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Anime Planned to Watch',
              }),
            ),
            total_entries: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total Anime entries on User list',
              }),
            ),
            rewatched: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime re-watched' }),
            ),
            episodes_watched: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of Anime Episodes Watched',
              }),
            ),
          }).annotate({ description: 'Anime Stats' }),
        ),
        manga_stats: Schema.optionalKey(
          Schema.Struct({
            days_read: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Number of days spent reading Manga' }),
            ),
            mean_score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Mean Score' }),
            ),
            reading: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Reading' }),
            ),
            completed: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Completed' }),
            ),
            on_hold: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga On-Hold' }),
            ),
            dropped: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Dropped' }),
            ),
            plan_to_read: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Manga Planned to Read',
              }),
            ),
            total_entries: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total Manga entries on User list',
              }),
            ),
            reread: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga re-read' }),
            ),
            chapters_read: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of Manga Chapters Read',
              }),
            ),
            volumes_read: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of Manga Volumes Read',
              }),
            ),
          }).annotate({ description: 'Manga Stats' }),
        ),
        favorites: Schema.optionalKey(
          Schema.Struct({
            anime: Schema.optionalKey(
              Schema.Array(EntryMetaSchema).annotate({ description: 'Favorite Anime' }),
            ),
            manga: Schema.optionalKey(
              Schema.Array(EntryMetaSchema).annotate({ description: 'Favorite Manga' }),
            ),
            characters: Schema.optionalKey(
              Schema.Array(EntryMetaSchema).annotate({ description: 'Favorite Characters' }),
            ),
            people: Schema.optionalKey(
              Schema.Array(EntryMetaSchema).annotate({ description: 'Favorite People' }),
            ),
          }).annotate({ description: 'Favorite entries' }),
        ),
        about: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
          }),
        ),
      }),
    ),
  ),
}).annotate({ description: 'Transform the resource into an array.' })

export type UsersTemp = Schema.Schema.Type<typeof UsersTempSchema>

export const UserStatisticsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      anime: Schema.optionalKey(
        Schema.Struct({
          days_watched: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Number of days spent watching Anime' }),
          ),
          mean_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Mean Score' }),
          ),
          watching: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Watching' }),
          ),
          completed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Completed' }),
          ),
          on_hold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime On-Hold' }),
          ),
          dropped: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Dropped' }),
          ),
          plan_to_watch: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime Planned to Watch' }),
          ),
          total_entries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total Anime entries on User list',
            }),
          ),
          rewatched: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Anime re-watched' }),
          ),
          episodes_watched: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of Anime Episodes Watched',
            }),
          ),
        }).annotate({ description: 'Anime Statistics' }),
      ),
      manga: Schema.optionalKey(
        Schema.Struct({
          days_read: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Number of days spent reading Manga' }),
          ),
          mean_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Mean Score' }),
          ),
          reading: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Reading' }),
          ),
          completed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Completed' }),
          ),
          on_hold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga On-Hold' }),
          ),
          dropped: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Dropped' }),
          ),
          plan_to_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga Planned to Read' }),
          ),
          total_entries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total Manga entries on User list',
            }),
          ),
          reread: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Manga re-read' }),
          ),
          chapters_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of Manga Chapters Read',
            }),
          ),
          volumes_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of Manga Volumes Read',
            }),
          ),
        }).annotate({ description: 'Manga Statistics' }),
      ),
    }),
  ),
})

export type UserStatistics = Schema.Schema.Type<typeof UserStatisticsSchema>

export const RecommendationsSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          mal_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "MAL IDs of recommendations is both of the MAL ID's with a `-` delimiter",
            }),
          ),
          entry: Schema.optionalKey(
            Schema.Array(Schema.Union([AnimeMetaSchema, MangaMetaSchema])).annotate({
              description: 'Array of 2 entries that are being recommended to each other',
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recommendation context provided by the user' }),
          ),
          user: Schema.optionalKey(UserByIdSchema),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Recommendations' })

export type Recommendations = Schema.Schema.Type<typeof RecommendationsSchema>

export const EntryRecommendationsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Recommendation MyAnimeList URL' }),
      ),
      votes: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of users who have recommended this entry',
        }),
      ),
    }),
  ),
}).annotate({ description: 'Entry Recommendations Resource' })

export type EntryRecommendations = Schema.Schema.Type<typeof EntryRecommendationsSchema>

export const AnimeReviewsSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = Schema.Struct({ user: Schema.optionalKey(UserMetaSchema) })
          const M1 = AnimeReviewSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Anime Reviews Resource' })

export type AnimeReviews = Schema.Schema.Type<typeof AnimeReviewsSchema>

export const MangaReviewsSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = Schema.Struct({ user: Schema.optionalKey(UserMetaSchema) })
          const M1 = MangaReviewSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Manga Reviews Resource' })

export type MangaReviews = Schema.Schema.Type<typeof MangaReviewsSchema>

export const StreamingLinksSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ description: 'Streaming links' })

export type StreamingLinks = Schema.Schema.Type<typeof StreamingLinksSchema>

export const AnimeUserupdatesSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          user: Schema.optionalKey(UserMetaSchema),
          score: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'User Score',
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ description: 'User list status' })),
          episodes_seen: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Number of episodes seen',
            }),
          ),
          episodes_total: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Total number of episodes',
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({ description: 'Last updated date ISO8601' }),
          ),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Anime User Updates Resource' })

export type AnimeUserupdates = Schema.Schema.Type<typeof AnimeUserupdatesSchema>

export const MangaUserupdatesSchema = (() => {
  const M0 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          user: Schema.optionalKey(UserMetaSchema),
          score: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'User Score',
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ description: 'User list status' })),
          volumes_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of volumes read' }),
          ),
          volumes_total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of volumes',
            }),
          ),
          chapters_read: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of chapters read',
            }),
          ),
          chapters_total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of chapters',
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({ description: 'Last updated date ISO8601' }),
          ),
        }),
      ),
    ),
  })
  const M1 = PaginationSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Manga User Updates Resource' })

export type MangaUserupdates = Schema.Schema.Type<typeof MangaUserupdatesSchema>

export const ContinuingParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const KidsParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const PreliminaryParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const SfwParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const SpoilersParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const UnapprovedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)

export const _400Response = {
  description: 'Error: Bad request. When required parameters were not supplied.',
}

export const getAnimeIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AnimeFullSchema) })),
})

export const getAnimeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AnimeSchema) })),
})

export const getAnimeIdCharactersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeCharactersSchema),
})

export const getAnimeIdStaffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeStaffSchema),
})

export const getAnimeIdEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeEpisodesSchema),
})

export const getAnimeIdEpisodesEpisodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      episode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AnimeEpisodeSchema) }),
  ),
})

export const getAnimeIdNewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeNewsSchema),
})

export const getAnimeIdForumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filter: Schema.optionalKey(Schema.Literals(['all', 'episode', 'other'])) }),
  ),
  response: Schema.toStandardSchemaV1(ForumSchema),
})

export const getAnimeIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeVideosSchema),
})

export const getAnimeIdVideosEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeVideosEpisodesSchema),
})

export const getAnimeIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PicturesVariantsSchema),
})

export const getAnimeIdStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeStatisticsSchema),
})

export const getAnimeIdMoreinfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MoreinfoSchema),
})

export const getAnimeIdRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntryRecommendationsSchema),
})

export const getAnimeIdUserupdatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeUserupdatesSchema),
})

export const getAnimeIdReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      preliminary: Schema.optionalKey(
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
      spoilers: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeReviewsSchema),
})

export const getAnimeIdRelationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(RelationSchema)) }),
  ),
})

export const getAnimeIdThemesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeThemesSchema),
})

export const getAnimeIdExternalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalLinksSchema),
})

export const getAnimeIdStreamingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalLinksSchema),
})

export const getAnimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unapproved: Schema.optionalKey(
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(AnimeSearchQueryTypeSchema),
      score: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      min_score: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      max_score: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      status: Schema.optionalKey(AnimeSearchQueryStatusSchema),
      rating: Schema.optionalKey(AnimeSearchQueryRatingSchema),
      sfw: Schema.optionalKey(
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
      genres: Schema.optionalKey(Schema.String),
      genres_exclude: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(AnimeSearchQueryOrderbySchema),
      sort: Schema.optionalKey(SearchQuerySortSchema),
      letter: Schema.optionalKey(Schema.String),
      producers: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeSearchSchema),
})

export const getCharactersIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CharacterFullSchema) }),
  ),
})

export const getCharactersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CharacterSchema) })),
})

export const getCharactersIdAnimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharacterAnimeSchema),
})

export const getCharactersIdMangaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharacterMangaSchema),
})

export const getCharactersIdVoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharacterVoiceActorsSchema),
})

export const getCharactersIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharacterPicturesSchema),
})

export const getCharactersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(CharactersSearchQueryOrderbySchema),
      sort: Schema.optionalKey(SearchQuerySortSchema),
      letter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharactersSearchSchema),
})

export const getClubsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClubSchema) })),
})

export const getClubsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PaginationSchema
      const M1 = ClubMemberSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getClubsIdStaffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClubStaffSchema),
})

export const getClubsIdRelationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClubRelationsSchema),
})

export const getClubsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(ClubSearchQueryTypeSchema),
      category: Schema.optionalKey(ClubSearchQueryCategorySchema),
      order_by: Schema.optionalKey(ClubSearchQueryOrderbySchema),
      sort: Schema.optionalKey(SearchQuerySortSchema),
      letter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClubsSearchSchema),
})

export const getGenresAnimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
  ),
  response: Schema.toStandardSchemaV1(GenresSchema),
})

export const getGenresMangaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
  ),
  response: Schema.toStandardSchemaV1(GenresSchema),
})

export const getMagazinesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(MagazinesQueryOrderbySchema),
      sort: Schema.optionalKey(SearchQuerySortSchema),
      letter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MagazinesSchema),
})

export const getMangaIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(MangaFullSchema) })),
})

export const getMangaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(MangaSchema) })),
})

export const getMangaIdCharactersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaCharactersSchema),
})

export const getMangaIdNewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaNewsSchema),
})

export const getMangaIdForumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filter: Schema.optionalKey(Schema.Literals(['all', 'episode', 'other'])) }),
  ),
  response: Schema.toStandardSchemaV1(ForumSchema),
})

export const getMangaIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaPicturesSchema),
})

export const getMangaIdStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaStatisticsSchema),
})

export const getMangaIdMoreinfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MoreinfoSchema),
})

export const getMangaIdRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntryRecommendationsSchema),
})

export const getMangaIdUserupdatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaUserupdatesSchema),
})

export const getMangaIdReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      preliminary: Schema.optionalKey(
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
      spoilers: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaReviewsSchema),
})

export const getMangaIdRelationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(RelationSchema)) }),
  ),
})

export const getMangaIdExternalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalLinksSchema),
})

export const getMangaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unapproved: Schema.optionalKey(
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(MangaSearchQueryTypeSchema),
      score: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      min_score: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      max_score: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      status: Schema.optionalKey(MangaSearchQueryStatusSchema),
      sfw: Schema.optionalKey(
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
      genres: Schema.optionalKey(Schema.String),
      genres_exclude: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(MangaSearchQueryOrderbySchema),
      sort: Schema.optionalKey(SearchQuerySortSchema),
      letter: Schema.optionalKey(Schema.String),
      magazines: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaSearchSchema),
})

export const getPeopleIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PersonFullSchema) }),
  ),
})

export const getPeopleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PersonSchema) })),
})

export const getPeopleIdAnimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonAnimeSchema),
})

export const getPeopleIdVoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonVoiceActingRolesSchema),
})

export const getPeopleIdMangaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonMangaSchema),
})

export const getPeopleIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonPicturesSchema),
})

export const getPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(PeopleSearchQueryOrderbySchema),
      sort: Schema.optionalKey(SearchQuerySortSchema),
      letter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PeopleSearchSchema),
})

export const getProducersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProducerSchema) })),
})

export const getProducersIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProducerFullSchema) }),
  ),
})

export const getProducersIdExternalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalLinksSchema),
})

export const getProducersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(ProducersQueryOrderbySchema),
      sort: Schema.optionalKey(SearchQuerySortSchema),
      letter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProducersSchema),
})

export const getRandomAnimeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AnimeSchema) })),
})

export const getRandomMangaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(MangaSchema) })),
})

export const getRandomCharactersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CharacterSchema) })),
})

export const getRandomPeopleHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PersonSchema) })),
})

export const getRandomUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserProfileSchema) }),
  ),
})

export const getRecommendationsAnimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecommendationsSchema),
})

export const getRecommendationsMangaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecommendationsSchema),
})

export const getReviewsAnimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      preliminary: Schema.optionalKey(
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
      spoilers: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getReviewsMangaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      preliminary: Schema.optionalKey(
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
      spoilers: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getSchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Literals([
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday',
          'unknown',
          'other',
        ]),
      ),
      kids: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      sfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      unapproved: Schema.optionalKey(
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SchedulesSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
      gender: Schema.optionalKey(UsersSearchQueryGenderSchema),
      location: Schema.optionalKey(Schema.String),
      maxAge: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      minAge: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersSearchSchema),
})

export const getUsersUserbyidIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserByIdSchema) })),
})

export const getUsersUsernameFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserProfileFullSchema) }),
  ),
})

export const getUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserProfileSchema) }),
  ),
})

export const getUsersUsernameStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserStatisticsSchema),
})

export const getUsersUsernameFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserFavoritesSchema) }),
  ),
})

export const getUsersUsernameUserupdatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserUpdatesSchema),
})

export const getUsersUsernameAboutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserAboutSchema),
})

export const getUsersUsernameHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['anime', 'manga'])) }),
  ),
  response: Schema.toStandardSchemaV1(UserHistorySchema),
})

export const getUsersUsernameFriendsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserFriendsSchema),
})

export const getUsersUsernameAnimelistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(UserAnimeListStatusFilterSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getUsersUsernameMangalistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(UserMangaListStatusFilterSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getUsersUsernameReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  (() => {
                    const M0 = Schema.Struct({ user: Schema.optionalKey(UserMetaSchema) })
                    const M1 = Schema.Struct({ anime: Schema.optionalKey(AnimeMetaSchema) })
                    const M2 = AnimeReviewSchema
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  (() => {
                    const M0 = Schema.Struct({ user: Schema.optionalKey(UserMetaSchema) })
                    const M1 = Schema.Struct({ manga: Schema.optionalKey(MangaMetaSchema) })
                    const M2 = MangaReviewSchema
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ]),
              ),
            ),
          })
          const M1 = PaginationSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    }),
  ),
})

export const getUsersUsernameRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecommendationsSchema),
})

export const getUsersUsernameClubsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserClubsSchema),
})

export const getUsersUsernameExternalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ExternalLinksSchema),
})

export const getSeasonsNowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Literals(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
      ),
      sfw: Schema.optionalKey(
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
      unapproved: Schema.optionalKey(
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
      continuing: Schema.optionalKey(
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeSearchSchema),
})

export const getSeasonsYearSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      season: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Literals(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
      ),
      sfw: Schema.optionalKey(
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
      unapproved: Schema.optionalKey(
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
      continuing: Schema.optionalKey(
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeSearchSchema),
})

export const getSeasonsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SeasonsSchema),
})

export const getSeasonsUpcomingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Literals(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
      ),
      sfw: Schema.optionalKey(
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
      unapproved: Schema.optionalKey(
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
      continuing: Schema.optionalKey(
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeSearchSchema),
})

export const getTopAnimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(AnimeSearchQueryTypeSchema),
      filter: Schema.optionalKey(TopAnimeFilterSchema),
      rating: Schema.optionalKey(AnimeSearchQueryRatingSchema),
      sfw: Schema.optionalKey(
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimeSearchSchema),
})

export const getTopMangaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(MangaSearchQueryTypeSchema),
      filter: Schema.optionalKey(TopMangaFilterSchema),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MangaSearchSchema),
})

export const getTopPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PeopleSearchSchema),
})

export const getTopCharactersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharactersSearchSchema),
})

export const getTopReviewsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      type: Schema.optionalKey(TopReviewsTypeEnumSchema),
      preliminary: Schema.optionalKey(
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
      spoilers: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  (() => {
                    const M0 = Schema.Struct({ user: Schema.optionalKey(UserMetaSchema) })
                    const M1 = Schema.Struct({ anime: Schema.optionalKey(AnimeMetaSchema) })
                    const M2 = AnimeReviewSchema
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  (() => {
                    const M0 = Schema.Struct({ user: Schema.optionalKey(UserMetaSchema) })
                    const M1 = Schema.Struct({ manga: Schema.optionalKey(MangaMetaSchema) })
                    const M2 = MangaReviewSchema
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ]),
              ),
            ),
          })
          const M1 = PaginationSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    }),
  ),
})

export const getWatchEpisodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WatchEpisodesSchema),
})

export const getWatchEpisodesPopularHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WatchEpisodesSchema),
})

export const getWatchPromosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WatchPromosSchema),
})

export const getWatchPromosPopularHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WatchPromosSchema),
})
