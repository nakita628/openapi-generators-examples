import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UserAnimeListStatusFilterSchema = v.pipe(
  v.pipe(
    v.picklist(['all', 'watching', 'completed', 'onhold', 'dropped', 'plantowatch']),
    v.description("User's anime list status filter options"),
  ),
  v.metadata({ ref: 'user_anime_list_status_filter' }),
)

export type UserAnimeListStatusFilter = v.InferOutput<typeof UserAnimeListStatusFilterSchema>

export const AnimeSearchQueryOrderbySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Available Anime order_by properties'),
  ),
  v.metadata({ ref: 'anime_search_query_orderby' }),
)

export type AnimeSearchQueryOrderby = v.InferOutput<typeof AnimeSearchQueryOrderbySchema>

export const AnimeSearchQueryRatingSchema = v.pipe(
  v.pipe(
    v.picklist(['g', 'pg', 'pg13', 'r17', 'r', 'rx']),
    v.description(
      'Available Anime audience ratings<br><br><b>Ratings</b><br><ul><li>G - All Ages</li><li>PG - Children</li><li>PG-13 - Teens 13 or older</li><li>R - 17+ (violence & profanity)</li><li>R+ - Mild Nudity</li><li>Rx - Hentai</li></ul>',
    ),
  ),
  v.metadata({ ref: 'anime_search_query_rating' }),
)

export type AnimeSearchQueryRating = v.InferOutput<typeof AnimeSearchQueryRatingSchema>

export const AnimeSearchQueryStatusSchema = v.pipe(
  v.pipe(v.picklist(['airing', 'complete', 'upcoming']), v.description('Available Anime statuses')),
  v.metadata({ ref: 'anime_search_query_status' }),
)

export type AnimeSearchQueryStatus = v.InferOutput<typeof AnimeSearchQueryStatusSchema>

export const AnimeTypesSchema = v.pipe(
  v.pipe(
    v.picklist(['TV', 'OVA', 'Movie', 'Special', 'ONA', 'Music', 'CM', 'PV', 'TV Special']),
    v.description('Anime Type'),
  ),
  v.metadata({ ref: 'anime_types' }),
)

export type AnimeTypes = v.InferOutput<typeof AnimeTypesSchema>

export const AnimeSearchQueryTypeSchema = v.pipe(
  v.pipe(AnimeTypesSchema, v.description('Available Anime types')),
  v.metadata({ ref: 'anime_search_query_type' }),
)

export type AnimeSearchQueryType = v.InferOutput<typeof AnimeSearchQueryTypeSchema>

export const CharactersSearchQueryOrderbySchema = v.pipe(
  v.pipe(
    v.picklist(['mal_id', 'name', 'favorites']),
    v.description('Available Character order_by properties'),
  ),
  v.metadata({ ref: 'characters_search_query_orderby' }),
)

export type CharactersSearchQueryOrderby = v.InferOutput<typeof CharactersSearchQueryOrderbySchema>

export const ClubSearchQueryCategorySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Club Search Query Category'),
  ),
  v.metadata({ ref: 'club_search_query_category' }),
)

export type ClubSearchQueryCategory = v.InferOutput<typeof ClubSearchQueryCategorySchema>

export const ClubSearchQueryOrderbySchema = v.pipe(
  v.pipe(
    v.picklist(['mal_id', 'name', 'members_count', 'created']),
    v.description('Club Search Query OrderBy'),
  ),
  v.metadata({ ref: 'club_search_query_orderby' }),
)

export type ClubSearchQueryOrderby = v.InferOutput<typeof ClubSearchQueryOrderbySchema>

export const ClubSearchQueryTypeSchema = v.pipe(
  v.pipe(v.picklist(['public', 'private', 'secret']), v.description('Club Search Query Type')),
  v.metadata({ ref: 'club_search_query_type' }),
)

export type ClubSearchQueryType = v.InferOutput<typeof ClubSearchQueryTypeSchema>

export const UsersSearchQueryGenderSchema = v.pipe(
  v.pipe(
    v.picklist(['any', 'male', 'female', 'nonbinary']),
    v.description('Users Search Query Gender.'),
  ),
  v.metadata({ ref: 'users_search_query_gender' }),
)

export type UsersSearchQueryGender = v.InferOutput<typeof UsersSearchQueryGenderSchema>

export const GenreQueryFilterSchema = v.pipe(
  v.pipe(
    v.picklist(['genres', 'explicit_genres', 'themes', 'demographics']),
    v.description('Filter genres by type'),
  ),
  v.metadata({ ref: 'genre_query_filter' }),
)

export type GenreQueryFilter = v.InferOutput<typeof GenreQueryFilterSchema>

export const MagazinesQueryOrderbySchema = v.pipe(
  v.pipe(v.picklist(['mal_id', 'name', 'count']), v.description('Order by magazine data')),
  v.metadata({ ref: 'magazines_query_orderby' }),
)

export type MagazinesQueryOrderby = v.InferOutput<typeof MagazinesQueryOrderbySchema>

export const UserMangaListStatusFilterSchema = v.pipe(
  v.pipe(
    v.picklist(['all', 'reading', 'completed', 'onhold', 'dropped', 'plantoread']),
    v.description("User's anime list status filter options"),
  ),
  v.metadata({ ref: 'user_manga_list_status_filter' }),
)

export type UserMangaListStatusFilter = v.InferOutput<typeof UserMangaListStatusFilterSchema>

export const MangaSearchQueryOrderbySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Available Manga order_by properties'),
  ),
  v.metadata({ ref: 'manga_search_query_orderby' }),
)

export type MangaSearchQueryOrderby = v.InferOutput<typeof MangaSearchQueryOrderbySchema>

export const MangaSearchQueryStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['publishing', 'complete', 'hiatus', 'discontinued', 'upcoming']),
    v.description('Available Manga statuses'),
  ),
  v.metadata({ ref: 'manga_search_query_status' }),
)

export type MangaSearchQueryStatus = v.InferOutput<typeof MangaSearchQueryStatusSchema>

export const MangaSearchQueryTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['manga', 'novel', 'lightnovel', 'oneshot', 'doujin', 'manhwa', 'manhua']),
    v.description('Available Manga types'),
  ),
  v.metadata({ ref: 'manga_search_query_type' }),
)

export type MangaSearchQueryType = v.InferOutput<typeof MangaSearchQueryTypeSchema>

export const PeopleSearchQueryOrderbySchema = v.pipe(
  v.pipe(
    v.picklist(['mal_id', 'name', 'birthday', 'favorites']),
    v.description('Available People order_by properties'),
  ),
  v.metadata({ ref: 'people_search_query_orderby' }),
)

export type PeopleSearchQueryOrderby = v.InferOutput<typeof PeopleSearchQueryOrderbySchema>

export const ProducersQueryOrderbySchema = v.pipe(
  v.pipe(
    v.picklist(['mal_id', 'count', 'favorites', 'established']),
    v.description('Producers Search Query Order By'),
  ),
  v.metadata({ ref: 'producers_query_orderby' }),
)

export type ProducersQueryOrderby = v.InferOutput<typeof ProducersQueryOrderbySchema>

export const SearchQuerySortSchema = v.pipe(
  v.pipe(v.picklist(['desc', 'asc']), v.description('Search query sort direction')),
  v.metadata({ ref: 'search_query_sort' }),
)

export type SearchQuerySort = v.InferOutput<typeof SearchQuerySortSchema>

export const TopAnimeFilterSchema = v.pipe(
  v.pipe(
    v.picklist(['airing', 'upcoming', 'bypopularity', 'favorite']),
    v.description('Top items filter types'),
  ),
  v.metadata({ ref: 'top_anime_filter' }),
)

export type TopAnimeFilter = v.InferOutput<typeof TopAnimeFilterSchema>

export const TopMangaFilterSchema = v.pipe(
  v.pipe(
    v.picklist(['publishing', 'upcoming', 'bypopularity', 'favorite']),
    v.description('Top items filter types'),
  ),
  v.metadata({ ref: 'top_manga_filter' }),
)

export type TopMangaFilter = v.InferOutput<typeof TopMangaFilterSchema>

export const TopReviewsTypeEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['anime', 'manga']),
    v.description('The type of reviews to filter by. Defaults to anime.'),
  ),
  v.metadata({ ref: 'top_reviews_type_enum' }),
)

export type TopReviewsTypeEnum = v.InferOutput<typeof TopReviewsTypeEnumSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      pagination: v.partial(
        v.object({
          last_visible_page: v.pipe(v.number(), v.integer()),
          has_next_page: v.boolean(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const AnimeEpisodesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
                url: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "MyAnimeList URL. This is the URL of the episode's video. If there is no video url, this will be null.",
                  ),
                ),
                title: v.pipe(v.string(), v.description('Title')),
                title_japanese: v.pipe(v.nullable(v.string()), v.description('Title Japanese')),
                title_romanji: v.pipe(v.nullable(v.string()), v.description('title_romanji')),
                aired: v.pipe(v.nullable(v.string()), v.description('Aired Date ISO8601')),
                score: v.pipe(
                  v.nullable(v.any()),
                  v.description(
                    'Aggregated episode score (1.00 - 5.00) based on MyAnimeList user voting',
                  ),
                ),
                filler: v.pipe(v.boolean(), v.description('Filler episode')),
                recap: v.pipe(v.boolean(), v.description('Recap episode')),
                forum_url: v.pipe(
                  v.nullable(v.string()),
                  v.description('Episode discussion forum URL'),
                ),
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Anime Episodes Resource'),
  ),
  v.metadata({ ref: 'anime_episodes' }),
)

export type AnimeEpisodes = v.InferOutput<typeof AnimeEpisodesSchema>

export const CommonImagesSchema = v.pipe(
  v.partial(
    v.object({
      jpg: v.pipe(
        v.partial(
          v.object({ image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')) }),
        ),
        v.description('Available images in JPG'),
      ),
    }),
  ),
  v.metadata({ ref: 'common_images' }),
)

export type CommonImages = v.InferOutput<typeof CommonImagesSchema>

export const NewsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
            url: v.pipe(v.string(), v.description('MyAnimeList URL')),
            title: v.pipe(v.string(), v.description('Title')),
            date: v.pipe(v.string(), v.description('Post Date ISO8601')),
            author_username: v.pipe(v.string(), v.description('Author MyAnimeList Username')),
            author_url: v.pipe(v.string(), v.description('Author Profile URL')),
            forum_url: v.pipe(v.string(), v.description('Forum topic URL')),
            images: CommonImagesSchema,
            comments: v.pipe(v.pipe(v.number(), v.integer()), v.description('Comment count')),
            excerpt: v.pipe(v.string(), v.description('Excerpt')),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'news' }),
)

export type News = v.InferOutput<typeof NewsSchema>

export const AnimeNewsSchema = v.pipe(
  v.pipe(v.intersect([PaginationSchema, NewsSchema]), v.description('Anime News Resource')),
  v.metadata({ ref: 'anime_news' }),
)

export type AnimeNews = v.InferOutput<typeof AnimeNewsSchema>

export const AnimeVideosEpisodesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                mal_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('MyAnimeList ID or Episode Number'),
                ),
                title: v.pipe(v.string(), v.description('Episode Title')),
                episode: v.pipe(v.string(), v.description('Episode Subtitle')),
                url: v.pipe(v.string(), v.description('Episode Page URL')),
                images: CommonImagesSchema,
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Anime Videos Episodes Resource'),
  ),
  v.metadata({ ref: 'anime_videos_episodes' }),
)

export type AnimeVideosEpisodes = v.InferOutput<typeof AnimeVideosEpisodesSchema>

export const CharacterPicturesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              image_url: v.pipe(
                v.nullable(v.string()),
                v.description('Default JPG Image Size URL'),
              ),
              large_image_url: v.pipe(
                v.nullable(v.string()),
                v.description('Large JPG Image Size URL'),
              ),
            }),
          ),
        ),
      }),
    ),
    v.description('Character Pictures'),
  ),
  v.metadata({ ref: 'character_pictures' }),
)

export type CharacterPictures = v.InferOutput<typeof CharacterPicturesSchema>

export const UserImagesSchema = v.pipe(
  v.partial(
    v.object({
      jpg: v.pipe(
        v.partial(
          v.object({ image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')) }),
        ),
        v.description('Available images in JPG'),
      ),
      webp: v.pipe(
        v.partial(
          v.object({ image_url: v.pipe(v.nullable(v.string()), v.description('Image URL WEBP')) }),
        ),
        v.description('Available images in WEBP'),
      ),
    }),
  ),
  v.metadata({ ref: 'user_images' }),
)

export type UserImages = v.InferOutput<typeof UserImagesSchema>

export const ClubMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              username: v.pipe(v.string(), v.description("User's username")),
              url: v.pipe(v.string(), v.description('User URL')),
              images: UserImagesSchema,
            }),
          ),
        ),
      }),
    ),
    v.description('Club Member'),
  ),
  v.metadata({ ref: 'club_member' }),
)

export type ClubMember = v.InferOutput<typeof ClubMemberSchema>

export const MangaNewsSchema = v.pipe(
  v.pipe(v.intersect([PaginationSchema, NewsSchema]), v.description('Manga News Resource')),
  v.metadata({ ref: 'manga_news' }),
)

export type MangaNews = v.InferOutput<typeof MangaNewsSchema>

export const MangaImagesSchema = v.pipe(
  v.partial(
    v.object({
      jpg: v.pipe(
        v.partial(
          v.object({
            image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')),
            small_image_url: v.pipe(v.nullable(v.string()), v.description('Small Image URL JPG')),
            large_image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')),
          }),
        ),
        v.description('Available images in JPG'),
      ),
      webp: v.pipe(
        v.partial(
          v.object({
            image_url: v.pipe(v.nullable(v.string()), v.description('Image URL WEBP')),
            small_image_url: v.pipe(v.nullable(v.string()), v.description('Small Image URL WEBP')),
            large_image_url: v.pipe(v.nullable(v.string()), v.description('Image URL WEBP')),
          }),
        ),
        v.description('Available images in WEBP'),
      ),
    }),
  ),
  v.metadata({ ref: 'manga_images' }),
)

export type MangaImages = v.InferOutput<typeof MangaImagesSchema>

export const MangaPicturesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ data: v.array(MangaImagesSchema) })),
    v.description('Manga Pictures'),
  ),
  v.metadata({ ref: 'manga_pictures' }),
)

export type MangaPictures = v.InferOutput<typeof MangaPicturesSchema>

export const PeopleImagesSchema = v.pipe(
  v.partial(
    v.object({
      jpg: v.pipe(
        v.partial(
          v.object({ image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')) }),
        ),
        v.description('Available images in JPG'),
      ),
    }),
  ),
  v.metadata({ ref: 'people_images' }),
)

export type PeopleImages = v.InferOutput<typeof PeopleImagesSchema>

export const PersonPicturesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ data: v.array(PeopleImagesSchema) })),
    v.description('Character Pictures'),
  ),
  v.metadata({ ref: 'person_pictures' }),
)

export type PersonPictures = v.InferOutput<typeof PersonPicturesSchema>

export const AnimeImagesSchema = v.pipe(
  v.partial(
    v.object({
      jpg: v.pipe(
        v.partial(
          v.object({
            image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')),
            small_image_url: v.pipe(v.nullable(v.string()), v.description('Small Image URL JPG')),
            large_image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')),
          }),
        ),
        v.description('Available images in JPG'),
      ),
      webp: v.pipe(
        v.partial(
          v.object({
            image_url: v.pipe(v.nullable(v.string()), v.description('Image URL WEBP')),
            small_image_url: v.pipe(v.nullable(v.string()), v.description('Small Image URL WEBP')),
            large_image_url: v.pipe(v.nullable(v.string()), v.description('Image URL WEBP')),
          }),
        ),
        v.description('Available images in WEBP'),
      ),
    }),
  ),
  v.metadata({ ref: 'anime_images' }),
)

export type AnimeImages = v.InferOutput<typeof AnimeImagesSchema>

export const TrailerBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        youtube_id: v.pipe(v.nullable(v.string()), v.description('YouTube ID')),
        url: v.pipe(v.nullable(v.string()), v.description('YouTube URL')),
        embed_url: v.pipe(v.nullable(v.string()), v.description('Parsed Embed URL')),
      }),
    ),
    v.description('Youtube Details'),
  ),
  v.metadata({ ref: 'trailer_base' }),
)

export type TrailerBase = v.InferOutput<typeof TrailerBaseSchema>

export const TitleSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description('Title type')),
      title: v.pipe(v.string(), v.description('Title value')),
    }),
  ),
  v.metadata({ ref: 'title' }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const DaterangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        from: v.pipe(v.nullable(v.string()), v.description('Date ISO8601')),
        to: v.pipe(v.nullable(v.string()), v.description('Date ISO8601')),
        prop: v.pipe(
          v.partial(
            v.object({
              from: v.pipe(
                v.partial(
                  v.object({
                    day: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Day')),
                    month: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Month'),
                    ),
                    year: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Year'),
                    ),
                  }),
                ),
                v.description('Date Prop From'),
              ),
              to: v.pipe(
                v.partial(
                  v.object({
                    day: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Day')),
                    month: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Month'),
                    ),
                    year: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Year'),
                    ),
                  }),
                ),
                v.description('Date Prop To'),
              ),
              string: v.pipe(v.nullable(v.string()), v.description('Raw parsed string')),
            }),
          ),
          v.description('Date Prop'),
        ),
      }),
    ),
    v.description('Date range'),
  ),
  v.metadata({ ref: 'daterange' }),
)

export type Daterange = v.InferOutput<typeof DaterangeSchema>

export const BroadcastSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(v.nullable(v.string()), v.description('Day of the week')),
        time: v.pipe(v.nullable(v.string()), v.description('Time in 24 hour format')),
        timezone: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Timezone (Tz Database format https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)',
          ),
        ),
        string: v.pipe(v.nullable(v.string()), v.description('Raw parsed broadcast string')),
      }),
    ),
    v.description('Broadcast Details'),
  ),
  v.metadata({ ref: 'broadcast' }),
)

export type Broadcast = v.InferOutput<typeof BroadcastSchema>

export const MalUrlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        type: v.pipe(v.string(), v.description('Type of resource')),
        name: v.pipe(v.string(), v.description('Resource Name/Title')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
      }),
    ),
    v.description('Parsed URL Data'),
  ),
  v.metadata({ ref: 'mal_url' }),
)

export type MalUrl = v.InferOutput<typeof MalUrlSchema>

export const AnimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        images: AnimeImagesSchema,
        trailer: TrailerBaseSchema,
        approved: v.pipe(
          v.boolean(),
          v.description('Whether the entry is pending approval on MAL or not'),
        ),
        titles: v.pipe(v.array(TitleSchema), v.description('All titles')),
        title: v.pipe(v.string(), v.description('Title'), v.metadata({ deprecated: true })),
        title_english: v.pipe(
          v.nullable(v.string()),
          v.description('English Title'),
          v.metadata({ deprecated: true }),
        ),
        title_japanese: v.pipe(
          v.nullable(v.string()),
          v.description('Japanese Title'),
          v.metadata({ deprecated: true }),
        ),
        title_synonyms: v.pipe(
          v.array(v.string()),
          v.description('Other Titles'),
          v.metadata({ deprecated: true }),
        ),
        type: v.nullable(AnimeTypesSchema),
        source: v.pipe(
          v.nullable(v.string()),
          v.description('Original Material/Source adapted from'),
        ),
        episodes: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Episode count'),
        ),
        status: v.pipe(
          v.nullable(v.picklist(['Finished Airing', 'Currently Airing', 'Not yet aired'])),
          v.description('Airing status'),
        ),
        airing: v.pipe(v.boolean(), v.description('Airing boolean')),
        aired: DaterangeSchema,
        duration: v.pipe(v.nullable(v.string()), v.description('Parsed raw duration')),
        rating: v.pipe(
          v.nullable(
            v.picklist([
              'G - All Ages',
              'PG - Children',
              'PG-13 - Teens 13 or older',
              'R - 17+ (violence & profanity)',
              'R+ - Mild Nudity',
              'Rx - Hentai',
            ]),
          ),
          v.description('Anime audience rating'),
        ),
        score: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Score'),
        ),
        scored_by: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users'),
        ),
        rank: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Ranking')),
        popularity: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Popularity'),
        ),
        members: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have added this entry to their list'),
        ),
        favorites: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have favorited this entry'),
        ),
        synopsis: v.pipe(v.nullable(v.string()), v.description('Synopsis')),
        background: v.pipe(v.nullable(v.string()), v.description('Background')),
        season: v.pipe(
          v.nullable(v.picklist(['summer', 'winter', 'spring', 'fall'])),
          v.description('Season'),
        ),
        year: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Year')),
        broadcast: BroadcastSchema,
        producers: v.array(MalUrlSchema),
        licensors: v.array(MalUrlSchema),
        studios: v.array(MalUrlSchema),
        genres: v.array(MalUrlSchema),
        explicit_genres: v.array(MalUrlSchema),
        themes: v.array(MalUrlSchema),
        demographics: v.array(MalUrlSchema),
      }),
    ),
    v.description('Anime Resource'),
  ),
  v.metadata({ ref: 'anime' }),
)

export type Anime = v.InferOutput<typeof AnimeSchema>

export const MangaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        images: MangaImagesSchema,
        approved: v.pipe(
          v.boolean(),
          v.description('Whether the entry is pending approval on MAL or not'),
        ),
        titles: v.pipe(v.array(TitleSchema), v.description('All Titles')),
        title: v.pipe(v.string(), v.description('Title'), v.metadata({ deprecated: true })),
        title_english: v.pipe(
          v.nullable(v.string()),
          v.description('English Title'),
          v.metadata({ deprecated: true }),
        ),
        title_japanese: v.pipe(
          v.nullable(v.string()),
          v.description('Japanese Title'),
          v.metadata({ deprecated: true }),
        ),
        type: v.pipe(
          v.nullable(
            v.picklist([
              'Manga',
              'Novel',
              'Light Novel',
              'One-shot',
              'Doujinshi',
              'Manhua',
              'Manhwa',
              'OEL',
            ]),
          ),
          v.description('Manga Type'),
        ),
        chapters: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Chapter count'),
        ),
        volumes: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Volume count')),
        status: v.pipe(
          v.picklist(['Finished', 'Publishing', 'On Hiatus', 'Discontinued', 'Not yet published']),
          v.description('Publishing status'),
        ),
        publishing: v.pipe(v.boolean(), v.description('Publishing boolean')),
        published: DaterangeSchema,
        score: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Score'),
        ),
        scored_by: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users'),
        ),
        rank: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Ranking')),
        popularity: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Popularity'),
        ),
        members: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have added this entry to their list'),
        ),
        favorites: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have favorited this entry'),
        ),
        synopsis: v.pipe(v.nullable(v.string()), v.description('Synopsis')),
        background: v.pipe(v.nullable(v.string()), v.description('Background')),
        authors: v.array(MalUrlSchema),
        serializations: v.array(MalUrlSchema),
        genres: v.array(MalUrlSchema),
        explicit_genres: v.array(MalUrlSchema),
        themes: v.array(MalUrlSchema),
        demographics: v.array(MalUrlSchema),
      }),
    ),
    v.description('Manga Resource'),
  ),
  v.metadata({ ref: 'manga' }),
)

export type Manga = v.InferOutput<typeof MangaSchema>

export const CharacterImagesSchema = v.pipe(
  v.partial(
    v.object({
      jpg: v.pipe(
        v.partial(
          v.object({
            image_url: v.pipe(v.nullable(v.string()), v.description('Image URL JPG')),
            small_image_url: v.pipe(v.nullable(v.string()), v.description('Small Image URL JPG')),
          }),
        ),
        v.description('Available images in JPG'),
      ),
      webp: v.pipe(
        v.partial(
          v.object({
            image_url: v.pipe(v.nullable(v.string()), v.description('Image URL WEBP')),
            small_image_url: v.pipe(v.nullable(v.string()), v.description('Small Image URL WEBP')),
          }),
        ),
        v.description('Available images in WEBP'),
      ),
    }),
  ),
  v.metadata({ ref: 'character_images' }),
)

export type CharacterImages = v.InferOutput<typeof CharacterImagesSchema>

export const CharacterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        images: CharacterImagesSchema,
        name: v.pipe(v.string(), v.description('Name')),
        name_kanji: v.pipe(v.nullable(v.string()), v.description('Name')),
        nicknames: v.pipe(v.array(v.string()), v.description('Other Names')),
        favorites: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of users who have favorited this entry'),
        ),
        about: v.pipe(v.nullable(v.string()), v.description('Biography')),
      }),
    ),
    v.description('Character Resource'),
  ),
  v.metadata({ ref: 'character' }),
)

export type Character = v.InferOutput<typeof CharacterSchema>

export const PersonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        website_url: v.pipe(v.nullable(v.string()), v.description("Person's website URL")),
        images: PeopleImagesSchema,
        name: v.pipe(v.string(), v.description('Name')),
        given_name: v.pipe(v.nullable(v.string()), v.description('Given Name')),
        family_name: v.pipe(v.nullable(v.string()), v.description('Family Name')),
        alternate_names: v.pipe(v.array(v.string()), v.description('Other Names')),
        birthday: v.pipe(v.nullable(v.string()), v.description('Birthday Date ISO8601')),
        favorites: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of users who have favorited this entry'),
        ),
        about: v.pipe(v.nullable(v.string()), v.description('Biography')),
      }),
    ),
    v.description('Person Resource'),
  ),
  v.metadata({ ref: 'person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const RandomSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(v.union([AnimeSchema, MangaSchema, CharacterSchema, PersonSchema])),
      }),
    ),
    v.description('Random Resources'),
  ),
  v.metadata({ ref: 'random' }),
)

export type Random = v.InferOutput<typeof RandomSchema>

export const PaginationPlusSchema = v.pipe(
  v.partial(
    v.object({
      pagination: v.partial(
        v.object({
          last_visible_page: v.pipe(v.number(), v.integer()),
          has_next_page: v.boolean(),
          current_page: v.pipe(v.number(), v.integer()),
          items: v.partial(
            v.object({
              count: v.pipe(v.number(), v.integer()),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'pagination_plus' }),
)

export type PaginationPlus = v.InferOutput<typeof PaginationPlusSchema>

export const SchedulesSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(AnimeSchema) })), PaginationPlusSchema]),
    v.description('Anime resources currently airing'),
  ),
  v.metadata({ ref: 'schedules' }),
)

export type Schedules = v.InferOutput<typeof SchedulesSchema>

export const UsersSearchSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                url: v.pipe(v.string(), v.description('MyAnimeList URL')),
                username: v.pipe(v.string(), v.description('MyAnimeList Username')),
                images: UserImagesSchema,
                last_online: v.pipe(v.string(), v.description('Last Online Date ISO8601')),
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('User Results'),
  ),
  v.metadata({ ref: 'users_search' }),
)

export type UsersSearch = v.InferOutput<typeof UsersSearchSchema>

export const SeasonsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year')),
              seasons: v.pipe(v.array(v.string()), v.description('List of available seasons')),
            }),
          ),
        ),
      }),
    ),
    v.description('List of available seasons'),
  ),
  v.metadata({ ref: 'seasons' }),
)

export type Seasons = v.InferOutput<typeof SeasonsSchema>

export const AnimeReviewSchema = v.pipe(
  v.partial(
    v.object({
      mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
      url: v.pipe(v.string(), v.description('MyAnimeList review URL')),
      type: v.pipe(v.string(), v.description('Entry type')),
      reactions: v.pipe(
        v.partial(
          v.object({
            overall: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Overall reaction count'),
            ),
            nice: v.pipe(v.pipe(v.number(), v.integer()), v.description('Nice reaction count')),
            love_it: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Love it reaction count'),
            ),
            funny: v.pipe(v.pipe(v.number(), v.integer()), v.description('Funny reaction count')),
            confusing: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Confusing reaction count'),
            ),
            informative: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Informative reaction count'),
            ),
            well_written: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Well written reaction count'),
            ),
            creative: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Creative reaction count'),
            ),
          }),
        ),
        v.description('User reaction count on the review'),
      ),
      date: v.pipe(v.string(), v.description('Review created date ISO8601')),
      review: v.pipe(v.string(), v.description('Review content')),
      score: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of user votes on the Review'),
      ),
      tags: v.pipe(v.array(v.string()), v.description('Review tags')),
      is_spoiler: v.pipe(v.boolean(), v.description('The review contains spoiler')),
      is_preliminary: v.pipe(
        v.boolean(),
        v.description('The review was made before the entry was completed'),
      ),
      episodes_watched: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of episodes watched'),
      ),
    }),
  ),
  v.metadata({ ref: 'anime_review' }),
)

export type AnimeReview = v.InferOutput<typeof AnimeReviewSchema>

export const MangaReviewSchema = v.pipe(
  v.partial(
    v.object({
      mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
      url: v.pipe(v.string(), v.description('MyAnimeList review URL')),
      type: v.pipe(v.string(), v.description('Entry type')),
      reactions: v.pipe(
        v.partial(
          v.object({
            overall: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Overall reaction count'),
            ),
            nice: v.pipe(v.pipe(v.number(), v.integer()), v.description('Nice reaction count')),
            love_it: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Love it reaction count'),
            ),
            funny: v.pipe(v.pipe(v.number(), v.integer()), v.description('Funny reaction count')),
            confusing: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Confusing reaction count'),
            ),
            informative: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Informative reaction count'),
            ),
            well_written: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Well written reaction count'),
            ),
            creative: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Creative reaction count'),
            ),
          }),
        ),
        v.description('User reaction count on the review'),
      ),
      date: v.pipe(v.string(), v.description('Review created date ISO8601')),
      review: v.pipe(v.string(), v.description('Review content')),
      score: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of user votes on the Review'),
      ),
      tags: v.pipe(v.array(v.string()), v.description('Review tags')),
      is_spoiler: v.pipe(v.boolean(), v.description('The review contains spoiler')),
      is_preliminary: v.pipe(
        v.boolean(),
        v.description('The review was made before the entry was completed'),
      ),
    }),
  ),
  v.metadata({ ref: 'manga_review' }),
)

export type MangaReview = v.InferOutput<typeof MangaReviewSchema>

export const ReviewsCollectionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ data: v.array(v.union([AnimeReviewSchema, MangaReviewSchema])) })),
    v.description('Anime & Manga Reviews Resource'),
  ),
  v.metadata({ ref: 'reviews_collection' }),
)

export type ReviewsCollection = v.InferOutput<typeof ReviewsCollectionSchema>

export const UserMetaSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('MyAnimeList Username')),
      url: v.pipe(v.string(), v.description('MyAnimeList Profile URL')),
      images: UserImagesSchema,
    }),
  ),
  v.metadata({ ref: 'user_meta' }),
)

export type UserMeta = v.InferOutput<typeof UserMetaSchema>

export const UserFriendsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.intersect([
              v.partial(v.object({ user: UserMetaSchema })),
              v.partial(
                v.object({
                  last_online: v.pipe(v.string(), v.description('Last Online Date ISO8601 format')),
                  friends_since: v.pipe(
                    v.string(),
                    v.description('Friends Since Date ISO8601 format'),
                  ),
                }),
              ),
            ]),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('User Friends'),
  ),
  v.metadata({ ref: 'user_friends' }),
)

export type UserFriends = v.InferOutput<typeof UserFriendsSchema>

export const UserClubsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
                name: v.pipe(v.string(), v.description('Club Name')),
                url: v.pipe(v.string(), v.description('Club URL')),
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('User Clubs'),
  ),
  v.metadata({ ref: 'user_clubs' }),
)

export type UserClubs = v.InferOutput<typeof UserClubsSchema>

export const AnimeMetaSchema = v.pipe(
  v.partial(
    v.object({
      mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
      url: v.pipe(v.string(), v.description('MyAnimeList URL')),
      images: AnimeImagesSchema,
      title: v.pipe(v.string(), v.description('Entry title')),
    }),
  ),
  v.metadata({ ref: 'anime_meta' }),
)

export type AnimeMeta = v.InferOutput<typeof AnimeMetaSchema>

export const WatchEpisodesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                entry: AnimeMetaSchema,
                episodes: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        mal_id: v.pipe(v.string(), v.description('MyAnimeList ID')),
                        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
                        title: v.pipe(v.string(), v.description('Episode Title')),
                        premium: v.pipe(
                          v.boolean(),
                          v.description('For MyAnimeList Premium Users'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Recent Episodes (max 2 listed)'),
                ),
                region_locked: v.pipe(v.boolean(), v.description('Region Locked Episode')),
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Watch Episodes'),
  ),
  v.metadata({ ref: 'watch_episodes' }),
)

export type WatchEpisodes = v.InferOutput<typeof WatchEpisodesSchema>

export const TrailerImagesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        images: v.partial(
          v.object({
            image_url: v.pipe(
              v.nullable(v.string()),
              v.description('Default Image Size URL (120x90)'),
            ),
            small_image_url: v.pipe(
              v.nullable(v.string()),
              v.description('Small Image Size URL (640x480)'),
            ),
            medium_image_url: v.pipe(
              v.nullable(v.string()),
              v.description('Medium Image Size URL (320x180)'),
            ),
            large_image_url: v.pipe(
              v.nullable(v.string()),
              v.description('Large Image Size URL (480x360)'),
            ),
            maximum_image_url: v.pipe(
              v.nullable(v.string()),
              v.description('Maximum Image Size URL (1280x720)'),
            ),
          }),
        ),
      }),
    ),
    v.description('Youtube Images'),
  ),
  v.metadata({ ref: 'trailer_images' }),
)

export type TrailerImages = v.InferOutput<typeof TrailerImagesSchema>

export const TrailerSchema = v.pipe(
  v.pipe(v.intersect([TrailerBaseSchema, TrailerImagesSchema]), v.description('Youtube Details')),
  v.metadata({ ref: 'trailer' }),
)

export type Trailer = v.InferOutput<typeof TrailerSchema>

export const WatchPromosSchema = v.pipe(
  v.pipe(
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                title: v.pipe(v.string(), v.description('Promo Title')),
                entry: AnimeMetaSchema,
                trailer: TrailerSchema,
              }),
            ),
          ),
        }),
      ),
    ]),
    v.description('Watch Promos'),
  ),
  v.metadata({ ref: 'watch_promos' }),
)

export type WatchPromos = v.InferOutput<typeof WatchPromosSchema>

export const AnimeCharactersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              character: v.pipe(
                v.partial(
                  v.object({
                    mal_id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('MyAnimeList ID'),
                    ),
                    url: v.pipe(v.string(), v.description('MyAnimeList URL')),
                    images: CharacterImagesSchema,
                    name: v.pipe(v.string(), v.description('Character Name')),
                  }),
                ),
                v.description('Character details'),
              ),
              role: v.pipe(v.string(), v.description("Character's Role")),
              voice_actors: v.array(
                v.partial(
                  v.object({
                    person: v.partial(
                      v.object({
                        mal_id: v.pipe(v.number(), v.integer()),
                        url: v.string(),
                        images: PeopleImagesSchema,
                        name: v.string(),
                      }),
                    ),
                    language: v.string(),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    v.description('Anime Characters Resource'),
  ),
  v.metadata({ ref: 'anime_characters' }),
)

export type AnimeCharacters = v.InferOutput<typeof AnimeCharactersSchema>

export const AnimeSearchSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(AnimeSchema) })), PaginationPlusSchema]),
    v.description('Anime Collection Resource'),
  ),
  v.metadata({ ref: 'anime_search' }),
)

export type AnimeSearch = v.InferOutput<typeof AnimeSearchSchema>

export const AnimeEpisodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        title: v.pipe(v.string(), v.description('Title')),
        title_japanese: v.pipe(v.nullable(v.string()), v.description('Title Japanese')),
        title_romanji: v.pipe(v.nullable(v.string()), v.description('title_romanji')),
        duration: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Episode duration in seconds'),
        ),
        aired: v.pipe(v.nullable(v.string()), v.description('Aired Date ISO8601')),
        filler: v.pipe(v.boolean(), v.description('Filler episode')),
        recap: v.pipe(v.boolean(), v.description('Recap episode')),
        synopsis: v.pipe(v.nullable(v.string()), v.description('Episode Synopsis')),
      }),
    ),
    v.description('Anime Episode Resource'),
  ),
  v.metadata({ ref: 'anime_episode' }),
)

export type AnimeEpisode = v.InferOutput<typeof AnimeEpisodeSchema>

export const AnimeFullSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        images: AnimeImagesSchema,
        trailer: TrailerBaseSchema,
        approved: v.pipe(
          v.boolean(),
          v.description('Whether the entry is pending approval on MAL or not'),
        ),
        titles: v.pipe(v.array(TitleSchema), v.description('All titles')),
        title: v.pipe(v.string(), v.description('Title'), v.metadata({ deprecated: true })),
        title_english: v.pipe(
          v.nullable(v.string()),
          v.description('English Title'),
          v.metadata({ deprecated: true }),
        ),
        title_japanese: v.pipe(
          v.nullable(v.string()),
          v.description('Japanese Title'),
          v.metadata({ deprecated: true }),
        ),
        title_synonyms: v.pipe(
          v.array(v.string()),
          v.description('Other Titles'),
          v.metadata({ deprecated: true }),
        ),
        type: v.nullable(AnimeTypesSchema),
        source: v.pipe(
          v.nullable(v.string()),
          v.description('Original Material/Source adapted from'),
        ),
        episodes: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Episode count'),
        ),
        status: v.pipe(
          v.nullable(v.picklist(['Finished Airing', 'Currently Airing', 'Not yet aired'])),
          v.description('Airing status'),
        ),
        airing: v.pipe(v.boolean(), v.description('Airing boolean')),
        aired: DaterangeSchema,
        duration: v.pipe(v.nullable(v.string()), v.description('Parsed raw duration')),
        rating: v.pipe(
          v.nullable(
            v.picklist([
              'G - All Ages',
              'PG - Children',
              'PG-13 - Teens 13 or older',
              'R - 17+ (violence & profanity)',
              'R+ - Mild Nudity',
              'Rx - Hentai',
            ]),
          ),
          v.description('Anime audience rating'),
        ),
        score: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Score'),
        ),
        scored_by: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users'),
        ),
        rank: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Ranking')),
        popularity: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Popularity'),
        ),
        members: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have added this entry to their list'),
        ),
        favorites: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have favorited this entry'),
        ),
        synopsis: v.pipe(v.nullable(v.string()), v.description('Synopsis')),
        background: v.pipe(v.nullable(v.string()), v.description('Background')),
        season: v.pipe(
          v.nullable(v.picklist(['summer', 'winter', 'spring', 'fall'])),
          v.description('Season'),
        ),
        year: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Year')),
        broadcast: BroadcastSchema,
        producers: v.array(MalUrlSchema),
        licensors: v.array(MalUrlSchema),
        studios: v.array(MalUrlSchema),
        genres: v.array(MalUrlSchema),
        explicit_genres: v.array(MalUrlSchema),
        themes: v.array(MalUrlSchema),
        demographics: v.array(MalUrlSchema),
        relations: v.array(
          v.partial(
            v.object({
              relation: v.pipe(v.string(), v.description('Relation type')),
              entry: v.array(MalUrlSchema),
            }),
          ),
        ),
        theme: v.partial(v.object({ openings: v.array(v.string()), endings: v.array(v.string()) })),
        external: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        streaming: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
      }),
    ),
    v.description('Full anime Resource'),
  ),
  v.metadata({ ref: 'anime_full' }),
)

export type AnimeFull = v.InferOutput<typeof AnimeFullSchema>

export const AnimeRelationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              relation: v.pipe(v.string(), v.description('Relation type')),
              entry: v.array(MalUrlSchema),
            }),
          ),
        ),
      }),
    ),
    v.description('Anime Relations'),
  ),
  v.metadata({ ref: 'anime_relations' }),
)

export type AnimeRelations = v.InferOutput<typeof AnimeRelationsSchema>

export const AnimeStaffSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              person: v.pipe(
                v.partial(
                  v.object({
                    mal_id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('MyAnimeList ID'),
                    ),
                    url: v.pipe(v.string(), v.description('MyAnimeList URL')),
                    images: PeopleImagesSchema,
                    name: v.pipe(v.string(), v.description('Name')),
                  }),
                ),
                v.description('Person details'),
              ),
              positions: v.pipe(v.array(v.string()), v.description('Staff Positions')),
            }),
          ),
        ),
      }),
    ),
    v.description('Anime Staff Resource'),
  ),
  v.metadata({ ref: 'anime_staff' }),
)

export type AnimeStaff = v.InferOutput<typeof AnimeStaffSchema>

export const AnimeStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            watching: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users watching the resource'),
            ),
            completed: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have completed the resource'),
            ),
            on_hold: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have put the resource on hold'),
            ),
            dropped: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have dropped the resource'),
            ),
            plan_to_watch: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have planned to watch the resource'),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of users who have the resource added to their lists'),
            ),
            scores: v.array(
              v.partial(
                v.object({
                  score: v.pipe(v.pipe(v.number(), v.integer()), v.description('Scoring value')),
                  votes: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of votes for this score'),
                  ),
                  percentage: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Percentage of votes for this score'),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    v.description('Anime Statistics Resource'),
  ),
  v.metadata({ ref: 'anime_statistics' }),
)

export type AnimeStatistics = v.InferOutput<typeof AnimeStatisticsSchema>

export const AnimeThemesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(v.object({ openings: v.array(v.string()), endings: v.array(v.string()) })),
      }),
    ),
    v.description('Anime Opening and Ending Themes'),
  ),
  v.metadata({ ref: 'anime_themes' }),
)

export type AnimeThemes = v.InferOutput<typeof AnimeThemesSchema>

export const AnimeVideosSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            promo: v.array(
              v.partial(
                v.object({
                  title: v.pipe(v.string(), v.description('Title')),
                  trailer: TrailerSchema,
                }),
              ),
            ),
            episodes: v.array(
              v.partial(
                v.object({
                  mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
                  url: v.pipe(v.string(), v.description('MyAnimeList URL')),
                  title: v.pipe(v.string(), v.description('Title')),
                  episode: v.pipe(v.string(), v.description('Episode')),
                  images: CommonImagesSchema,
                }),
              ),
            ),
            music_videos: v.array(
              v.partial(
                v.object({
                  title: v.pipe(v.string(), v.description('Title')),
                  video: TrailerSchema,
                  meta: v.partial(
                    v.object({ title: v.nullable(v.string()), author: v.nullable(v.string()) }),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    v.description('Anime Videos Resource'),
  ),
  v.metadata({ ref: 'anime_videos' }),
)

export type AnimeVideos = v.InferOutput<typeof AnimeVideosSchema>

export const CharacterAnimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              role: v.pipe(v.string(), v.description("Character's Role")),
              anime: AnimeMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description('Character casted in anime'),
  ),
  v.metadata({ ref: 'character_anime' }),
)

export type CharacterAnime = v.InferOutput<typeof CharacterAnimeSchema>

export const CharactersSearchSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(CharacterSchema) })), PaginationPlusSchema]),
    v.description('Characters Search Resource'),
  ),
  v.metadata({ ref: 'characters_search' }),
)

export type CharactersSearch = v.InferOutput<typeof CharactersSearchSchema>

export const MangaMetaSchema = v.pipe(
  v.partial(
    v.object({
      mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
      url: v.pipe(v.string(), v.description('MyAnimeList URL')),
      images: MangaImagesSchema,
      title: v.pipe(v.string(), v.description('Entry title')),
    }),
  ),
  v.metadata({ ref: 'manga_meta' }),
)

export type MangaMeta = v.InferOutput<typeof MangaMetaSchema>

export const PersonMetaSchema = v.pipe(
  v.partial(
    v.object({
      mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
      url: v.pipe(v.string(), v.description('MyAnimeList URL')),
      images: PeopleImagesSchema,
      name: v.pipe(v.string(), v.description('Entry name')),
    }),
  ),
  v.metadata({ ref: 'person_meta' }),
)

export type PersonMeta = v.InferOutput<typeof PersonMetaSchema>

export const CharacterFullSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        images: CharacterImagesSchema,
        name: v.pipe(v.string(), v.description('Name')),
        name_kanji: v.pipe(v.nullable(v.string()), v.description('Name')),
        nicknames: v.pipe(v.array(v.string()), v.description('Other Names')),
        favorites: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of users who have favorited this entry'),
        ),
        about: v.pipe(v.nullable(v.string()), v.description('Biography')),
        anime: v.array(
          v.partial(
            v.object({
              role: v.pipe(v.string(), v.description("Character's Role")),
              anime: AnimeMetaSchema,
            }),
          ),
        ),
        manga: v.array(
          v.partial(
            v.object({
              role: v.pipe(v.string(), v.description("Character's Role")),
              manga: MangaMetaSchema,
            }),
          ),
        ),
        voices: v.array(
          v.partial(
            v.object({
              language: v.pipe(v.string(), v.description("Character's Role")),
              person: PersonMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description('Character Resource'),
  ),
  v.metadata({ ref: 'character_full' }),
)

export type CharacterFull = v.InferOutput<typeof CharacterFullSchema>

export const CharacterMangaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              role: v.pipe(v.string(), v.description("Character's Role")),
              manga: MangaMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description('Character casted in manga'),
  ),
  v.metadata({ ref: 'character_manga' }),
)

export type CharacterManga = v.InferOutput<typeof CharacterMangaSchema>

export const CharacterVoiceActorsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              language: v.pipe(v.string(), v.description("Character's Role")),
              person: PersonMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description('Character voice actors'),
  ),
  v.metadata({ ref: 'character_voice_actors' }),
)

export type CharacterVoiceActors = v.InferOutput<typeof CharacterVoiceActorsSchema>

export const ClubSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        name: v.pipe(v.string(), v.description('Club name')),
        url: v.pipe(v.string(), v.description('Club URL')),
        images: CommonImagesSchema,
        members: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of club members')),
        category: v.pipe(
          v.picklist([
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
          ]),
          v.description('Club Category'),
        ),
        created: v.pipe(v.string(), v.description('Date Created ISO8601')),
        access: v.pipe(v.picklist(['public', 'private', 'secret']), v.description('Club access')),
      }),
    ),
    v.description('Club Resource'),
  ),
  v.metadata({ ref: 'club' }),
)

export type Club = v.InferOutput<typeof ClubSchema>

export const ClubsSearchSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(ClubSchema) })), PaginationSchema]),
    v.description('Clubs Search Resource'),
  ),
  v.metadata({ ref: 'clubs_search' }),
)

export type ClubsSearch = v.InferOutput<typeof ClubsSearchSchema>

export const ClubRelationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            anime: v.array(MalUrlSchema),
            manga: v.array(MalUrlSchema),
            characters: v.array(MalUrlSchema),
          }),
        ),
      }),
    ),
    v.description('Club Relations'),
  ),
  v.metadata({ ref: 'club_relations' }),
)

export type ClubRelations = v.InferOutput<typeof ClubRelationsSchema>

export const ClubStaffSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              url: v.pipe(v.string(), v.description('User URL')),
              username: v.pipe(v.string(), v.description("User's username")),
            }),
          ),
        ),
      }),
    ),
    v.description('Club Staff Resource'),
  ),
  v.metadata({ ref: 'club_staff' }),
)

export type ClubStaff = v.InferOutput<typeof ClubStaffSchema>

export const MalUrl2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        type: v.pipe(v.string(), v.description('Type of resource')),
        title: v.pipe(v.string(), v.description('Resource Name/Title')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
      }),
    ),
    v.description('Parsed URL Data'),
  ),
  v.metadata({ ref: 'mal_url_2' }),
)

export type MalUrl2 = v.InferOutput<typeof MalUrl2Schema>

export const EntryMetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        image_url: v.pipe(v.string(), v.description('Image URL')),
        name: v.pipe(v.string(), v.description('Entry Name/Title')),
      }),
    ),
    v.description('Entry Meta data'),
  ),
  v.metadata({ ref: 'entry_meta' }),
)

export type EntryMeta = v.InferOutput<typeof EntryMetaSchema>

export const RelationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        relation: v.pipe(v.string(), v.description('Relation type')),
        entry: v.pipe(v.array(MalUrlSchema), v.description('Related entries')),
      }),
    ),
    v.description('Related resources'),
  ),
  v.metadata({ ref: 'relation' }),
)

export type Relation = v.InferOutput<typeof RelationSchema>

export const UserByIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        username: v.pipe(v.string(), v.description('MyAnimeList Username')),
      }),
    ),
    v.description('User Meta By ID'),
  ),
  v.metadata({ ref: 'user_by_id' }),
)

export type UserById = v.InferOutput<typeof UserByIdSchema>

export const CharacterMetaSchema = v.pipe(
  v.partial(
    v.object({
      mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
      url: v.pipe(v.string(), v.description('MyAnimeList URL')),
      images: CharacterImagesSchema,
      name: v.pipe(v.string(), v.description('Entry name')),
    }),
  ),
  v.metadata({ ref: 'character_meta' }),
)

export type CharacterMeta = v.InferOutput<typeof CharacterMetaSchema>

export const ExternalLinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ data: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))) }),
    ),
    v.description('External links'),
  ),
  v.metadata({ ref: 'external_links' }),
)

export type ExternalLinks = v.InferOutput<typeof ExternalLinksSchema>

export const ForumSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
              url: v.pipe(v.string(), v.description('MyAnimeList URL')),
              title: v.pipe(v.string(), v.description('Title')),
              date: v.pipe(v.string(), v.description('Post Date ISO8601')),
              author_username: v.pipe(v.string(), v.description('Author MyAnimeList Username')),
              author_url: v.pipe(v.string(), v.description('Author Profile URL')),
              comments: v.pipe(v.pipe(v.number(), v.integer()), v.description('Comment count')),
              last_comment: v.pipe(
                v.partial(
                  v.object({
                    url: v.pipe(v.string(), v.description('Last comment URL')),
                    author_username: v.pipe(
                      v.string(),
                      v.description('Author MyAnimeList Username'),
                    ),
                    author_url: v.pipe(v.string(), v.description('Author Profile URL')),
                    date: v.pipe(
                      v.nullable(v.string()),
                      v.description('Last comment date posted ISO8601'),
                    ),
                  }),
                ),
                v.description('Last comment details'),
              ),
            }),
          ),
        ),
      }),
    ),
    v.description('Forum Resource'),
  ),
  v.metadata({ ref: 'forum' }),
)

export type Forum = v.InferOutput<typeof ForumSchema>

export const GenreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        name: v.pipe(v.string(), v.description('Genre Name')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        count: v.pipe(v.pipe(v.number(), v.integer()), v.description("Genre's entry count")),
      }),
    ),
    v.description('Genre Resource'),
  ),
  v.metadata({ ref: 'genre' }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const GenresSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ data: v.array(GenreSchema) })),
    v.description('Genres Collection Resource'),
  ),
  v.metadata({ ref: 'genres' }),
)

export type Genres = v.InferOutput<typeof GenresSchema>

export const MagazineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        name: v.pipe(v.string(), v.description('Magazine Name')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        count: v.pipe(v.pipe(v.number(), v.integer()), v.description("Magazine's manga count")),
      }),
    ),
    v.description('Magazine Resource'),
  ),
  v.metadata({ ref: 'magazine' }),
)

export type Magazine = v.InferOutput<typeof MagazineSchema>

export const MagazinesSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(MagazineSchema) })), PaginationSchema]),
    v.description('Magazine Collection Resource'),
  ),
  v.metadata({ ref: 'magazines' }),
)

export type Magazines = v.InferOutput<typeof MagazinesSchema>

export const MangaCharactersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              character: CharacterMetaSchema,
              role: v.pipe(v.string(), v.description("Character's Role")),
            }),
          ),
        ),
      }),
    ),
    v.description('Manga Characters Resource'),
  ),
  v.metadata({ ref: 'manga_characters' }),
)

export type MangaCharacters = v.InferOutput<typeof MangaCharactersSchema>

export const MangaSearchSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(MangaSchema) })), PaginationPlusSchema]),
    v.description('Manga Search Resource'),
  ),
  v.metadata({ ref: 'manga_search' }),
)

export type MangaSearch = v.InferOutput<typeof MangaSearchSchema>

export const MangaFullSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        images: MangaImagesSchema,
        approved: v.pipe(
          v.boolean(),
          v.description('Whether the entry is pending approval on MAL or not'),
        ),
        titles: v.pipe(v.array(TitleSchema), v.description('All Titles')),
        title: v.pipe(v.string(), v.description('Title'), v.metadata({ deprecated: true })),
        title_english: v.pipe(
          v.nullable(v.string()),
          v.description('English Title'),
          v.metadata({ deprecated: true }),
        ),
        title_japanese: v.pipe(
          v.nullable(v.string()),
          v.description('Japanese Title'),
          v.metadata({ deprecated: true }),
        ),
        title_synonyms: v.pipe(
          v.array(v.string()),
          v.description('Other Titles'),
          v.metadata({ deprecated: true }),
        ),
        type: v.pipe(
          v.nullable(
            v.picklist([
              'Manga',
              'Novel',
              'Light Novel',
              'One-shot',
              'Doujinshi',
              'Manhua',
              'Manhwa',
              'OEL',
            ]),
          ),
          v.description('Manga Type'),
        ),
        chapters: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Chapter count'),
        ),
        volumes: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Volume count')),
        status: v.pipe(
          v.picklist(['Finished', 'Publishing', 'On Hiatus', 'Discontinued', 'Not yet published']),
          v.description('Publishing status'),
        ),
        publishing: v.pipe(v.boolean(), v.description('Publishing boolean')),
        published: DaterangeSchema,
        score: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Score'),
        ),
        scored_by: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users'),
        ),
        rank: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Ranking')),
        popularity: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Popularity'),
        ),
        members: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have added this entry to their list'),
        ),
        favorites: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of users who have favorited this entry'),
        ),
        synopsis: v.pipe(v.nullable(v.string()), v.description('Synopsis')),
        background: v.pipe(v.nullable(v.string()), v.description('Background')),
        authors: v.array(MalUrlSchema),
        serializations: v.array(MalUrlSchema),
        genres: v.array(MalUrlSchema),
        explicit_genres: v.array(MalUrlSchema),
        themes: v.array(MalUrlSchema),
        demographics: v.array(MalUrlSchema),
        relations: v.array(
          v.partial(
            v.object({
              relation: v.pipe(v.string(), v.description('Relation type')),
              entry: v.array(MalUrlSchema),
            }),
          ),
        ),
        external: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
      }),
    ),
    v.description('Manga Resource'),
  ),
  v.metadata({ ref: 'manga_full' }),
)

export type MangaFull = v.InferOutput<typeof MangaFullSchema>

export const MangaStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            reading: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users reading the resource'),
            ),
            completed: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have completed the resource'),
            ),
            on_hold: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have put the resource on hold'),
            ),
            dropped: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have dropped the resource'),
            ),
            plan_to_read: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have planned to read the resource'),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of users who have the resource added to their lists'),
            ),
            scores: v.array(
              v.partial(
                v.object({
                  score: v.pipe(v.pipe(v.number(), v.integer()), v.description('Scoring value')),
                  votes: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of votes for this score'),
                  ),
                  percentage: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Percentage of votes for this score'),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    v.description('Manga Statistics Resource'),
  ),
  v.metadata({ ref: 'manga_statistics' }),
)

export type MangaStatistics = v.InferOutput<typeof MangaStatisticsSchema>

export const MoreinfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            moreinfo: v.pipe(
              v.nullable(v.string()),
              v.description('Additional information on the entry'),
            ),
          }),
        ),
      }),
    ),
    v.description('More Info Resource'),
  ),
  v.metadata({ ref: 'moreinfo' }),
)

export type Moreinfo = v.InferOutput<typeof MoreinfoSchema>

export const PersonAnimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              position: v.pipe(v.string(), v.description("Person's position")),
              anime: AnimeMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description('Person anime staff positions'),
  ),
  v.metadata({ ref: 'person_anime' }),
)

export type PersonAnime = v.InferOutput<typeof PersonAnimeSchema>

export const PeopleSearchSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(PersonSchema) })), PaginationPlusSchema]),
    v.description('People Search'),
  ),
  v.metadata({ ref: 'people_search' }),
)

export type PeopleSearch = v.InferOutput<typeof PeopleSearchSchema>

export const PersonFullSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        website_url: v.pipe(v.nullable(v.string()), v.description("Person's website URL")),
        images: PeopleImagesSchema,
        name: v.pipe(v.string(), v.description('Name')),
        given_name: v.pipe(v.nullable(v.string()), v.description('Given Name')),
        family_name: v.pipe(v.nullable(v.string()), v.description('Family Name')),
        alternate_names: v.pipe(v.array(v.string()), v.description('Other Names')),
        birthday: v.pipe(v.nullable(v.string()), v.description('Birthday Date ISO8601')),
        favorites: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of users who have favorited this entry'),
        ),
        about: v.pipe(v.nullable(v.string()), v.description('Biography')),
        anime: v.array(
          v.partial(
            v.object({
              position: v.pipe(v.string(), v.description("Person's position")),
              anime: AnimeMetaSchema,
            }),
          ),
        ),
        manga: v.array(
          v.partial(
            v.object({
              position: v.pipe(v.string(), v.description("Person's position")),
              manga: MangaMetaSchema,
            }),
          ),
        ),
        voices: v.array(
          v.partial(
            v.object({
              role: v.pipe(v.string(), v.description("Person's Character's role in the anime")),
              anime: AnimeMetaSchema,
              character: CharacterMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description('Person Resource'),
  ),
  v.metadata({ ref: 'person_full' }),
)

export type PersonFull = v.InferOutput<typeof PersonFullSchema>

export const PersonMangaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              position: v.pipe(v.string(), v.description("Person's position")),
              manga: MangaMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description("Person's mangaography"),
  ),
  v.metadata({ ref: 'person_manga' }),
)

export type PersonManga = v.InferOutput<typeof PersonMangaSchema>

export const PersonVoiceActingRolesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              role: v.pipe(v.string(), v.description("Person's Character's role in the anime")),
              anime: AnimeMetaSchema,
              character: CharacterMetaSchema,
            }),
          ),
        ),
      }),
    ),
    v.description("Person's voice acting roles"),
  ),
  v.metadata({ ref: 'person_voice_acting_roles' }),
)

export type PersonVoiceActingRoles = v.InferOutput<typeof PersonVoiceActingRolesSchema>

export const PicturesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ data: v.array(v.partial(v.object({ images: AnimeImagesSchema }))) })),
    v.description('Pictures Resource'),
  ),
  v.metadata({ ref: 'pictures' }),
)

export type Pictures = v.InferOutput<typeof PicturesSchema>

export const PicturesVariantsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ data: v.array(v.partial(v.object({ images: CommonImagesSchema }))) })),
    v.description('Pictures Resource'),
  ),
  v.metadata({ ref: 'pictures_variants' }),
)

export type PicturesVariants = v.InferOutput<typeof PicturesVariantsSchema>

export const ProducerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        titles: v.pipe(v.array(TitleSchema), v.description('All titles')),
        images: CommonImagesSchema,
        favorites: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Producers's member favorites count"),
        ),
        count: v.pipe(v.pipe(v.number(), v.integer()), v.description("Producers's anime count")),
        established: v.pipe(v.nullable(v.string()), v.description('Established Date ISO8601')),
        about: v.pipe(v.nullable(v.string()), v.description('About the Producer')),
      }),
    ),
    v.description('Producers Resource'),
  ),
  v.metadata({ ref: 'producer' }),
)

export type Producer = v.InferOutput<typeof ProducerSchema>

export const ProducersSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ data: v.array(ProducerSchema) })), PaginationSchema]),
    v.description('Producers Collection Resource'),
  ),
  v.metadata({ ref: 'producers' }),
)

export type Producers = v.InferOutput<typeof ProducersSchema>

export const ProducerFullSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        titles: v.pipe(v.array(TitleSchema), v.description('All titles')),
        images: CommonImagesSchema,
        favorites: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Producers's member favorites count"),
        ),
        count: v.pipe(v.pipe(v.number(), v.integer()), v.description("Producers's anime count")),
        established: v.pipe(v.nullable(v.string()), v.description('Established Date ISO8601')),
        about: v.pipe(v.nullable(v.string()), v.description('About the Producer')),
        external: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
      }),
    ),
    v.description('Producers Resource'),
  ),
  v.metadata({ ref: 'producer_full' }),
)

export type ProducerFull = v.InferOutput<typeof ProducerFullSchema>

export const UserAboutSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            about: v.pipe(
              v.nullable(v.string()),
              v.description(
                'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
              ),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'user_about' }),
)

export type UserAbout = v.InferOutput<typeof UserAboutSchema>

export const UserFavoritesSchema = v.pipe(
  v.partial(
    v.object({
      anime: v.pipe(
        v.array(
          v.intersect([
            v.partial(v.object({ type: v.string(), start_year: v.pipe(v.number(), v.integer()) })),
            AnimeMetaSchema,
          ]),
        ),
        v.description('Favorite Anime'),
      ),
      manga: v.pipe(
        v.array(
          v.intersect([
            v.partial(v.object({ type: v.string(), start_year: v.pipe(v.number(), v.integer()) })),
            MangaMetaSchema,
          ]),
        ),
        v.description('Favorite Manga'),
      ),
      characters: v.pipe(
        v.array(v.intersect([CharacterMetaSchema, MalUrl2Schema])),
        v.description('Favorite Characters'),
      ),
      people: v.pipe(v.array(CharacterMetaSchema), v.description('Favorite People')),
    }),
  ),
  v.metadata({ ref: 'user_favorites' }),
)

export type UserFavorites = v.InferOutput<typeof UserFavoritesSchema>

export const UserProfileFullSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mal_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('MyAnimeList ID'),
        ),
        username: v.pipe(v.string(), v.description('MyAnimeList Username')),
        url: v.pipe(v.string(), v.description('MyAnimeList URL')),
        images: UserImagesSchema,
        last_online: v.pipe(v.nullable(v.string()), v.description('Last Online Date ISO8601')),
        gender: v.pipe(v.nullable(v.string()), v.description('User Gender')),
        birthday: v.pipe(v.nullable(v.string()), v.description('Birthday Date ISO8601')),
        location: v.pipe(v.nullable(v.string()), v.description('Location')),
        joined: v.pipe(v.nullable(v.string()), v.description('Joined Date ISO8601')),
        statistics: v.partial(
          v.object({
            anime: v.pipe(
              v.partial(
                v.object({
                  days_watched: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Number of days spent watching Anime'),
                  ),
                  mean_score: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Mean Score'),
                  ),
                  watching: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Anime Watching'),
                  ),
                  completed: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Anime Completed'),
                  ),
                  on_hold: v.pipe(v.pipe(v.number(), v.integer()), v.description('Anime On-Hold')),
                  dropped: v.pipe(v.pipe(v.number(), v.integer()), v.description('Anime Dropped')),
                  plan_to_watch: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Anime Planned to Watch'),
                  ),
                  total_entries: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total Anime entries on User list'),
                  ),
                  rewatched: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Anime re-watched'),
                  ),
                  episodes_watched: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of Anime Episodes Watched'),
                  ),
                }),
              ),
              v.description('Anime Statistics'),
            ),
            manga: v.pipe(
              v.partial(
                v.object({
                  days_read: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Number of days spent reading Manga'),
                  ),
                  mean_score: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Mean Score'),
                  ),
                  reading: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga Reading')),
                  completed: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Manga Completed'),
                  ),
                  on_hold: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga On-Hold')),
                  dropped: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga Dropped')),
                  plan_to_read: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Manga Planned to Read'),
                  ),
                  total_entries: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total Manga entries on User list'),
                  ),
                  reread: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga re-read')),
                  chapters_read: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of Manga Chapters Read'),
                  ),
                  volumes_read: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of Manga Volumes Read'),
                  ),
                }),
              ),
              v.description('Manga Statistics'),
            ),
          }),
        ),
        external: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
      }),
    ),
    v.description('Transform the resource into an array.'),
  ),
  v.metadata({ ref: 'user_profile_full' }),
)

export type UserProfileFull = v.InferOutput<typeof UserProfileFullSchema>

export const HistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entry: MalUrlSchema,
        increment: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of episodes/chapters watched/read'),
        ),
        date: v.pipe(v.string(), v.description('Date ISO8601')),
      }),
    ),
    v.description('Transform the resource into an array.'),
  ),
  v.metadata({ ref: 'history' }),
)

export type History = v.InferOutput<typeof HistorySchema>

export const UserHistorySchema = v.pipe(
  v.partial(v.object({ data: v.array(HistorySchema) })),
  v.metadata({ ref: 'user_history' }),
)

export type UserHistory = v.InferOutput<typeof UserHistorySchema>

export const UserUpdatesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          anime: v.pipe(
            v.array(
              v.intersect([
                v.partial(v.object({ entry: AnimeMetaSchema })),
                v.partial(
                  v.object({
                    score: v.nullable(v.pipe(v.number(), v.integer())),
                    status: v.string(),
                    episodes_seen: v.nullable(v.pipe(v.number(), v.integer())),
                    episodes_total: v.nullable(v.pipe(v.number(), v.integer())),
                    date: v.pipe(v.string(), v.description('ISO8601 format')),
                  }),
                ),
              ]),
            ),
            v.description('Last updated Anime'),
          ),
          manga: v.pipe(
            v.array(
              v.intersect([
                v.partial(v.object({ entry: MangaMetaSchema })),
                v.partial(
                  v.object({
                    score: v.nullable(v.pipe(v.number(), v.integer())),
                    status: v.string(),
                    chapters_read: v.nullable(v.pipe(v.number(), v.integer())),
                    chapters_total: v.nullable(v.pipe(v.number(), v.integer())),
                    volumes_read: v.nullable(v.pipe(v.number(), v.integer())),
                    volumes_total: v.nullable(v.pipe(v.number(), v.integer())),
                    date: v.pipe(v.string(), v.description('ISO8601 format')),
                  }),
                ),
              ]),
            ),
            v.description('Last updated Manga'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'user_updates' }),
)

export type UserUpdates = v.InferOutput<typeof UserUpdatesSchema>

export const UserProfileSchema = v.pipe(
  v.partial(
    v.object({
      mal_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('MyAnimeList ID')),
      username: v.pipe(v.string(), v.description('MyAnimeList Username')),
      url: v.pipe(v.string(), v.description('MyAnimeList URL')),
      images: UserImagesSchema,
      last_online: v.pipe(v.nullable(v.string()), v.description('Last Online Date ISO8601')),
      gender: v.pipe(v.nullable(v.string()), v.description('User Gender')),
      birthday: v.pipe(v.nullable(v.string()), v.description('Birthday Date ISO8601')),
      location: v.pipe(v.nullable(v.string()), v.description('Location')),
      joined: v.pipe(v.nullable(v.string()), v.description('Joined Date ISO8601')),
    }),
  ),
  v.metadata({ ref: 'user_profile' }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UsersTempSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              mal_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('MyAnimeList ID')),
              username: v.pipe(v.string(), v.description('MyAnimeList Username')),
              url: v.pipe(v.string(), v.description('MyAnimeList URL')),
              images: v.pipe(
                v.partial(
                  v.object({
                    jpg: v.pipe(
                      v.partial(
                        v.object({
                          image_url: v.pipe(v.string(), v.description('Image URL JPG (225x335)')),
                        }),
                      ),
                      v.description('Available images in JPG'),
                    ),
                    webp: v.pipe(
                      v.partial(
                        v.object({
                          image_url: v.pipe(v.string(), v.description('Image URL WEBP (225x335)')),
                        }),
                      ),
                      v.description('Available images in WEBP'),
                    ),
                  }),
                ),
                v.description('Images'),
              ),
              last_online: v.pipe(v.string(), v.description('Last Online Date ISO8601')),
              gender: v.pipe(v.string(), v.description('User Gender')),
              birthday: v.pipe(v.string(), v.description('Birthday Date ISO8601')),
              location: v.pipe(v.string(), v.description('Location')),
              joined: v.pipe(v.string(), v.description('Joined Date ISO8601')),
              anime_stats: v.pipe(
                v.partial(
                  v.object({
                    days_watched: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Number of days spent watching Anime'),
                    ),
                    mean_score: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Mean Score'),
                    ),
                    watching: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Anime Watching'),
                    ),
                    completed: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Anime Completed'),
                    ),
                    on_hold: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Anime On-Hold'),
                    ),
                    dropped: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Anime Dropped'),
                    ),
                    plan_to_watch: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Anime Planned to Watch'),
                    ),
                    total_entries: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total Anime entries on User list'),
                    ),
                    rewatched: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Anime re-watched'),
                    ),
                    episodes_watched: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of Anime Episodes Watched'),
                    ),
                  }),
                ),
                v.description('Anime Stats'),
              ),
              manga_stats: v.pipe(
                v.partial(
                  v.object({
                    days_read: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Number of days spent reading Manga'),
                    ),
                    mean_score: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Mean Score'),
                    ),
                    reading: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Manga Reading'),
                    ),
                    completed: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Manga Completed'),
                    ),
                    on_hold: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Manga On-Hold'),
                    ),
                    dropped: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Manga Dropped'),
                    ),
                    plan_to_read: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Manga Planned to Read'),
                    ),
                    total_entries: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total Manga entries on User list'),
                    ),
                    reread: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga re-read')),
                    chapters_read: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of Manga Chapters Read'),
                    ),
                    volumes_read: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of Manga Volumes Read'),
                    ),
                  }),
                ),
                v.description('Manga Stats'),
              ),
              favorites: v.pipe(
                v.partial(
                  v.object({
                    anime: v.pipe(v.array(EntryMetaSchema), v.description('Favorite Anime')),
                    manga: v.pipe(v.array(EntryMetaSchema), v.description('Favorite Manga')),
                    characters: v.pipe(
                      v.array(EntryMetaSchema),
                      v.description('Favorite Characters'),
                    ),
                    people: v.pipe(v.array(EntryMetaSchema), v.description('Favorite People')),
                  }),
                ),
                v.description('Favorite entries'),
              ),
              about: v.pipe(
                v.string(),
                v.description(
                  'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    v.description('Transform the resource into an array.'),
  ),
  v.metadata({ ref: 'users_temp' }),
)

export type UsersTemp = v.InferOutput<typeof UsersTempSchema>

export const UserStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          anime: v.pipe(
            v.partial(
              v.object({
                days_watched: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Number of days spent watching Anime'),
                ),
                mean_score: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Mean Score'),
                ),
                watching: v.pipe(v.pipe(v.number(), v.integer()), v.description('Anime Watching')),
                completed: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Anime Completed'),
                ),
                on_hold: v.pipe(v.pipe(v.number(), v.integer()), v.description('Anime On-Hold')),
                dropped: v.pipe(v.pipe(v.number(), v.integer()), v.description('Anime Dropped')),
                plan_to_watch: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Anime Planned to Watch'),
                ),
                total_entries: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total Anime entries on User list'),
                ),
                rewatched: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Anime re-watched'),
                ),
                episodes_watched: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of Anime Episodes Watched'),
                ),
              }),
            ),
            v.description('Anime Statistics'),
          ),
          manga: v.pipe(
            v.partial(
              v.object({
                days_read: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Number of days spent reading Manga'),
                ),
                mean_score: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Mean Score'),
                ),
                reading: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga Reading')),
                completed: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Manga Completed'),
                ),
                on_hold: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga On-Hold')),
                dropped: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga Dropped')),
                plan_to_read: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Manga Planned to Read'),
                ),
                total_entries: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total Manga entries on User list'),
                ),
                reread: v.pipe(v.pipe(v.number(), v.integer()), v.description('Manga re-read')),
                chapters_read: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of Manga Chapters Read'),
                ),
                volumes_read: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of Manga Volumes Read'),
                ),
              }),
            ),
            v.description('Manga Statistics'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'user_statistics' }),
)

export type UserStatistics = v.InferOutput<typeof UserStatisticsSchema>

export const RecommendationsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                mal_id: v.pipe(
                  v.string(),
                  v.description(
                    "MAL IDs of recommendations is both of the MAL ID's with a `-` delimiter",
                  ),
                ),
                entry: v.pipe(
                  v.array(v.union([AnimeMetaSchema, MangaMetaSchema])),
                  v.description('Array of 2 entries that are being recommended to each other'),
                ),
                content: v.pipe(
                  v.string(),
                  v.description('Recommendation context provided by the user'),
                ),
                user: UserByIdSchema,
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Recommendations'),
  ),
  v.metadata({ ref: 'recommendations' }),
)

export type Recommendations = v.InferOutput<typeof RecommendationsSchema>

export const EntryRecommendationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            url: v.pipe(v.string(), v.description('Recommendation MyAnimeList URL')),
            votes: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of users who have recommended this entry'),
            ),
          }),
        ),
      }),
    ),
    v.description('Entry Recommendations Resource'),
  ),
  v.metadata({ ref: 'entry_recommendations' }),
)

export type EntryRecommendations = v.InferOutput<typeof EntryRecommendationsSchema>

export const AnimeReviewsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.intersect([v.partial(v.object({ user: UserMetaSchema })), AnimeReviewSchema]),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Anime Reviews Resource'),
  ),
  v.metadata({ ref: 'anime_reviews' }),
)

export type AnimeReviews = v.InferOutput<typeof AnimeReviewsSchema>

export const MangaReviewsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.intersect([v.partial(v.object({ user: UserMetaSchema })), MangaReviewSchema]),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Manga Reviews Resource'),
  ),
  v.metadata({ ref: 'manga_reviews' }),
)

export type MangaReviews = v.InferOutput<typeof MangaReviewsSchema>

export const StreamingLinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ data: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))) }),
    ),
    v.description('Streaming links'),
  ),
  v.metadata({ ref: 'streaming_links' }),
)

export type StreamingLinks = v.InferOutput<typeof StreamingLinksSchema>

export const AnimeUserupdatesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                user: UserMetaSchema,
                score: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('User Score'),
                ),
                status: v.pipe(v.string(), v.description('User list status')),
                episodes_seen: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Number of episodes seen'),
                ),
                episodes_total: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Total number of episodes'),
                ),
                date: v.pipe(v.string(), v.description('Last updated date ISO8601')),
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Anime User Updates Resource'),
  ),
  v.metadata({ ref: 'anime_userupdates' }),
)

export type AnimeUserupdates = v.InferOutput<typeof AnimeUserupdatesSchema>

export const MangaUserupdatesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                user: UserMetaSchema,
                score: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('User Score'),
                ),
                status: v.pipe(v.string(), v.description('User list status')),
                volumes_read: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of volumes read'),
                ),
                volumes_total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of volumes'),
                ),
                chapters_read: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of chapters read'),
                ),
                chapters_total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of chapters'),
                ),
                date: v.pipe(v.string(), v.description('Last updated date ISO8601')),
              }),
            ),
          ),
        }),
      ),
      PaginationSchema,
    ]),
    v.description('Manga User Updates Resource'),
  ),
  v.metadata({ ref: 'manga_userupdates' }),
)

export type MangaUserupdates = v.InferOutput<typeof MangaUserupdatesSchema>

export const ContinuingParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const KidsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const PreliminaryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const SfwParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const SpoilersParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const UnapprovedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)

export const _400Response = {
  description: 'Error: Bad request. When required parameters were not supplied.',
}
