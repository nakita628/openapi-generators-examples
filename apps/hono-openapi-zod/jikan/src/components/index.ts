import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UserAnimeListStatusFilterSchema = z
  .enum(['all', 'watching', 'completed', 'onhold', 'dropped', 'plantowatch'])
  .meta({ description: "User's anime list status filter options" })
  .meta({ ref: 'user_anime_list_status_filter' })

export type UserAnimeListStatusFilter = z.infer<typeof UserAnimeListStatusFilterSchema>

export const AnimeSearchQueryOrderbySchema = z
  .enum([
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
  ])
  .meta({ description: 'Available Anime order_by properties' })
  .meta({ ref: 'anime_search_query_orderby' })

export type AnimeSearchQueryOrderby = z.infer<typeof AnimeSearchQueryOrderbySchema>

export const AnimeSearchQueryRatingSchema = z
  .enum(['g', 'pg', 'pg13', 'r17', 'r', 'rx'])
  .meta({
    description:
      'Available Anime audience ratings<br><br><b>Ratings</b><br><ul><li>G - All Ages</li><li>PG - Children</li><li>PG-13 - Teens 13 or older</li><li>R - 17+ (violence & profanity)</li><li>R+ - Mild Nudity</li><li>Rx - Hentai</li></ul>',
  })
  .meta({ ref: 'anime_search_query_rating' })

export type AnimeSearchQueryRating = z.infer<typeof AnimeSearchQueryRatingSchema>

export const AnimeSearchQueryStatusSchema = z
  .enum(['airing', 'complete', 'upcoming'])
  .meta({ description: 'Available Anime statuses' })
  .meta({ ref: 'anime_search_query_status' })

export type AnimeSearchQueryStatus = z.infer<typeof AnimeSearchQueryStatusSchema>

export const AnimeTypesSchema = z
  .enum(['TV', 'OVA', 'Movie', 'Special', 'ONA', 'Music', 'CM', 'PV', 'TV Special'])
  .meta({ description: 'Anime Type' })
  .meta({ ref: 'anime_types' })

export type AnimeTypes = z.infer<typeof AnimeTypesSchema>

export const AnimeSearchQueryTypeSchema = AnimeTypesSchema.meta({
  description: 'Available Anime types',
}).meta({ ref: 'anime_search_query_type' })

export type AnimeSearchQueryType = z.infer<typeof AnimeSearchQueryTypeSchema>

export const CharactersSearchQueryOrderbySchema = z
  .enum(['mal_id', 'name', 'favorites'])
  .meta({ description: 'Available Character order_by properties' })
  .meta({ ref: 'characters_search_query_orderby' })

export type CharactersSearchQueryOrderby = z.infer<typeof CharactersSearchQueryOrderbySchema>

export const ClubSearchQueryCategorySchema = z
  .enum([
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
  ])
  .meta({ description: 'Club Search Query Category' })
  .meta({ ref: 'club_search_query_category' })

export type ClubSearchQueryCategory = z.infer<typeof ClubSearchQueryCategorySchema>

export const ClubSearchQueryOrderbySchema = z
  .enum(['mal_id', 'name', 'members_count', 'created'])
  .meta({ description: 'Club Search Query OrderBy' })
  .meta({ ref: 'club_search_query_orderby' })

export type ClubSearchQueryOrderby = z.infer<typeof ClubSearchQueryOrderbySchema>

export const ClubSearchQueryTypeSchema = z
  .enum(['public', 'private', 'secret'])
  .meta({ description: 'Club Search Query Type' })
  .meta({ ref: 'club_search_query_type' })

export type ClubSearchQueryType = z.infer<typeof ClubSearchQueryTypeSchema>

export const UsersSearchQueryGenderSchema = z
  .enum(['any', 'male', 'female', 'nonbinary'])
  .meta({ description: 'Users Search Query Gender.' })
  .meta({ ref: 'users_search_query_gender' })

export type UsersSearchQueryGender = z.infer<typeof UsersSearchQueryGenderSchema>

export const GenreQueryFilterSchema = z
  .enum(['genres', 'explicit_genres', 'themes', 'demographics'])
  .meta({ description: 'Filter genres by type' })
  .meta({ ref: 'genre_query_filter' })

export type GenreQueryFilter = z.infer<typeof GenreQueryFilterSchema>

export const MagazinesQueryOrderbySchema = z
  .enum(['mal_id', 'name', 'count'])
  .meta({ description: 'Order by magazine data' })
  .meta({ ref: 'magazines_query_orderby' })

export type MagazinesQueryOrderby = z.infer<typeof MagazinesQueryOrderbySchema>

export const UserMangaListStatusFilterSchema = z
  .enum(['all', 'reading', 'completed', 'onhold', 'dropped', 'plantoread'])
  .meta({ description: "User's anime list status filter options" })
  .meta({ ref: 'user_manga_list_status_filter' })

export type UserMangaListStatusFilter = z.infer<typeof UserMangaListStatusFilterSchema>

export const MangaSearchQueryOrderbySchema = z
  .enum([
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
  ])
  .meta({ description: 'Available Manga order_by properties' })
  .meta({ ref: 'manga_search_query_orderby' })

export type MangaSearchQueryOrderby = z.infer<typeof MangaSearchQueryOrderbySchema>

export const MangaSearchQueryStatusSchema = z
  .enum(['publishing', 'complete', 'hiatus', 'discontinued', 'upcoming'])
  .meta({ description: 'Available Manga statuses' })
  .meta({ ref: 'manga_search_query_status' })

export type MangaSearchQueryStatus = z.infer<typeof MangaSearchQueryStatusSchema>

export const MangaSearchQueryTypeSchema = z
  .enum(['manga', 'novel', 'lightnovel', 'oneshot', 'doujin', 'manhwa', 'manhua'])
  .meta({ description: 'Available Manga types' })
  .meta({ ref: 'manga_search_query_type' })

export type MangaSearchQueryType = z.infer<typeof MangaSearchQueryTypeSchema>

export const PeopleSearchQueryOrderbySchema = z
  .enum(['mal_id', 'name', 'birthday', 'favorites'])
  .meta({ description: 'Available People order_by properties' })
  .meta({ ref: 'people_search_query_orderby' })

export type PeopleSearchQueryOrderby = z.infer<typeof PeopleSearchQueryOrderbySchema>

export const ProducersQueryOrderbySchema = z
  .enum(['mal_id', 'count', 'favorites', 'established'])
  .meta({ description: 'Producers Search Query Order By' })
  .meta({ ref: 'producers_query_orderby' })

export type ProducersQueryOrderby = z.infer<typeof ProducersQueryOrderbySchema>

export const SearchQuerySortSchema = z
  .enum(['desc', 'asc'])
  .meta({ description: 'Search query sort direction' })
  .meta({ ref: 'search_query_sort' })

export type SearchQuerySort = z.infer<typeof SearchQuerySortSchema>

export const TopAnimeFilterSchema = z
  .enum(['airing', 'upcoming', 'bypopularity', 'favorite'])
  .meta({ description: 'Top items filter types' })
  .meta({ ref: 'top_anime_filter' })

export type TopAnimeFilter = z.infer<typeof TopAnimeFilterSchema>

export const TopMangaFilterSchema = z
  .enum(['publishing', 'upcoming', 'bypopularity', 'favorite'])
  .meta({ description: 'Top items filter types' })
  .meta({ ref: 'top_manga_filter' })

export type TopMangaFilter = z.infer<typeof TopMangaFilterSchema>

export const TopReviewsTypeEnumSchema = z
  .enum(['anime', 'manga'])
  .meta({ description: 'The type of reviews to filter by. Defaults to anime.' })
  .meta({ ref: 'top_reviews_type_enum' })

export type TopReviewsTypeEnum = z.infer<typeof TopReviewsTypeEnumSchema>

export const PaginationSchema = z
  .object({
    pagination: z
      .object({
        last_visible_page: z.int().exactOptional(),
        has_next_page: z.boolean().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const AnimeEpisodesSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
            url: z
              .string()
              .nullable()
              .meta({
                description:
                  "MyAnimeList URL. This is the URL of the episode's video. If there is no video url, this will be null.",
              })
              .exactOptional(),
            title: z.string().meta({ description: 'Title' }).exactOptional(),
            title_japanese: z
              .string()
              .nullable()
              .meta({ description: 'Title Japanese' })
              .exactOptional(),
            title_romanji: z
              .string()
              .nullable()
              .meta({ description: 'title_romanji' })
              .exactOptional(),
            aired: z
              .string()
              .nullable()
              .meta({ description: 'Aired Date ISO8601' })
              .exactOptional(),
            score: z
              .any()
              .nullable()
              .meta({
                description:
                  'Aggregated episode score (1.00 - 5.00) based on MyAnimeList user voting',
              })
              .exactOptional(),
            filler: z.boolean().meta({ description: 'Filler episode' }).exactOptional(),
            recap: z.boolean().meta({ description: 'Recap episode' }).exactOptional(),
            forum_url: z
              .string()
              .nullable()
              .meta({ description: 'Episode discussion forum URL' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Anime Episodes Resource' })
  .meta({ ref: 'anime_episodes' })

export type AnimeEpisodes = z.infer<typeof AnimeEpisodesSchema>

export const CommonImagesSchema = z
  .object({
    jpg: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL JPG' }).exactOptional(),
      })
      .meta({ description: 'Available images in JPG' })
      .exactOptional(),
  })
  .meta({ ref: 'common_images' })

export type CommonImages = z.infer<typeof CommonImagesSchema>

export const NewsSchema = z
  .object({
    data: z
      .array(
        z.object({
          mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
          url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
          title: z.string().meta({ description: 'Title' }).exactOptional(),
          date: z.string().meta({ description: 'Post Date ISO8601' }).exactOptional(),
          author_username: z
            .string()
            .meta({ description: 'Author MyAnimeList Username' })
            .exactOptional(),
          author_url: z.string().meta({ description: 'Author Profile URL' }).exactOptional(),
          forum_url: z.string().meta({ description: 'Forum topic URL' }).exactOptional(),
          images: CommonImagesSchema.exactOptional(),
          comments: z.int().meta({ description: 'Comment count' }).exactOptional(),
          excerpt: z.string().meta({ description: 'Excerpt' }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'news' })

export type News = z.infer<typeof NewsSchema>

export const AnimeNewsSchema = z
  .intersection(PaginationSchema, NewsSchema)
  .meta({ description: 'Anime News Resource' })
  .meta({ ref: 'anime_news' })

export type AnimeNews = z.infer<typeof AnimeNewsSchema>

export const AnimeVideosEpisodesSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            mal_id: z
              .int()
              .meta({ description: 'MyAnimeList ID or Episode Number' })
              .exactOptional(),
            title: z.string().meta({ description: 'Episode Title' }).exactOptional(),
            episode: z.string().meta({ description: 'Episode Subtitle' }).exactOptional(),
            url: z.string().meta({ description: 'Episode Page URL' }).exactOptional(),
            images: CommonImagesSchema.exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Anime Videos Episodes Resource' })
  .meta({ ref: 'anime_videos_episodes' })

export type AnimeVideosEpisodes = z.infer<typeof AnimeVideosEpisodesSchema>

export const CharacterPicturesSchema = z
  .object({
    data: z
      .array(
        z.object({
          image_url: z
            .string()
            .nullable()
            .meta({ description: 'Default JPG Image Size URL' })
            .exactOptional(),
          large_image_url: z
            .string()
            .nullable()
            .meta({ description: 'Large JPG Image Size URL' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Character Pictures' })
  .meta({ ref: 'character_pictures' })

export type CharacterPictures = z.infer<typeof CharacterPicturesSchema>

export const UserImagesSchema = z
  .object({
    jpg: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL JPG' }).exactOptional(),
      })
      .meta({ description: 'Available images in JPG' })
      .exactOptional(),
    webp: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL WEBP' }).exactOptional(),
      })
      .meta({ description: 'Available images in WEBP' })
      .exactOptional(),
  })
  .meta({ ref: 'user_images' })

export type UserImages = z.infer<typeof UserImagesSchema>

export const ClubMemberSchema = z
  .object({
    data: z
      .array(
        z.object({
          username: z.string().meta({ description: "User's username" }).exactOptional(),
          url: z.string().meta({ description: 'User URL' }).exactOptional(),
          images: UserImagesSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Club Member' })
  .meta({ ref: 'club_member' })

export type ClubMember = z.infer<typeof ClubMemberSchema>

export const MangaNewsSchema = z
  .intersection(PaginationSchema, NewsSchema)
  .meta({ description: 'Manga News Resource' })
  .meta({ ref: 'manga_news' })

export type MangaNews = z.infer<typeof MangaNewsSchema>

export const MangaImagesSchema = z
  .object({
    jpg: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL JPG' }).exactOptional(),
        small_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Small Image URL JPG' })
          .exactOptional(),
        large_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Image URL JPG' })
          .exactOptional(),
      })
      .meta({ description: 'Available images in JPG' })
      .exactOptional(),
    webp: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL WEBP' }).exactOptional(),
        small_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Small Image URL WEBP' })
          .exactOptional(),
        large_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Image URL WEBP' })
          .exactOptional(),
      })
      .meta({ description: 'Available images in WEBP' })
      .exactOptional(),
  })
  .meta({ ref: 'manga_images' })

export type MangaImages = z.infer<typeof MangaImagesSchema>

export const MangaPicturesSchema = z
  .object({ data: z.array(MangaImagesSchema).exactOptional() })
  .meta({ description: 'Manga Pictures' })
  .meta({ ref: 'manga_pictures' })

export type MangaPictures = z.infer<typeof MangaPicturesSchema>

export const PeopleImagesSchema = z
  .object({
    jpg: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL JPG' }).exactOptional(),
      })
      .meta({ description: 'Available images in JPG' })
      .exactOptional(),
  })
  .meta({ ref: 'people_images' })

export type PeopleImages = z.infer<typeof PeopleImagesSchema>

export const PersonPicturesSchema = z
  .object({ data: z.array(PeopleImagesSchema).exactOptional() })
  .meta({ description: 'Character Pictures' })
  .meta({ ref: 'person_pictures' })

export type PersonPictures = z.infer<typeof PersonPicturesSchema>

export const AnimeImagesSchema = z
  .object({
    jpg: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL JPG' }).exactOptional(),
        small_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Small Image URL JPG' })
          .exactOptional(),
        large_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Image URL JPG' })
          .exactOptional(),
      })
      .meta({ description: 'Available images in JPG' })
      .exactOptional(),
    webp: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL WEBP' }).exactOptional(),
        small_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Small Image URL WEBP' })
          .exactOptional(),
        large_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Image URL WEBP' })
          .exactOptional(),
      })
      .meta({ description: 'Available images in WEBP' })
      .exactOptional(),
  })
  .meta({ ref: 'anime_images' })

export type AnimeImages = z.infer<typeof AnimeImagesSchema>

export const TrailerBaseSchema = z
  .object({
    youtube_id: z.string().nullable().meta({ description: 'YouTube ID' }).exactOptional(),
    url: z.string().nullable().meta({ description: 'YouTube URL' }).exactOptional(),
    embed_url: z.string().nullable().meta({ description: 'Parsed Embed URL' }).exactOptional(),
  })
  .meta({ description: 'Youtube Details' })
  .meta({ ref: 'trailer_base' })

export type TrailerBase = z.infer<typeof TrailerBaseSchema>

export const TitleSchema = z
  .object({
    type: z.string().meta({ description: 'Title type' }).exactOptional(),
    title: z.string().meta({ description: 'Title value' }).exactOptional(),
  })
  .meta({ ref: 'title' })

export type Title = z.infer<typeof TitleSchema>

export const DaterangeSchema = z
  .object({
    from: z.string().nullable().meta({ description: 'Date ISO8601' }).exactOptional(),
    to: z.string().nullable().meta({ description: 'Date ISO8601' }).exactOptional(),
    prop: z
      .object({
        from: z
          .object({
            day: z.int().nullable().meta({ description: 'Day' }).exactOptional(),
            month: z.int().nullable().meta({ description: 'Month' }).exactOptional(),
            year: z.int().nullable().meta({ description: 'Year' }).exactOptional(),
          })
          .meta({ description: 'Date Prop From' })
          .exactOptional(),
        to: z
          .object({
            day: z.int().nullable().meta({ description: 'Day' }).exactOptional(),
            month: z.int().nullable().meta({ description: 'Month' }).exactOptional(),
            year: z.int().nullable().meta({ description: 'Year' }).exactOptional(),
          })
          .meta({ description: 'Date Prop To' })
          .exactOptional(),
        string: z.string().nullable().meta({ description: 'Raw parsed string' }).exactOptional(),
      })
      .meta({ description: 'Date Prop' })
      .exactOptional(),
  })
  .meta({ description: 'Date range' })
  .meta({ ref: 'daterange' })

export type Daterange = z.infer<typeof DaterangeSchema>

export const BroadcastSchema = z
  .object({
    day: z.string().nullable().meta({ description: 'Day of the week' }).exactOptional(),
    time: z.string().nullable().meta({ description: 'Time in 24 hour format' }).exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'Timezone (Tz Database format https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)',
      })
      .exactOptional(),
    string: z
      .string()
      .nullable()
      .meta({ description: 'Raw parsed broadcast string' })
      .exactOptional(),
  })
  .meta({ description: 'Broadcast Details' })
  .meta({ ref: 'broadcast' })

export type Broadcast = z.infer<typeof BroadcastSchema>

export const MalUrlSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    type: z.string().meta({ description: 'Type of resource' }).exactOptional(),
    name: z.string().meta({ description: 'Resource Name/Title' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
  })
  .meta({ description: 'Parsed URL Data' })
  .meta({ ref: 'mal_url' })

export type MalUrl = z.infer<typeof MalUrlSchema>

export const AnimeSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: AnimeImagesSchema.exactOptional(),
    trailer: TrailerBaseSchema.exactOptional(),
    approved: z
      .boolean()
      .meta({ description: 'Whether the entry is pending approval on MAL or not' })
      .exactOptional(),
    titles: z.array(TitleSchema).meta({ description: 'All titles' }).exactOptional(),
    title: z.string().meta({ description: 'Title', deprecated: true }).exactOptional(),
    title_english: z
      .string()
      .nullable()
      .meta({ description: 'English Title', deprecated: true })
      .exactOptional(),
    title_japanese: z
      .string()
      .nullable()
      .meta({ description: 'Japanese Title', deprecated: true })
      .exactOptional(),
    title_synonyms: z
      .array(z.string())
      .meta({ description: 'Other Titles', deprecated: true })
      .exactOptional(),
    type: AnimeTypesSchema.nullable().exactOptional(),
    source: z
      .string()
      .nullable()
      .meta({ description: 'Original Material/Source adapted from' })
      .exactOptional(),
    episodes: z.int().nullable().meta({ description: 'Episode count' }).exactOptional(),
    status: z
      .enum(['Finished Airing', 'Currently Airing', 'Not yet aired'])
      .nullable()
      .meta({ description: 'Airing status' })
      .exactOptional(),
    airing: z.boolean().meta({ description: 'Airing boolean' }).exactOptional(),
    aired: DaterangeSchema.exactOptional(),
    duration: z.string().nullable().meta({ description: 'Parsed raw duration' }).exactOptional(),
    rating: z
      .enum([
        'G - All Ages',
        'PG - Children',
        'PG-13 - Teens 13 or older',
        'R - 17+ (violence & profanity)',
        'R+ - Mild Nudity',
        'Rx - Hentai',
      ])
      .nullable()
      .meta({ description: 'Anime audience rating' })
      .exactOptional(),
    score: z.float32().nullable().meta({ description: 'Score' }).exactOptional(),
    scored_by: z.int().nullable().meta({ description: 'Number of users' }).exactOptional(),
    rank: z.int().nullable().meta({ description: 'Ranking' }).exactOptional(),
    popularity: z.int().nullable().meta({ description: 'Popularity' }).exactOptional(),
    members: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have added this entry to their list' })
      .exactOptional(),
    favorites: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    synopsis: z.string().nullable().meta({ description: 'Synopsis' }).exactOptional(),
    background: z.string().nullable().meta({ description: 'Background' }).exactOptional(),
    season: z
      .enum(['summer', 'winter', 'spring', 'fall'])
      .nullable()
      .meta({ description: 'Season' })
      .exactOptional(),
    year: z.int().nullable().meta({ description: 'Year' }).exactOptional(),
    broadcast: BroadcastSchema.exactOptional(),
    producers: z.array(MalUrlSchema).exactOptional(),
    licensors: z.array(MalUrlSchema).exactOptional(),
    studios: z.array(MalUrlSchema).exactOptional(),
    genres: z.array(MalUrlSchema).exactOptional(),
    explicit_genres: z.array(MalUrlSchema).exactOptional(),
    themes: z.array(MalUrlSchema).exactOptional(),
    demographics: z.array(MalUrlSchema).exactOptional(),
  })
  .meta({ description: 'Anime Resource' })
  .meta({ ref: 'anime' })

export type Anime = z.infer<typeof AnimeSchema>

export const MangaSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: MangaImagesSchema.exactOptional(),
    approved: z
      .boolean()
      .meta({ description: 'Whether the entry is pending approval on MAL or not' })
      .exactOptional(),
    titles: z.array(TitleSchema).meta({ description: 'All Titles' }).exactOptional(),
    title: z.string().meta({ description: 'Title', deprecated: true }).exactOptional(),
    title_english: z
      .string()
      .nullable()
      .meta({ description: 'English Title', deprecated: true })
      .exactOptional(),
    title_japanese: z
      .string()
      .nullable()
      .meta({ description: 'Japanese Title', deprecated: true })
      .exactOptional(),
    type: z
      .enum(['Manga', 'Novel', 'Light Novel', 'One-shot', 'Doujinshi', 'Manhua', 'Manhwa', 'OEL'])
      .nullable()
      .meta({ description: 'Manga Type' })
      .exactOptional(),
    chapters: z.int().nullable().meta({ description: 'Chapter count' }).exactOptional(),
    volumes: z.int().nullable().meta({ description: 'Volume count' }).exactOptional(),
    status: z
      .enum(['Finished', 'Publishing', 'On Hiatus', 'Discontinued', 'Not yet published'])
      .meta({ description: 'Publishing status' })
      .exactOptional(),
    publishing: z.boolean().meta({ description: 'Publishing boolean' }).exactOptional(),
    published: DaterangeSchema.exactOptional(),
    score: z.float32().nullable().meta({ description: 'Score' }).exactOptional(),
    scored_by: z.int().nullable().meta({ description: 'Number of users' }).exactOptional(),
    rank: z.int().nullable().meta({ description: 'Ranking' }).exactOptional(),
    popularity: z.int().nullable().meta({ description: 'Popularity' }).exactOptional(),
    members: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have added this entry to their list' })
      .exactOptional(),
    favorites: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    synopsis: z.string().nullable().meta({ description: 'Synopsis' }).exactOptional(),
    background: z.string().nullable().meta({ description: 'Background' }).exactOptional(),
    authors: z.array(MalUrlSchema).exactOptional(),
    serializations: z.array(MalUrlSchema).exactOptional(),
    genres: z.array(MalUrlSchema).exactOptional(),
    explicit_genres: z.array(MalUrlSchema).exactOptional(),
    themes: z.array(MalUrlSchema).exactOptional(),
    demographics: z.array(MalUrlSchema).exactOptional(),
  })
  .meta({ description: 'Manga Resource' })
  .meta({ ref: 'manga' })

export type Manga = z.infer<typeof MangaSchema>

export const CharacterImagesSchema = z
  .object({
    jpg: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL JPG' }).exactOptional(),
        small_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Small Image URL JPG' })
          .exactOptional(),
      })
      .meta({ description: 'Available images in JPG' })
      .exactOptional(),
    webp: z
      .object({
        image_url: z.string().nullable().meta({ description: 'Image URL WEBP' }).exactOptional(),
        small_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Small Image URL WEBP' })
          .exactOptional(),
      })
      .meta({ description: 'Available images in WEBP' })
      .exactOptional(),
  })
  .meta({ ref: 'character_images' })

export type CharacterImages = z.infer<typeof CharacterImagesSchema>

export const CharacterSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: CharacterImagesSchema.exactOptional(),
    name: z.string().meta({ description: 'Name' }).exactOptional(),
    name_kanji: z.string().nullable().meta({ description: 'Name' }).exactOptional(),
    nicknames: z.array(z.string()).meta({ description: 'Other Names' }).exactOptional(),
    favorites: z
      .int()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    about: z.string().nullable().meta({ description: 'Biography' }).exactOptional(),
  })
  .meta({ description: 'Character Resource' })
  .meta({ ref: 'character' })

export type Character = z.infer<typeof CharacterSchema>

export const PersonSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    website_url: z
      .string()
      .nullable()
      .meta({ description: "Person's website URL" })
      .exactOptional(),
    images: PeopleImagesSchema.exactOptional(),
    name: z.string().meta({ description: 'Name' }).exactOptional(),
    given_name: z.string().nullable().meta({ description: 'Given Name' }).exactOptional(),
    family_name: z.string().nullable().meta({ description: 'Family Name' }).exactOptional(),
    alternate_names: z.array(z.string()).meta({ description: 'Other Names' }).exactOptional(),
    birthday: z.string().nullable().meta({ description: 'Birthday Date ISO8601' }).exactOptional(),
    favorites: z
      .int()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    about: z.string().nullable().meta({ description: 'Biography' }).exactOptional(),
  })
  .meta({ description: 'Person Resource' })
  .meta({ ref: 'person' })

export type Person = z.infer<typeof PersonSchema>

export const RandomSchema = z
  .object({
    data: z
      .array(z.union([AnimeSchema, MangaSchema, CharacterSchema, PersonSchema]))
      .exactOptional(),
  })
  .meta({ description: 'Random Resources' })
  .meta({ ref: 'random' })

export type Random = z.infer<typeof RandomSchema>

export const PaginationPlusSchema = z
  .object({
    pagination: z
      .object({
        last_visible_page: z.int().exactOptional(),
        has_next_page: z.boolean().exactOptional(),
        current_page: z.int().exactOptional(),
        items: z
          .object({
            count: z.int().exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'pagination_plus' })

export type PaginationPlus = z.infer<typeof PaginationPlusSchema>

export const SchedulesSchema = z
  .intersection(z.object({ data: z.array(AnimeSchema).exactOptional() }), PaginationPlusSchema)
  .meta({ description: 'Anime resources currently airing' })
  .meta({ ref: 'schedules' })

export type Schedules = z.infer<typeof SchedulesSchema>

export const UsersSearchSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
            username: z.string().meta({ description: 'MyAnimeList Username' }).exactOptional(),
            images: UserImagesSchema.exactOptional(),
            last_online: z
              .string()
              .meta({ description: 'Last Online Date ISO8601' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'User Results' })
  .meta({ ref: 'users_search' })

export type UsersSearch = z.infer<typeof UsersSearchSchema>

export const SeasonsSchema = z
  .object({
    data: z
      .array(
        z.object({
          year: z.int().meta({ description: 'Year' }).exactOptional(),
          seasons: z
            .array(z.string())
            .meta({ description: 'List of available seasons' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of available seasons' })
  .meta({ ref: 'seasons' })

export type Seasons = z.infer<typeof SeasonsSchema>

export const AnimeReviewSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList review URL' }).exactOptional(),
    type: z.string().meta({ description: 'Entry type' }).exactOptional(),
    reactions: z
      .object({
        overall: z.int().meta({ description: 'Overall reaction count' }).exactOptional(),
        nice: z.int().meta({ description: 'Nice reaction count' }).exactOptional(),
        love_it: z.int().meta({ description: 'Love it reaction count' }).exactOptional(),
        funny: z.int().meta({ description: 'Funny reaction count' }).exactOptional(),
        confusing: z.int().meta({ description: 'Confusing reaction count' }).exactOptional(),
        informative: z.int().meta({ description: 'Informative reaction count' }).exactOptional(),
        well_written: z.int().meta({ description: 'Well written reaction count' }).exactOptional(),
        creative: z.int().meta({ description: 'Creative reaction count' }).exactOptional(),
      })
      .meta({ description: 'User reaction count on the review' })
      .exactOptional(),
    date: z.string().meta({ description: 'Review created date ISO8601' }).exactOptional(),
    review: z.string().meta({ description: 'Review content' }).exactOptional(),
    score: z.int().meta({ description: 'Number of user votes on the Review' }).exactOptional(),
    tags: z.array(z.string()).meta({ description: 'Review tags' }).exactOptional(),
    is_spoiler: z.boolean().meta({ description: 'The review contains spoiler' }).exactOptional(),
    is_preliminary: z
      .boolean()
      .meta({ description: 'The review was made before the entry was completed' })
      .exactOptional(),
    episodes_watched: z.int().meta({ description: 'Number of episodes watched' }).exactOptional(),
  })
  .meta({ ref: 'anime_review' })

export type AnimeReview = z.infer<typeof AnimeReviewSchema>

export const MangaReviewSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList review URL' }).exactOptional(),
    type: z.string().meta({ description: 'Entry type' }).exactOptional(),
    reactions: z
      .object({
        overall: z.int().meta({ description: 'Overall reaction count' }).exactOptional(),
        nice: z.int().meta({ description: 'Nice reaction count' }).exactOptional(),
        love_it: z.int().meta({ description: 'Love it reaction count' }).exactOptional(),
        funny: z.int().meta({ description: 'Funny reaction count' }).exactOptional(),
        confusing: z.int().meta({ description: 'Confusing reaction count' }).exactOptional(),
        informative: z.int().meta({ description: 'Informative reaction count' }).exactOptional(),
        well_written: z.int().meta({ description: 'Well written reaction count' }).exactOptional(),
        creative: z.int().meta({ description: 'Creative reaction count' }).exactOptional(),
      })
      .meta({ description: 'User reaction count on the review' })
      .exactOptional(),
    date: z.string().meta({ description: 'Review created date ISO8601' }).exactOptional(),
    review: z.string().meta({ description: 'Review content' }).exactOptional(),
    score: z.int().meta({ description: 'Number of user votes on the Review' }).exactOptional(),
    tags: z.array(z.string()).meta({ description: 'Review tags' }).exactOptional(),
    is_spoiler: z.boolean().meta({ description: 'The review contains spoiler' }).exactOptional(),
    is_preliminary: z
      .boolean()
      .meta({ description: 'The review was made before the entry was completed' })
      .exactOptional(),
  })
  .meta({ ref: 'manga_review' })

export type MangaReview = z.infer<typeof MangaReviewSchema>

export const ReviewsCollectionSchema = z
  .object({ data: z.array(z.union([AnimeReviewSchema, MangaReviewSchema])).exactOptional() })
  .meta({ description: 'Anime & Manga Reviews Resource' })
  .meta({ ref: 'reviews_collection' })

export type ReviewsCollection = z.infer<typeof ReviewsCollectionSchema>

export const UserMetaSchema = z
  .object({
    username: z.string().meta({ description: 'MyAnimeList Username' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList Profile URL' }).exactOptional(),
    images: UserImagesSchema.exactOptional(),
  })
  .meta({ ref: 'user_meta' })

export type UserMeta = z.infer<typeof UserMetaSchema>

export const UserFriendsSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.intersection(
            z.object({ user: UserMetaSchema.exactOptional() }),
            z.object({
              last_online: z
                .string()
                .meta({ description: 'Last Online Date ISO8601 format' })
                .exactOptional(),
              friends_since: z
                .string()
                .meta({ description: 'Friends Since Date ISO8601 format' })
                .exactOptional(),
            }),
          ),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'User Friends' })
  .meta({ ref: 'user_friends' })

export type UserFriends = z.infer<typeof UserFriendsSchema>

export const UserClubsSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
            name: z.string().meta({ description: 'Club Name' }).exactOptional(),
            url: z.string().meta({ description: 'Club URL' }).exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'User Clubs' })
  .meta({ ref: 'user_clubs' })

export type UserClubs = z.infer<typeof UserClubsSchema>

export const AnimeMetaSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: AnimeImagesSchema.exactOptional(),
    title: z.string().meta({ description: 'Entry title' }).exactOptional(),
  })
  .meta({ ref: 'anime_meta' })

export type AnimeMeta = z.infer<typeof AnimeMetaSchema>

export const WatchEpisodesSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            entry: AnimeMetaSchema.exactOptional(),
            episodes: z
              .array(
                z.object({
                  mal_id: z.string().meta({ description: 'MyAnimeList ID' }).exactOptional(),
                  url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
                  title: z.string().meta({ description: 'Episode Title' }).exactOptional(),
                  premium: z
                    .boolean()
                    .meta({ description: 'For MyAnimeList Premium Users' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Recent Episodes (max 2 listed)' })
              .exactOptional(),
            region_locked: z
              .boolean()
              .meta({ description: 'Region Locked Episode' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Watch Episodes' })
  .meta({ ref: 'watch_episodes' })

export type WatchEpisodes = z.infer<typeof WatchEpisodesSchema>

export const TrailerImagesSchema = z
  .object({
    images: z
      .object({
        image_url: z
          .string()
          .nullable()
          .meta({ description: 'Default Image Size URL (120x90)' })
          .exactOptional(),
        small_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Small Image Size URL (640x480)' })
          .exactOptional(),
        medium_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Medium Image Size URL (320x180)' })
          .exactOptional(),
        large_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Large Image Size URL (480x360)' })
          .exactOptional(),
        maximum_image_url: z
          .string()
          .nullable()
          .meta({ description: 'Maximum Image Size URL (1280x720)' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Youtube Images' })
  .meta({ ref: 'trailer_images' })

export type TrailerImages = z.infer<typeof TrailerImagesSchema>

export const TrailerSchema = z
  .intersection(TrailerBaseSchema, TrailerImagesSchema)
  .meta({ description: 'Youtube Details' })
  .meta({ ref: 'trailer' })

export type Trailer = z.infer<typeof TrailerSchema>

export const WatchPromosSchema = z
  .intersection(
    PaginationSchema,
    z.object({
      data: z
        .array(
          z.object({
            title: z.string().meta({ description: 'Promo Title' }).exactOptional(),
            entry: AnimeMetaSchema.exactOptional(),
            trailer: TrailerSchema.exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({ description: 'Watch Promos' })
  .meta({ ref: 'watch_promos' })

export type WatchPromos = z.infer<typeof WatchPromosSchema>

export const AnimeCharactersSchema = z
  .object({
    data: z
      .array(
        z.object({
          character: z
            .object({
              mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
              url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
              images: CharacterImagesSchema.exactOptional(),
              name: z.string().meta({ description: 'Character Name' }).exactOptional(),
            })
            .meta({ description: 'Character details' })
            .exactOptional(),
          role: z.string().meta({ description: "Character's Role" }).exactOptional(),
          voice_actors: z
            .array(
              z.object({
                person: z
                  .object({
                    mal_id: z.int().exactOptional(),
                    url: z.string().exactOptional(),
                    images: PeopleImagesSchema.exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                language: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Anime Characters Resource' })
  .meta({ ref: 'anime_characters' })

export type AnimeCharacters = z.infer<typeof AnimeCharactersSchema>

export const AnimeSearchSchema = z
  .intersection(z.object({ data: z.array(AnimeSchema).exactOptional() }), PaginationPlusSchema)
  .meta({ description: 'Anime Collection Resource' })
  .meta({ ref: 'anime_search' })

export type AnimeSearch = z.infer<typeof AnimeSearchSchema>

export const AnimeEpisodeSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    title: z.string().meta({ description: 'Title' }).exactOptional(),
    title_japanese: z.string().nullable().meta({ description: 'Title Japanese' }).exactOptional(),
    title_romanji: z.string().nullable().meta({ description: 'title_romanji' }).exactOptional(),
    duration: z
      .int()
      .nullable()
      .meta({ description: 'Episode duration in seconds' })
      .exactOptional(),
    aired: z.string().nullable().meta({ description: 'Aired Date ISO8601' }).exactOptional(),
    filler: z.boolean().meta({ description: 'Filler episode' }).exactOptional(),
    recap: z.boolean().meta({ description: 'Recap episode' }).exactOptional(),
    synopsis: z.string().nullable().meta({ description: 'Episode Synopsis' }).exactOptional(),
  })
  .meta({ description: 'Anime Episode Resource' })
  .meta({ ref: 'anime_episode' })

export type AnimeEpisode = z.infer<typeof AnimeEpisodeSchema>

export const AnimeFullSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: AnimeImagesSchema.exactOptional(),
    trailer: TrailerBaseSchema.exactOptional(),
    approved: z
      .boolean()
      .meta({ description: 'Whether the entry is pending approval on MAL or not' })
      .exactOptional(),
    titles: z.array(TitleSchema).meta({ description: 'All titles' }).exactOptional(),
    title: z.string().meta({ description: 'Title', deprecated: true }).exactOptional(),
    title_english: z
      .string()
      .nullable()
      .meta({ description: 'English Title', deprecated: true })
      .exactOptional(),
    title_japanese: z
      .string()
      .nullable()
      .meta({ description: 'Japanese Title', deprecated: true })
      .exactOptional(),
    title_synonyms: z
      .array(z.string())
      .meta({ description: 'Other Titles', deprecated: true })
      .exactOptional(),
    type: AnimeTypesSchema.nullable().exactOptional(),
    source: z
      .string()
      .nullable()
      .meta({ description: 'Original Material/Source adapted from' })
      .exactOptional(),
    episodes: z.int().nullable().meta({ description: 'Episode count' }).exactOptional(),
    status: z
      .enum(['Finished Airing', 'Currently Airing', 'Not yet aired'])
      .nullable()
      .meta({ description: 'Airing status' })
      .exactOptional(),
    airing: z.boolean().meta({ description: 'Airing boolean' }).exactOptional(),
    aired: DaterangeSchema.exactOptional(),
    duration: z.string().nullable().meta({ description: 'Parsed raw duration' }).exactOptional(),
    rating: z
      .enum([
        'G - All Ages',
        'PG - Children',
        'PG-13 - Teens 13 or older',
        'R - 17+ (violence & profanity)',
        'R+ - Mild Nudity',
        'Rx - Hentai',
      ])
      .nullable()
      .meta({ description: 'Anime audience rating' })
      .exactOptional(),
    score: z.float32().nullable().meta({ description: 'Score' }).exactOptional(),
    scored_by: z.int().nullable().meta({ description: 'Number of users' }).exactOptional(),
    rank: z.int().nullable().meta({ description: 'Ranking' }).exactOptional(),
    popularity: z.int().nullable().meta({ description: 'Popularity' }).exactOptional(),
    members: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have added this entry to their list' })
      .exactOptional(),
    favorites: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    synopsis: z.string().nullable().meta({ description: 'Synopsis' }).exactOptional(),
    background: z.string().nullable().meta({ description: 'Background' }).exactOptional(),
    season: z
      .enum(['summer', 'winter', 'spring', 'fall'])
      .nullable()
      .meta({ description: 'Season' })
      .exactOptional(),
    year: z.int().nullable().meta({ description: 'Year' }).exactOptional(),
    broadcast: BroadcastSchema.exactOptional(),
    producers: z.array(MalUrlSchema).exactOptional(),
    licensors: z.array(MalUrlSchema).exactOptional(),
    studios: z.array(MalUrlSchema).exactOptional(),
    genres: z.array(MalUrlSchema).exactOptional(),
    explicit_genres: z.array(MalUrlSchema).exactOptional(),
    themes: z.array(MalUrlSchema).exactOptional(),
    demographics: z.array(MalUrlSchema).exactOptional(),
    relations: z
      .array(
        z.object({
          relation: z.string().meta({ description: 'Relation type' }).exactOptional(),
          entry: z.array(MalUrlSchema).exactOptional(),
        }),
      )
      .exactOptional(),
    theme: z
      .object({
        openings: z.array(z.string()).exactOptional(),
        endings: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    external: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
    streaming: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ description: 'Full anime Resource' })
  .meta({ ref: 'anime_full' })

export type AnimeFull = z.infer<typeof AnimeFullSchema>

export const AnimeRelationsSchema = z
  .object({
    data: z
      .array(
        z.object({
          relation: z.string().meta({ description: 'Relation type' }).exactOptional(),
          entry: z.array(MalUrlSchema).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Anime Relations' })
  .meta({ ref: 'anime_relations' })

export type AnimeRelations = z.infer<typeof AnimeRelationsSchema>

export const AnimeStaffSchema = z
  .object({
    data: z
      .array(
        z.object({
          person: z
            .object({
              mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
              url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
              images: PeopleImagesSchema.exactOptional(),
              name: z.string().meta({ description: 'Name' }).exactOptional(),
            })
            .meta({ description: 'Person details' })
            .exactOptional(),
          positions: z.array(z.string()).meta({ description: 'Staff Positions' }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Anime Staff Resource' })
  .meta({ ref: 'anime_staff' })

export type AnimeStaff = z.infer<typeof AnimeStaffSchema>

export const AnimeStatisticsSchema = z
  .object({
    data: z
      .object({
        watching: z
          .int()
          .meta({ description: 'Number of users watching the resource' })
          .exactOptional(),
        completed: z
          .int()
          .meta({ description: 'Number of users who have completed the resource' })
          .exactOptional(),
        on_hold: z
          .int()
          .meta({ description: 'Number of users who have put the resource on hold' })
          .exactOptional(),
        dropped: z
          .int()
          .meta({ description: 'Number of users who have dropped the resource' })
          .exactOptional(),
        plan_to_watch: z
          .int()
          .meta({ description: 'Number of users who have planned to watch the resource' })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: 'Total number of users who have the resource added to their lists' })
          .exactOptional(),
        scores: z
          .array(
            z.object({
              score: z.int().meta({ description: 'Scoring value' }).exactOptional(),
              votes: z
                .int()
                .meta({ description: 'Number of votes for this score' })
                .exactOptional(),
              percentage: z
                .float32()
                .meta({ description: 'Percentage of votes for this score' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Anime Statistics Resource' })
  .meta({ ref: 'anime_statistics' })

export type AnimeStatistics = z.infer<typeof AnimeStatisticsSchema>

export const AnimeThemesSchema = z
  .object({
    data: z
      .object({
        openings: z.array(z.string()).exactOptional(),
        endings: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Anime Opening and Ending Themes' })
  .meta({ ref: 'anime_themes' })

export type AnimeThemes = z.infer<typeof AnimeThemesSchema>

export const AnimeVideosSchema = z
  .object({
    data: z
      .object({
        promo: z
          .array(
            z.object({
              title: z.string().meta({ description: 'Title' }).exactOptional(),
              trailer: TrailerSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        episodes: z
          .array(
            z.object({
              mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
              url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
              title: z.string().meta({ description: 'Title' }).exactOptional(),
              episode: z.string().meta({ description: 'Episode' }).exactOptional(),
              images: CommonImagesSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        music_videos: z
          .array(
            z.object({
              title: z.string().meta({ description: 'Title' }).exactOptional(),
              video: TrailerSchema.exactOptional(),
              meta: z
                .object({
                  title: z.string().nullable().exactOptional(),
                  author: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Anime Videos Resource' })
  .meta({ ref: 'anime_videos' })

export type AnimeVideos = z.infer<typeof AnimeVideosSchema>

export const CharacterAnimeSchema = z
  .object({
    data: z
      .array(
        z.object({
          role: z.string().meta({ description: "Character's Role" }).exactOptional(),
          anime: AnimeMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Character casted in anime' })
  .meta({ ref: 'character_anime' })

export type CharacterAnime = z.infer<typeof CharacterAnimeSchema>

export const CharactersSearchSchema = z
  .intersection(z.object({ data: z.array(CharacterSchema).exactOptional() }), PaginationPlusSchema)
  .meta({ description: 'Characters Search Resource' })
  .meta({ ref: 'characters_search' })

export type CharactersSearch = z.infer<typeof CharactersSearchSchema>

export const MangaMetaSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: MangaImagesSchema.exactOptional(),
    title: z.string().meta({ description: 'Entry title' }).exactOptional(),
  })
  .meta({ ref: 'manga_meta' })

export type MangaMeta = z.infer<typeof MangaMetaSchema>

export const PersonMetaSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: PeopleImagesSchema.exactOptional(),
    name: z.string().meta({ description: 'Entry name' }).exactOptional(),
  })
  .meta({ ref: 'person_meta' })

export type PersonMeta = z.infer<typeof PersonMetaSchema>

export const CharacterFullSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: CharacterImagesSchema.exactOptional(),
    name: z.string().meta({ description: 'Name' }).exactOptional(),
    name_kanji: z.string().nullable().meta({ description: 'Name' }).exactOptional(),
    nicknames: z.array(z.string()).meta({ description: 'Other Names' }).exactOptional(),
    favorites: z
      .int()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    about: z.string().nullable().meta({ description: 'Biography' }).exactOptional(),
    anime: z
      .array(
        z.object({
          role: z.string().meta({ description: "Character's Role" }).exactOptional(),
          anime: AnimeMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    manga: z
      .array(
        z.object({
          role: z.string().meta({ description: "Character's Role" }).exactOptional(),
          manga: MangaMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    voices: z
      .array(
        z.object({
          language: z.string().meta({ description: "Character's Role" }).exactOptional(),
          person: PersonMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Character Resource' })
  .meta({ ref: 'character_full' })

export type CharacterFull = z.infer<typeof CharacterFullSchema>

export const CharacterMangaSchema = z
  .object({
    data: z
      .array(
        z.object({
          role: z.string().meta({ description: "Character's Role" }).exactOptional(),
          manga: MangaMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Character casted in manga' })
  .meta({ ref: 'character_manga' })

export type CharacterManga = z.infer<typeof CharacterMangaSchema>

export const CharacterVoiceActorsSchema = z
  .object({
    data: z
      .array(
        z.object({
          language: z.string().meta({ description: "Character's Role" }).exactOptional(),
          person: PersonMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Character voice actors' })
  .meta({ ref: 'character_voice_actors' })

export type CharacterVoiceActors = z.infer<typeof CharacterVoiceActorsSchema>

export const ClubSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    name: z.string().meta({ description: 'Club name' }).exactOptional(),
    url: z.string().meta({ description: 'Club URL' }).exactOptional(),
    images: CommonImagesSchema.exactOptional(),
    members: z.int().meta({ description: 'Number of club members' }).exactOptional(),
    category: z
      .enum([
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
      ])
      .meta({ description: 'Club Category' })
      .exactOptional(),
    created: z.string().meta({ description: 'Date Created ISO8601' }).exactOptional(),
    access: z
      .enum(['public', 'private', 'secret'])
      .meta({ description: 'Club access' })
      .exactOptional(),
  })
  .meta({ description: 'Club Resource' })
  .meta({ ref: 'club' })

export type Club = z.infer<typeof ClubSchema>

export const ClubsSearchSchema = z
  .intersection(z.object({ data: z.array(ClubSchema).exactOptional() }), PaginationSchema)
  .meta({ description: 'Clubs Search Resource' })
  .meta({ ref: 'clubs_search' })

export type ClubsSearch = z.infer<typeof ClubsSearchSchema>

export const ClubRelationsSchema = z
  .object({
    data: z
      .object({
        anime: z.array(MalUrlSchema).exactOptional(),
        manga: z.array(MalUrlSchema).exactOptional(),
        characters: z.array(MalUrlSchema).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Club Relations' })
  .meta({ ref: 'club_relations' })

export type ClubRelations = z.infer<typeof ClubRelationsSchema>

export const ClubStaffSchema = z
  .object({
    data: z
      .array(
        z.object({
          url: z.string().meta({ description: 'User URL' }).exactOptional(),
          username: z.string().meta({ description: "User's username" }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Club Staff Resource' })
  .meta({ ref: 'club_staff' })

export type ClubStaff = z.infer<typeof ClubStaffSchema>

export const MalUrl2Schema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    type: z.string().meta({ description: 'Type of resource' }).exactOptional(),
    title: z.string().meta({ description: 'Resource Name/Title' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
  })
  .meta({ description: 'Parsed URL Data' })
  .meta({ ref: 'mal_url_2' })

export type MalUrl2 = z.infer<typeof MalUrl2Schema>

export const EntryMetaSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    image_url: z.string().meta({ description: 'Image URL' }).exactOptional(),
    name: z.string().meta({ description: 'Entry Name/Title' }).exactOptional(),
  })
  .meta({ description: 'Entry Meta data' })
  .meta({ ref: 'entry_meta' })

export type EntryMeta = z.infer<typeof EntryMetaSchema>

export const RelationSchema = z
  .object({
    relation: z.string().meta({ description: 'Relation type' }).exactOptional(),
    entry: z.array(MalUrlSchema).meta({ description: 'Related entries' }).exactOptional(),
  })
  .meta({ description: 'Related resources' })
  .meta({ ref: 'relation' })

export type Relation = z.infer<typeof RelationSchema>

export const UserByIdSchema = z
  .object({
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    username: z.string().meta({ description: 'MyAnimeList Username' }).exactOptional(),
  })
  .meta({ description: 'User Meta By ID' })
  .meta({ ref: 'user_by_id' })

export type UserById = z.infer<typeof UserByIdSchema>

export const CharacterMetaSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: CharacterImagesSchema.exactOptional(),
    name: z.string().meta({ description: 'Entry name' }).exactOptional(),
  })
  .meta({ ref: 'character_meta' })

export type CharacterMeta = z.infer<typeof CharacterMetaSchema>

export const ExternalLinksSchema = z
  .object({
    data: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ description: 'External links' })
  .meta({ ref: 'external_links' })

export type ExternalLinks = z.infer<typeof ExternalLinksSchema>

export const ForumSchema = z
  .object({
    data: z
      .array(
        z.object({
          mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
          url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
          title: z.string().meta({ description: 'Title' }).exactOptional(),
          date: z.string().meta({ description: 'Post Date ISO8601' }).exactOptional(),
          author_username: z
            .string()
            .meta({ description: 'Author MyAnimeList Username' })
            .exactOptional(),
          author_url: z.string().meta({ description: 'Author Profile URL' }).exactOptional(),
          comments: z.int().meta({ description: 'Comment count' }).exactOptional(),
          last_comment: z
            .object({
              url: z.string().meta({ description: 'Last comment URL' }).exactOptional(),
              author_username: z
                .string()
                .meta({ description: 'Author MyAnimeList Username' })
                .exactOptional(),
              author_url: z.string().meta({ description: 'Author Profile URL' }).exactOptional(),
              date: z
                .string()
                .nullable()
                .meta({ description: 'Last comment date posted ISO8601' })
                .exactOptional(),
            })
            .meta({ description: 'Last comment details' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Forum Resource' })
  .meta({ ref: 'forum' })

export type Forum = z.infer<typeof ForumSchema>

export const GenreSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    name: z.string().meta({ description: 'Genre Name' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    count: z.int().meta({ description: "Genre's entry count" }).exactOptional(),
  })
  .meta({ description: 'Genre Resource' })
  .meta({ ref: 'genre' })

export type Genre = z.infer<typeof GenreSchema>

export const GenresSchema = z
  .object({ data: z.array(GenreSchema).exactOptional() })
  .meta({ description: 'Genres Collection Resource' })
  .meta({ ref: 'genres' })

export type Genres = z.infer<typeof GenresSchema>

export const MagazineSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    name: z.string().meta({ description: 'Magazine Name' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    count: z.int().meta({ description: "Magazine's manga count" }).exactOptional(),
  })
  .meta({ description: 'Magazine Resource' })
  .meta({ ref: 'magazine' })

export type Magazine = z.infer<typeof MagazineSchema>

export const MagazinesSchema = z
  .intersection(z.object({ data: z.array(MagazineSchema).exactOptional() }), PaginationSchema)
  .meta({ description: 'Magazine Collection Resource' })
  .meta({ ref: 'magazines' })

export type Magazines = z.infer<typeof MagazinesSchema>

export const MangaCharactersSchema = z
  .object({
    data: z
      .array(
        z.object({
          character: CharacterMetaSchema.exactOptional(),
          role: z.string().meta({ description: "Character's Role" }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Manga Characters Resource' })
  .meta({ ref: 'manga_characters' })

export type MangaCharacters = z.infer<typeof MangaCharactersSchema>

export const MangaSearchSchema = z
  .intersection(z.object({ data: z.array(MangaSchema).exactOptional() }), PaginationPlusSchema)
  .meta({ description: 'Manga Search Resource' })
  .meta({ ref: 'manga_search' })

export type MangaSearch = z.infer<typeof MangaSearchSchema>

export const MangaFullSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: MangaImagesSchema.exactOptional(),
    approved: z
      .boolean()
      .meta({ description: 'Whether the entry is pending approval on MAL or not' })
      .exactOptional(),
    titles: z.array(TitleSchema).meta({ description: 'All Titles' }).exactOptional(),
    title: z.string().meta({ description: 'Title', deprecated: true }).exactOptional(),
    title_english: z
      .string()
      .nullable()
      .meta({ description: 'English Title', deprecated: true })
      .exactOptional(),
    title_japanese: z
      .string()
      .nullable()
      .meta({ description: 'Japanese Title', deprecated: true })
      .exactOptional(),
    title_synonyms: z
      .array(z.string())
      .meta({ description: 'Other Titles', deprecated: true })
      .exactOptional(),
    type: z
      .enum(['Manga', 'Novel', 'Light Novel', 'One-shot', 'Doujinshi', 'Manhua', 'Manhwa', 'OEL'])
      .nullable()
      .meta({ description: 'Manga Type' })
      .exactOptional(),
    chapters: z.int().nullable().meta({ description: 'Chapter count' }).exactOptional(),
    volumes: z.int().nullable().meta({ description: 'Volume count' }).exactOptional(),
    status: z
      .enum(['Finished', 'Publishing', 'On Hiatus', 'Discontinued', 'Not yet published'])
      .meta({ description: 'Publishing status' })
      .exactOptional(),
    publishing: z.boolean().meta({ description: 'Publishing boolean' }).exactOptional(),
    published: DaterangeSchema.exactOptional(),
    score: z.float32().nullable().meta({ description: 'Score' }).exactOptional(),
    scored_by: z.int().nullable().meta({ description: 'Number of users' }).exactOptional(),
    rank: z.int().nullable().meta({ description: 'Ranking' }).exactOptional(),
    popularity: z.int().nullable().meta({ description: 'Popularity' }).exactOptional(),
    members: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have added this entry to their list' })
      .exactOptional(),
    favorites: z
      .int()
      .nullable()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    synopsis: z.string().nullable().meta({ description: 'Synopsis' }).exactOptional(),
    background: z.string().nullable().meta({ description: 'Background' }).exactOptional(),
    authors: z.array(MalUrlSchema).exactOptional(),
    serializations: z.array(MalUrlSchema).exactOptional(),
    genres: z.array(MalUrlSchema).exactOptional(),
    explicit_genres: z.array(MalUrlSchema).exactOptional(),
    themes: z.array(MalUrlSchema).exactOptional(),
    demographics: z.array(MalUrlSchema).exactOptional(),
    relations: z
      .array(
        z.object({
          relation: z.string().meta({ description: 'Relation type' }).exactOptional(),
          entry: z.array(MalUrlSchema).exactOptional(),
        }),
      )
      .exactOptional(),
    external: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ description: 'Manga Resource' })
  .meta({ ref: 'manga_full' })

export type MangaFull = z.infer<typeof MangaFullSchema>

export const MangaStatisticsSchema = z
  .object({
    data: z
      .object({
        reading: z
          .int()
          .meta({ description: 'Number of users reading the resource' })
          .exactOptional(),
        completed: z
          .int()
          .meta({ description: 'Number of users who have completed the resource' })
          .exactOptional(),
        on_hold: z
          .int()
          .meta({ description: 'Number of users who have put the resource on hold' })
          .exactOptional(),
        dropped: z
          .int()
          .meta({ description: 'Number of users who have dropped the resource' })
          .exactOptional(),
        plan_to_read: z
          .int()
          .meta({ description: 'Number of users who have planned to read the resource' })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: 'Total number of users who have the resource added to their lists' })
          .exactOptional(),
        scores: z
          .array(
            z.object({
              score: z.int().meta({ description: 'Scoring value' }).exactOptional(),
              votes: z
                .int()
                .meta({ description: 'Number of votes for this score' })
                .exactOptional(),
              percentage: z
                .float32()
                .meta({ description: 'Percentage of votes for this score' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Manga Statistics Resource' })
  .meta({ ref: 'manga_statistics' })

export type MangaStatistics = z.infer<typeof MangaStatisticsSchema>

export const MoreinfoSchema = z
  .object({
    data: z
      .object({
        moreinfo: z
          .string()
          .nullable()
          .meta({ description: 'Additional information on the entry' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'More Info Resource' })
  .meta({ ref: 'moreinfo' })

export type Moreinfo = z.infer<typeof MoreinfoSchema>

export const PersonAnimeSchema = z
  .object({
    data: z
      .array(
        z.object({
          position: z.string().meta({ description: "Person's position" }).exactOptional(),
          anime: AnimeMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Person anime staff positions' })
  .meta({ ref: 'person_anime' })

export type PersonAnime = z.infer<typeof PersonAnimeSchema>

export const PeopleSearchSchema = z
  .intersection(z.object({ data: z.array(PersonSchema).exactOptional() }), PaginationPlusSchema)
  .meta({ description: 'People Search' })
  .meta({ ref: 'people_search' })

export type PeopleSearch = z.infer<typeof PeopleSearchSchema>

export const PersonFullSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    website_url: z
      .string()
      .nullable()
      .meta({ description: "Person's website URL" })
      .exactOptional(),
    images: PeopleImagesSchema.exactOptional(),
    name: z.string().meta({ description: 'Name' }).exactOptional(),
    given_name: z.string().nullable().meta({ description: 'Given Name' }).exactOptional(),
    family_name: z.string().nullable().meta({ description: 'Family Name' }).exactOptional(),
    alternate_names: z.array(z.string()).meta({ description: 'Other Names' }).exactOptional(),
    birthday: z.string().nullable().meta({ description: 'Birthday Date ISO8601' }).exactOptional(),
    favorites: z
      .int()
      .meta({ description: 'Number of users who have favorited this entry' })
      .exactOptional(),
    about: z.string().nullable().meta({ description: 'Biography' }).exactOptional(),
    anime: z
      .array(
        z.object({
          position: z.string().meta({ description: "Person's position" }).exactOptional(),
          anime: AnimeMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    manga: z
      .array(
        z.object({
          position: z.string().meta({ description: "Person's position" }).exactOptional(),
          manga: MangaMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    voices: z
      .array(
        z.object({
          role: z
            .string()
            .meta({ description: "Person's Character's role in the anime" })
            .exactOptional(),
          anime: AnimeMetaSchema.exactOptional(),
          character: CharacterMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Person Resource' })
  .meta({ ref: 'person_full' })

export type PersonFull = z.infer<typeof PersonFullSchema>

export const PersonMangaSchema = z
  .object({
    data: z
      .array(
        z.object({
          position: z.string().meta({ description: "Person's position" }).exactOptional(),
          manga: MangaMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: "Person's mangaography" })
  .meta({ ref: 'person_manga' })

export type PersonManga = z.infer<typeof PersonMangaSchema>

export const PersonVoiceActingRolesSchema = z
  .object({
    data: z
      .array(
        z.object({
          role: z
            .string()
            .meta({ description: "Person's Character's role in the anime" })
            .exactOptional(),
          anime: AnimeMetaSchema.exactOptional(),
          character: CharacterMetaSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: "Person's voice acting roles" })
  .meta({ ref: 'person_voice_acting_roles' })

export type PersonVoiceActingRoles = z.infer<typeof PersonVoiceActingRolesSchema>

export const PicturesSchema = z
  .object({
    data: z.array(z.object({ images: AnimeImagesSchema.exactOptional() })).exactOptional(),
  })
  .meta({ description: 'Pictures Resource' })
  .meta({ ref: 'pictures' })

export type Pictures = z.infer<typeof PicturesSchema>

export const PicturesVariantsSchema = z
  .object({
    data: z.array(z.object({ images: CommonImagesSchema.exactOptional() })).exactOptional(),
  })
  .meta({ description: 'Pictures Resource' })
  .meta({ ref: 'pictures_variants' })

export type PicturesVariants = z.infer<typeof PicturesVariantsSchema>

export const ProducerSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    titles: z.array(TitleSchema).meta({ description: 'All titles' }).exactOptional(),
    images: CommonImagesSchema.exactOptional(),
    favorites: z.int().meta({ description: "Producers's member favorites count" }).exactOptional(),
    count: z.int().meta({ description: "Producers's anime count" }).exactOptional(),
    established: z
      .string()
      .nullable()
      .meta({ description: 'Established Date ISO8601' })
      .exactOptional(),
    about: z.string().nullable().meta({ description: 'About the Producer' }).exactOptional(),
  })
  .meta({ description: 'Producers Resource' })
  .meta({ ref: 'producer' })

export type Producer = z.infer<typeof ProducerSchema>

export const ProducersSchema = z
  .intersection(z.object({ data: z.array(ProducerSchema).exactOptional() }), PaginationSchema)
  .meta({ description: 'Producers Collection Resource' })
  .meta({ ref: 'producers' })

export type Producers = z.infer<typeof ProducersSchema>

export const ProducerFullSchema = z
  .object({
    mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    titles: z.array(TitleSchema).meta({ description: 'All titles' }).exactOptional(),
    images: CommonImagesSchema.exactOptional(),
    favorites: z.int().meta({ description: "Producers's member favorites count" }).exactOptional(),
    count: z.int().meta({ description: "Producers's anime count" }).exactOptional(),
    established: z
      .string()
      .nullable()
      .meta({ description: 'Established Date ISO8601' })
      .exactOptional(),
    about: z.string().nullable().meta({ description: 'About the Producer' }).exactOptional(),
    external: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ description: 'Producers Resource' })
  .meta({ ref: 'producer_full' })

export type ProducerFull = z.infer<typeof ProducerFullSchema>

export const UserAboutSchema = z
  .object({
    data: z
      .array(
        z.object({
          about: z
            .string()
            .nullable()
            .meta({
              description:
                'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'user_about' })

export type UserAbout = z.infer<typeof UserAboutSchema>

export const UserFavoritesSchema = z
  .object({
    anime: z
      .array(
        z.intersection(
          z.object({ type: z.string().exactOptional(), start_year: z.int().exactOptional() }),
          AnimeMetaSchema,
        ),
      )
      .meta({ description: 'Favorite Anime' })
      .exactOptional(),
    manga: z
      .array(
        z.intersection(
          z.object({ type: z.string().exactOptional(), start_year: z.int().exactOptional() }),
          MangaMetaSchema,
        ),
      )
      .meta({ description: 'Favorite Manga' })
      .exactOptional(),
    characters: z
      .array(z.intersection(CharacterMetaSchema, MalUrl2Schema))
      .meta({ description: 'Favorite Characters' })
      .exactOptional(),
    people: z.array(CharacterMetaSchema).meta({ description: 'Favorite People' }).exactOptional(),
  })
  .meta({ ref: 'user_favorites' })

export type UserFavorites = z.infer<typeof UserFavoritesSchema>

export const UserProfileFullSchema = z
  .object({
    mal_id: z.int().nullable().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    username: z.string().meta({ description: 'MyAnimeList Username' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: UserImagesSchema.exactOptional(),
    last_online: z
      .string()
      .nullable()
      .meta({ description: 'Last Online Date ISO8601' })
      .exactOptional(),
    gender: z.string().nullable().meta({ description: 'User Gender' }).exactOptional(),
    birthday: z.string().nullable().meta({ description: 'Birthday Date ISO8601' }).exactOptional(),
    location: z.string().nullable().meta({ description: 'Location' }).exactOptional(),
    joined: z.string().nullable().meta({ description: 'Joined Date ISO8601' }).exactOptional(),
    statistics: z
      .object({
        anime: z
          .object({
            days_watched: z
              .float32()
              .meta({ description: 'Number of days spent watching Anime' })
              .exactOptional(),
            mean_score: z.float32().meta({ description: 'Mean Score' }).exactOptional(),
            watching: z.int().meta({ description: 'Anime Watching' }).exactOptional(),
            completed: z.int().meta({ description: 'Anime Completed' }).exactOptional(),
            on_hold: z.int().meta({ description: 'Anime On-Hold' }).exactOptional(),
            dropped: z.int().meta({ description: 'Anime Dropped' }).exactOptional(),
            plan_to_watch: z.int().meta({ description: 'Anime Planned to Watch' }).exactOptional(),
            total_entries: z
              .int()
              .meta({ description: 'Total Anime entries on User list' })
              .exactOptional(),
            rewatched: z.int().meta({ description: 'Anime re-watched' }).exactOptional(),
            episodes_watched: z
              .int()
              .meta({ description: 'Number of Anime Episodes Watched' })
              .exactOptional(),
          })
          .meta({ description: 'Anime Statistics' })
          .exactOptional(),
        manga: z
          .object({
            days_read: z
              .float32()
              .meta({ description: 'Number of days spent reading Manga' })
              .exactOptional(),
            mean_score: z.float32().meta({ description: 'Mean Score' }).exactOptional(),
            reading: z.int().meta({ description: 'Manga Reading' }).exactOptional(),
            completed: z.int().meta({ description: 'Manga Completed' }).exactOptional(),
            on_hold: z.int().meta({ description: 'Manga On-Hold' }).exactOptional(),
            dropped: z.int().meta({ description: 'Manga Dropped' }).exactOptional(),
            plan_to_read: z.int().meta({ description: 'Manga Planned to Read' }).exactOptional(),
            total_entries: z
              .int()
              .meta({ description: 'Total Manga entries on User list' })
              .exactOptional(),
            reread: z.int().meta({ description: 'Manga re-read' }).exactOptional(),
            chapters_read: z
              .int()
              .meta({ description: 'Number of Manga Chapters Read' })
              .exactOptional(),
            volumes_read: z
              .int()
              .meta({ description: 'Number of Manga Volumes Read' })
              .exactOptional(),
          })
          .meta({ description: 'Manga Statistics' })
          .exactOptional(),
      })
      .exactOptional(),
    external: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ description: 'Transform the resource into an array.' })
  .meta({ ref: 'user_profile_full' })

export type UserProfileFull = z.infer<typeof UserProfileFullSchema>

export const HistorySchema = z
  .object({
    entry: MalUrlSchema.exactOptional(),
    increment: z
      .int()
      .meta({ description: 'Number of episodes/chapters watched/read' })
      .exactOptional(),
    date: z.string().meta({ description: 'Date ISO8601' }).exactOptional(),
  })
  .meta({ description: 'Transform the resource into an array.' })
  .meta({ ref: 'history' })

export type History = z.infer<typeof HistorySchema>

export const UserHistorySchema = z
  .object({ data: z.array(HistorySchema).exactOptional() })
  .meta({ ref: 'user_history' })

export type UserHistory = z.infer<typeof UserHistorySchema>

export const UserUpdatesSchema = z
  .object({
    data: z
      .object({
        anime: z
          .array(
            z.intersection(
              z.object({ entry: AnimeMetaSchema.exactOptional() }),
              z.object({
                score: z.int().nullable().exactOptional(),
                status: z.string().exactOptional(),
                episodes_seen: z.int().nullable().exactOptional(),
                episodes_total: z.int().nullable().exactOptional(),
                date: z.string().meta({ description: 'ISO8601 format' }).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'Last updated Anime' })
          .exactOptional(),
        manga: z
          .array(
            z.intersection(
              z.object({ entry: MangaMetaSchema.exactOptional() }),
              z.object({
                score: z.int().nullable().exactOptional(),
                status: z.string().exactOptional(),
                chapters_read: z.int().nullable().exactOptional(),
                chapters_total: z.int().nullable().exactOptional(),
                volumes_read: z.int().nullable().exactOptional(),
                volumes_total: z.int().nullable().exactOptional(),
                date: z.string().meta({ description: 'ISO8601 format' }).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'Last updated Manga' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'user_updates' })

export type UserUpdates = z.infer<typeof UserUpdatesSchema>

export const UserProfileSchema = z
  .object({
    mal_id: z.int().nullable().meta({ description: 'MyAnimeList ID' }).exactOptional(),
    username: z.string().meta({ description: 'MyAnimeList Username' }).exactOptional(),
    url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
    images: UserImagesSchema.exactOptional(),
    last_online: z
      .string()
      .nullable()
      .meta({ description: 'Last Online Date ISO8601' })
      .exactOptional(),
    gender: z.string().nullable().meta({ description: 'User Gender' }).exactOptional(),
    birthday: z.string().nullable().meta({ description: 'Birthday Date ISO8601' }).exactOptional(),
    location: z.string().nullable().meta({ description: 'Location' }).exactOptional(),
    joined: z.string().nullable().meta({ description: 'Joined Date ISO8601' }).exactOptional(),
  })
  .meta({ ref: 'user_profile' })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UsersTempSchema = z
  .object({
    data: z
      .array(
        z.object({
          mal_id: z.int().meta({ description: 'MyAnimeList ID' }).exactOptional(),
          username: z.string().meta({ description: 'MyAnimeList Username' }).exactOptional(),
          url: z.string().meta({ description: 'MyAnimeList URL' }).exactOptional(),
          images: z
            .object({
              jpg: z
                .object({
                  image_url: z
                    .string()
                    .meta({ description: 'Image URL JPG (225x335)' })
                    .exactOptional(),
                })
                .meta({ description: 'Available images in JPG' })
                .exactOptional(),
              webp: z
                .object({
                  image_url: z
                    .string()
                    .meta({ description: 'Image URL WEBP (225x335)' })
                    .exactOptional(),
                })
                .meta({ description: 'Available images in WEBP' })
                .exactOptional(),
            })
            .meta({ description: 'Images' })
            .exactOptional(),
          last_online: z.string().meta({ description: 'Last Online Date ISO8601' }).exactOptional(),
          gender: z.string().meta({ description: 'User Gender' }).exactOptional(),
          birthday: z.string().meta({ description: 'Birthday Date ISO8601' }).exactOptional(),
          location: z.string().meta({ description: 'Location' }).exactOptional(),
          joined: z.string().meta({ description: 'Joined Date ISO8601' }).exactOptional(),
          anime_stats: z
            .object({
              days_watched: z
                .float32()
                .meta({ description: 'Number of days spent watching Anime' })
                .exactOptional(),
              mean_score: z.float32().meta({ description: 'Mean Score' }).exactOptional(),
              watching: z.int().meta({ description: 'Anime Watching' }).exactOptional(),
              completed: z.int().meta({ description: 'Anime Completed' }).exactOptional(),
              on_hold: z.int().meta({ description: 'Anime On-Hold' }).exactOptional(),
              dropped: z.int().meta({ description: 'Anime Dropped' }).exactOptional(),
              plan_to_watch: z
                .int()
                .meta({ description: 'Anime Planned to Watch' })
                .exactOptional(),
              total_entries: z
                .int()
                .meta({ description: 'Total Anime entries on User list' })
                .exactOptional(),
              rewatched: z.int().meta({ description: 'Anime re-watched' }).exactOptional(),
              episodes_watched: z
                .int()
                .meta({ description: 'Number of Anime Episodes Watched' })
                .exactOptional(),
            })
            .meta({ description: 'Anime Stats' })
            .exactOptional(),
          manga_stats: z
            .object({
              days_read: z
                .float32()
                .meta({ description: 'Number of days spent reading Manga' })
                .exactOptional(),
              mean_score: z.float32().meta({ description: 'Mean Score' }).exactOptional(),
              reading: z.int().meta({ description: 'Manga Reading' }).exactOptional(),
              completed: z.int().meta({ description: 'Manga Completed' }).exactOptional(),
              on_hold: z.int().meta({ description: 'Manga On-Hold' }).exactOptional(),
              dropped: z.int().meta({ description: 'Manga Dropped' }).exactOptional(),
              plan_to_read: z.int().meta({ description: 'Manga Planned to Read' }).exactOptional(),
              total_entries: z
                .int()
                .meta({ description: 'Total Manga entries on User list' })
                .exactOptional(),
              reread: z.int().meta({ description: 'Manga re-read' }).exactOptional(),
              chapters_read: z
                .int()
                .meta({ description: 'Number of Manga Chapters Read' })
                .exactOptional(),
              volumes_read: z
                .int()
                .meta({ description: 'Number of Manga Volumes Read' })
                .exactOptional(),
            })
            .meta({ description: 'Manga Stats' })
            .exactOptional(),
          favorites: z
            .object({
              anime: z
                .array(EntryMetaSchema)
                .meta({ description: 'Favorite Anime' })
                .exactOptional(),
              manga: z
                .array(EntryMetaSchema)
                .meta({ description: 'Favorite Manga' })
                .exactOptional(),
              characters: z
                .array(EntryMetaSchema)
                .meta({ description: 'Favorite Characters' })
                .exactOptional(),
              people: z
                .array(EntryMetaSchema)
                .meta({ description: 'Favorite People' })
                .exactOptional(),
            })
            .meta({ description: 'Favorite entries' })
            .exactOptional(),
          about: z
            .string()
            .meta({
              description:
                'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Transform the resource into an array.' })
  .meta({ ref: 'users_temp' })

export type UsersTemp = z.infer<typeof UsersTempSchema>

export const UserStatisticsSchema = z
  .object({
    data: z
      .object({
        anime: z
          .object({
            days_watched: z
              .float32()
              .meta({ description: 'Number of days spent watching Anime' })
              .exactOptional(),
            mean_score: z.float32().meta({ description: 'Mean Score' }).exactOptional(),
            watching: z.int().meta({ description: 'Anime Watching' }).exactOptional(),
            completed: z.int().meta({ description: 'Anime Completed' }).exactOptional(),
            on_hold: z.int().meta({ description: 'Anime On-Hold' }).exactOptional(),
            dropped: z.int().meta({ description: 'Anime Dropped' }).exactOptional(),
            plan_to_watch: z.int().meta({ description: 'Anime Planned to Watch' }).exactOptional(),
            total_entries: z
              .int()
              .meta({ description: 'Total Anime entries on User list' })
              .exactOptional(),
            rewatched: z.int().meta({ description: 'Anime re-watched' }).exactOptional(),
            episodes_watched: z
              .int()
              .meta({ description: 'Number of Anime Episodes Watched' })
              .exactOptional(),
          })
          .meta({ description: 'Anime Statistics' })
          .exactOptional(),
        manga: z
          .object({
            days_read: z
              .float32()
              .meta({ description: 'Number of days spent reading Manga' })
              .exactOptional(),
            mean_score: z.float32().meta({ description: 'Mean Score' }).exactOptional(),
            reading: z.int().meta({ description: 'Manga Reading' }).exactOptional(),
            completed: z.int().meta({ description: 'Manga Completed' }).exactOptional(),
            on_hold: z.int().meta({ description: 'Manga On-Hold' }).exactOptional(),
            dropped: z.int().meta({ description: 'Manga Dropped' }).exactOptional(),
            plan_to_read: z.int().meta({ description: 'Manga Planned to Read' }).exactOptional(),
            total_entries: z
              .int()
              .meta({ description: 'Total Manga entries on User list' })
              .exactOptional(),
            reread: z.int().meta({ description: 'Manga re-read' }).exactOptional(),
            chapters_read: z
              .int()
              .meta({ description: 'Number of Manga Chapters Read' })
              .exactOptional(),
            volumes_read: z
              .int()
              .meta({ description: 'Number of Manga Volumes Read' })
              .exactOptional(),
          })
          .meta({ description: 'Manga Statistics' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'user_statistics' })

export type UserStatistics = z.infer<typeof UserStatisticsSchema>

export const RecommendationsSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            mal_id: z
              .string()
              .meta({
                description:
                  "MAL IDs of recommendations is both of the MAL ID's with a `-` delimiter",
              })
              .exactOptional(),
            entry: z
              .array(z.union([AnimeMetaSchema, MangaMetaSchema]))
              .meta({ description: 'Array of 2 entries that are being recommended to each other' })
              .exactOptional(),
            content: z
              .string()
              .meta({ description: 'Recommendation context provided by the user' })
              .exactOptional(),
            user: UserByIdSchema.exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Recommendations' })
  .meta({ ref: 'recommendations' })

export type Recommendations = z.infer<typeof RecommendationsSchema>

export const EntryRecommendationsSchema = z
  .object({
    data: z
      .object({
        url: z.string().meta({ description: 'Recommendation MyAnimeList URL' }).exactOptional(),
        votes: z
          .int()
          .meta({ description: 'Number of users who have recommended this entry' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Entry Recommendations Resource' })
  .meta({ ref: 'entry_recommendations' })

export type EntryRecommendations = z.infer<typeof EntryRecommendationsSchema>

export const AnimeReviewsSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.intersection(z.object({ user: UserMetaSchema.exactOptional() }), AnimeReviewSchema),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Anime Reviews Resource' })
  .meta({ ref: 'anime_reviews' })

export type AnimeReviews = z.infer<typeof AnimeReviewsSchema>

export const MangaReviewsSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.intersection(z.object({ user: UserMetaSchema.exactOptional() }), MangaReviewSchema),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Manga Reviews Resource' })
  .meta({ ref: 'manga_reviews' })

export type MangaReviews = z.infer<typeof MangaReviewsSchema>

export const StreamingLinksSchema = z
  .object({
    data: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ description: 'Streaming links' })
  .meta({ ref: 'streaming_links' })

export type StreamingLinks = z.infer<typeof StreamingLinksSchema>

export const AnimeUserupdatesSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            user: UserMetaSchema.exactOptional(),
            score: z.int().nullable().meta({ description: 'User Score' }).exactOptional(),
            status: z.string().meta({ description: 'User list status' }).exactOptional(),
            episodes_seen: z
              .int()
              .nullable()
              .meta({ description: 'Number of episodes seen' })
              .exactOptional(),
            episodes_total: z
              .int()
              .nullable()
              .meta({ description: 'Total number of episodes' })
              .exactOptional(),
            date: z.string().meta({ description: 'Last updated date ISO8601' }).exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Anime User Updates Resource' })
  .meta({ ref: 'anime_userupdates' })

export type AnimeUserupdates = z.infer<typeof AnimeUserupdatesSchema>

export const MangaUserupdatesSchema = z
  .intersection(
    z.object({
      data: z
        .array(
          z.object({
            user: UserMetaSchema.exactOptional(),
            score: z.int().nullable().meta({ description: 'User Score' }).exactOptional(),
            status: z.string().meta({ description: 'User list status' }).exactOptional(),
            volumes_read: z.int().meta({ description: 'Number of volumes read' }).exactOptional(),
            volumes_total: z.int().meta({ description: 'Total number of volumes' }).exactOptional(),
            chapters_read: z.int().meta({ description: 'Number of chapters read' }).exactOptional(),
            chapters_total: z
              .int()
              .meta({ description: 'Total number of chapters' })
              .exactOptional(),
            date: z.string().meta({ description: 'Last updated date ISO8601' }).exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    PaginationSchema,
  )
  .meta({ description: 'Manga User Updates Resource' })
  .meta({ ref: 'manga_userupdates' })

export type MangaUserupdates = z.infer<typeof MangaUserupdatesSchema>

export const ContinuingParamsSchema = resolver(z.stringbool())
export const KidsParamsSchema = resolver(z.stringbool())
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const PageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const PreliminaryParamsSchema = resolver(z.stringbool())
export const SfwParamsSchema = resolver(z.stringbool())
export const SpoilersParamsSchema = resolver(z.stringbool())
export const UnapprovedParamsSchema = resolver(z.stringbool())

export const _400Response = {
  description: 'Error: Bad request. When required parameters were not supplied.',
}
