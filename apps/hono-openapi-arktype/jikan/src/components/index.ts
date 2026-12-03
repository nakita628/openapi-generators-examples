import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UserAnimeListStatusFilterSchema = type(
  "'all' | 'watching' | 'completed' | 'onhold' | 'dropped' | 'plantowatch'",
)
  .describe("User's anime list status filter options")
  .configure({ ref: 'user_anime_list_status_filter' })

export type UserAnimeListStatusFilter = typeof UserAnimeListStatusFilterSchema.infer

export const AnimeSearchQueryOrderbySchema = type(
  "'mal_id' | 'title' | 'start_date' | 'end_date' | 'episodes' | 'score' | 'scored_by' | 'rank' | 'popularity' | 'members' | 'favorites'",
)
  .describe('Available Anime order_by properties')
  .configure({ ref: 'anime_search_query_orderby' })

export type AnimeSearchQueryOrderby = typeof AnimeSearchQueryOrderbySchema.infer

export const AnimeSearchQueryRatingSchema = type("'g' | 'pg' | 'pg13' | 'r17' | 'r' | 'rx'")
  .describe(
    'Available Anime audience ratings<br><br><b>Ratings</b><br><ul><li>G - All Ages</li><li>PG - Children</li><li>PG-13 - Teens 13 or older</li><li>R - 17+ (violence & profanity)</li><li>R+ - Mild Nudity</li><li>Rx - Hentai</li></ul>',
  )
  .configure({ ref: 'anime_search_query_rating' })

export type AnimeSearchQueryRating = typeof AnimeSearchQueryRatingSchema.infer

export const AnimeSearchQueryStatusSchema = type("'airing' | 'complete' | 'upcoming'")
  .describe('Available Anime statuses')
  .configure({ ref: 'anime_search_query_status' })

export type AnimeSearchQueryStatus = typeof AnimeSearchQueryStatusSchema.infer

export const AnimeTypesSchema = type(
  "'TV' | 'OVA' | 'Movie' | 'Special' | 'ONA' | 'Music' | 'CM' | 'PV' | 'TV Special'",
)
  .describe('Anime Type')
  .configure({ ref: 'anime_types' })

export type AnimeTypes = typeof AnimeTypesSchema.infer

export const AnimeSearchQueryTypeSchema = AnimeTypesSchema.describe(
  'Available Anime types',
).configure({ ref: 'anime_search_query_type' })

export type AnimeSearchQueryType = typeof AnimeSearchQueryTypeSchema.infer

export const CharactersSearchQueryOrderbySchema = type("'mal_id' | 'name' | 'favorites'")
  .describe('Available Character order_by properties')
  .configure({ ref: 'characters_search_query_orderby' })

export type CharactersSearchQueryOrderby = typeof CharactersSearchQueryOrderbySchema.infer

export const ClubSearchQueryCategorySchema = type(
  "'anime' | 'manga' | 'actors_and_artists' | 'characters' | 'cities_and_neighborhoods' | 'companies' | 'conventions' | 'games' | 'japan' | 'music' | 'other' | 'schools'",
)
  .describe('Club Search Query Category')
  .configure({ ref: 'club_search_query_category' })

export type ClubSearchQueryCategory = typeof ClubSearchQueryCategorySchema.infer

export const ClubSearchQueryOrderbySchema = type("'mal_id' | 'name' | 'members_count' | 'created'")
  .describe('Club Search Query OrderBy')
  .configure({ ref: 'club_search_query_orderby' })

export type ClubSearchQueryOrderby = typeof ClubSearchQueryOrderbySchema.infer

export const ClubSearchQueryTypeSchema = type("'public' | 'private' | 'secret'")
  .describe('Club Search Query Type')
  .configure({ ref: 'club_search_query_type' })

export type ClubSearchQueryType = typeof ClubSearchQueryTypeSchema.infer

export const UsersSearchQueryGenderSchema = type("'any' | 'male' | 'female' | 'nonbinary'")
  .describe('Users Search Query Gender.')
  .configure({ ref: 'users_search_query_gender' })

export type UsersSearchQueryGender = typeof UsersSearchQueryGenderSchema.infer

export const GenreQueryFilterSchema = type(
  "'genres' | 'explicit_genres' | 'themes' | 'demographics'",
)
  .describe('Filter genres by type')
  .configure({ ref: 'genre_query_filter' })

export type GenreQueryFilter = typeof GenreQueryFilterSchema.infer

export const MagazinesQueryOrderbySchema = type("'mal_id' | 'name' | 'count'")
  .describe('Order by magazine data')
  .configure({ ref: 'magazines_query_orderby' })

export type MagazinesQueryOrderby = typeof MagazinesQueryOrderbySchema.infer

export const UserMangaListStatusFilterSchema = type(
  "'all' | 'reading' | 'completed' | 'onhold' | 'dropped' | 'plantoread'",
)
  .describe("User's anime list status filter options")
  .configure({ ref: 'user_manga_list_status_filter' })

export type UserMangaListStatusFilter = typeof UserMangaListStatusFilterSchema.infer

export const MangaSearchQueryOrderbySchema = type(
  "'mal_id' | 'title' | 'start_date' | 'end_date' | 'chapters' | 'volumes' | 'score' | 'scored_by' | 'rank' | 'popularity' | 'members' | 'favorites'",
)
  .describe('Available Manga order_by properties')
  .configure({ ref: 'manga_search_query_orderby' })

export type MangaSearchQueryOrderby = typeof MangaSearchQueryOrderbySchema.infer

export const MangaSearchQueryStatusSchema = type(
  "'publishing' | 'complete' | 'hiatus' | 'discontinued' | 'upcoming'",
)
  .describe('Available Manga statuses')
  .configure({ ref: 'manga_search_query_status' })

export type MangaSearchQueryStatus = typeof MangaSearchQueryStatusSchema.infer

export const MangaSearchQueryTypeSchema = type(
  "'manga' | 'novel' | 'lightnovel' | 'oneshot' | 'doujin' | 'manhwa' | 'manhua'",
)
  .describe('Available Manga types')
  .configure({ ref: 'manga_search_query_type' })

export type MangaSearchQueryType = typeof MangaSearchQueryTypeSchema.infer

export const PeopleSearchQueryOrderbySchema = type("'mal_id' | 'name' | 'birthday' | 'favorites'")
  .describe('Available People order_by properties')
  .configure({ ref: 'people_search_query_orderby' })

export type PeopleSearchQueryOrderby = typeof PeopleSearchQueryOrderbySchema.infer

export const ProducersQueryOrderbySchema = type("'mal_id' | 'count' | 'favorites' | 'established'")
  .describe('Producers Search Query Order By')
  .configure({ ref: 'producers_query_orderby' })

export type ProducersQueryOrderby = typeof ProducersQueryOrderbySchema.infer

export const SearchQuerySortSchema = type("'desc' | 'asc'")
  .describe('Search query sort direction')
  .configure({ ref: 'search_query_sort' })

export type SearchQuerySort = typeof SearchQuerySortSchema.infer

export const TopAnimeFilterSchema = type("'airing' | 'upcoming' | 'bypopularity' | 'favorite'")
  .describe('Top items filter types')
  .configure({ ref: 'top_anime_filter' })

export type TopAnimeFilter = typeof TopAnimeFilterSchema.infer

export const TopMangaFilterSchema = type("'publishing' | 'upcoming' | 'bypopularity' | 'favorite'")
  .describe('Top items filter types')
  .configure({ ref: 'top_manga_filter' })

export type TopMangaFilter = typeof TopMangaFilterSchema.infer

export const TopReviewsTypeEnumSchema = type("'anime' | 'manga'")
  .describe('The type of reviews to filter by. Defaults to anime.')
  .configure({ ref: 'top_reviews_type_enum' })

export type TopReviewsTypeEnum = typeof TopReviewsTypeEnumSchema.infer

export const PaginationSchema = type({
  'pagination?': type({ 'last_visible_page?': 'number.integer', 'has_next_page?': 'boolean' }),
}).configure({ ref: 'pagination' })

export type Pagination = typeof PaginationSchema.infer

export const AnimeEpisodesSchema = type(
  type({
    'data?': type(
      type({
        'mal_id?': type('number.integer').describe('MyAnimeList ID'),
        'url?': type('string | null').describe(
          "MyAnimeList URL. This is the URL of the episode's video. If there is no video url, this will be null.",
        ),
        'title?': type('string').describe('Title'),
        'title_japanese?': type('string | null').describe('Title Japanese'),
        'title_romanji?': type('string | null').describe('title_romanji'),
        'aired?': type('string | null').describe('Aired Date ISO8601'),
        'score?': type('unknown | null').describe(
          'Aggregated episode score (1.00 - 5.00) based on MyAnimeList user voting',
        ),
        'filler?': type('boolean').describe('Filler episode'),
        'recap?': type('boolean').describe('Recap episode'),
        'forum_url?': type('string | null').describe('Episode discussion forum URL'),
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('Anime Episodes Resource')
  .configure({ ref: 'anime_episodes' })

export type AnimeEpisodes = typeof AnimeEpisodesSchema.infer

export const CommonImagesSchema = type({
  'jpg?': type({ 'image_url?': type('string | null').describe('Image URL JPG') }).describe(
    'Available images in JPG',
  ),
}).configure({ ref: 'common_images' })

export type CommonImages = typeof CommonImagesSchema.infer

export const NewsSchema = type({
  'data?': type(
    type({
      'mal_id?': type('number.integer').describe('MyAnimeList ID'),
      'url?': type('string').describe('MyAnimeList URL'),
      'title?': type('string').describe('Title'),
      'date?': type('string').describe('Post Date ISO8601'),
      'author_username?': type('string').describe('Author MyAnimeList Username'),
      'author_url?': type('string').describe('Author Profile URL'),
      'forum_url?': type('string').describe('Forum topic URL'),
      'images?': CommonImagesSchema,
      'comments?': type('number.integer').describe('Comment count'),
      'excerpt?': type('string').describe('Excerpt'),
    }),
  ).array(),
}).configure({ ref: 'news' })

export type News = typeof NewsSchema.infer

export const AnimeNewsSchema = type(PaginationSchema)
  .and(NewsSchema)
  .describe('Anime News Resource')
  .configure({ ref: 'anime_news' })

export type AnimeNews = typeof AnimeNewsSchema.infer

export const AnimeVideosEpisodesSchema = type(
  type({
    'data?': type(
      type({
        'mal_id?': type('number.integer').describe('MyAnimeList ID or Episode Number'),
        'title?': type('string').describe('Episode Title'),
        'episode?': type('string').describe('Episode Subtitle'),
        'url?': type('string').describe('Episode Page URL'),
        'images?': CommonImagesSchema,
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('Anime Videos Episodes Resource')
  .configure({ ref: 'anime_videos_episodes' })

export type AnimeVideosEpisodes = typeof AnimeVideosEpisodesSchema.infer

export const CharacterPicturesSchema = type({
  'data?': type(
    type({
      'image_url?': type('string | null').describe('Default JPG Image Size URL'),
      'large_image_url?': type('string | null').describe('Large JPG Image Size URL'),
    }),
  ).array(),
})
  .describe('Character Pictures')
  .configure({ ref: 'character_pictures' })

export type CharacterPictures = typeof CharacterPicturesSchema.infer

export const UserImagesSchema = type({
  'jpg?': type({ 'image_url?': type('string | null').describe('Image URL JPG') }).describe(
    'Available images in JPG',
  ),
  'webp?': type({ 'image_url?': type('string | null').describe('Image URL WEBP') }).describe(
    'Available images in WEBP',
  ),
}).configure({ ref: 'user_images' })

export type UserImages = typeof UserImagesSchema.infer

export const ClubMemberSchema = type({
  'data?': type(
    type({
      'username?': type('string').describe("User's username"),
      'url?': type('string').describe('User URL'),
      'images?': UserImagesSchema,
    }),
  ).array(),
})
  .describe('Club Member')
  .configure({ ref: 'club_member' })

export type ClubMember = typeof ClubMemberSchema.infer

export const MangaNewsSchema = type(PaginationSchema)
  .and(NewsSchema)
  .describe('Manga News Resource')
  .configure({ ref: 'manga_news' })

export type MangaNews = typeof MangaNewsSchema.infer

export const MangaImagesSchema = type({
  'jpg?': type({
    'image_url?': type('string | null').describe('Image URL JPG'),
    'small_image_url?': type('string | null').describe('Small Image URL JPG'),
    'large_image_url?': type('string | null').describe('Image URL JPG'),
  }).describe('Available images in JPG'),
  'webp?': type({
    'image_url?': type('string | null').describe('Image URL WEBP'),
    'small_image_url?': type('string | null').describe('Small Image URL WEBP'),
    'large_image_url?': type('string | null').describe('Image URL WEBP'),
  }).describe('Available images in WEBP'),
}).configure({ ref: 'manga_images' })

export type MangaImages = typeof MangaImagesSchema.infer

export const MangaPicturesSchema = type({ 'data?': type(MangaImagesSchema).array() })
  .describe('Manga Pictures')
  .configure({ ref: 'manga_pictures' })

export type MangaPictures = typeof MangaPicturesSchema.infer

export const PeopleImagesSchema = type({
  'jpg?': type({ 'image_url?': type('string | null').describe('Image URL JPG') }).describe(
    'Available images in JPG',
  ),
}).configure({ ref: 'people_images' })

export type PeopleImages = typeof PeopleImagesSchema.infer

export const PersonPicturesSchema = type({ 'data?': type(PeopleImagesSchema).array() })
  .describe('Character Pictures')
  .configure({ ref: 'person_pictures' })

export type PersonPictures = typeof PersonPicturesSchema.infer

export const AnimeImagesSchema = type({
  'jpg?': type({
    'image_url?': type('string | null').describe('Image URL JPG'),
    'small_image_url?': type('string | null').describe('Small Image URL JPG'),
    'large_image_url?': type('string | null').describe('Image URL JPG'),
  }).describe('Available images in JPG'),
  'webp?': type({
    'image_url?': type('string | null').describe('Image URL WEBP'),
    'small_image_url?': type('string | null').describe('Small Image URL WEBP'),
    'large_image_url?': type('string | null').describe('Image URL WEBP'),
  }).describe('Available images in WEBP'),
}).configure({ ref: 'anime_images' })

export type AnimeImages = typeof AnimeImagesSchema.infer

export const TrailerBaseSchema = type({
  'youtube_id?': type('string | null').describe('YouTube ID'),
  'url?': type('string | null').describe('YouTube URL'),
  'embed_url?': type('string | null').describe('Parsed Embed URL'),
})
  .describe('Youtube Details')
  .configure({ ref: 'trailer_base' })

export type TrailerBase = typeof TrailerBaseSchema.infer

export const TitleSchema = type({
  'type?': type('string').describe('Title type'),
  'title?': type('string').describe('Title value'),
}).configure({ ref: 'title' })

export type Title = typeof TitleSchema.infer

export const DaterangeSchema = type({
  'from?': type('string | null').describe('Date ISO8601'),
  'to?': type('string | null').describe('Date ISO8601'),
  'prop?': type({
    'from?': type({
      'day?': type('number.integer | null').describe('Day'),
      'month?': type('number.integer | null').describe('Month'),
      'year?': type('number.integer | null').describe('Year'),
    }).describe('Date Prop From'),
    'to?': type({
      'day?': type('number.integer | null').describe('Day'),
      'month?': type('number.integer | null').describe('Month'),
      'year?': type('number.integer | null').describe('Year'),
    }).describe('Date Prop To'),
    'string?': type('string | null').describe('Raw parsed string'),
  }).describe('Date Prop'),
})
  .describe('Date range')
  .configure({ ref: 'daterange' })

export type Daterange = typeof DaterangeSchema.infer

export const BroadcastSchema = type({
  'day?': type('string | null').describe('Day of the week'),
  'time?': type('string | null').describe('Time in 24 hour format'),
  'timezone?': type('string | null').describe(
    'Timezone (Tz Database format https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)',
  ),
  'string?': type('string | null').describe('Raw parsed broadcast string'),
})
  .describe('Broadcast Details')
  .configure({ ref: 'broadcast' })

export type Broadcast = typeof BroadcastSchema.infer

export const MalUrlSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'type?': type('string').describe('Type of resource'),
  'name?': type('string').describe('Resource Name/Title'),
  'url?': type('string').describe('MyAnimeList URL'),
})
  .describe('Parsed URL Data')
  .configure({ ref: 'mal_url' })

export type MalUrl = typeof MalUrlSchema.infer

export const AnimeSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': AnimeImagesSchema,
  'trailer?': TrailerBaseSchema,
  'approved?': type('boolean').describe('Whether the entry is pending approval on MAL or not'),
  'titles?': type(TitleSchema).array().describe('All titles'),
  'title?': type('string').describe('Title'),
  'title_english?': type('string | null').describe('English Title'),
  'title_japanese?': type('string | null').describe('Japanese Title'),
  'title_synonyms?': type('string[]').describe('Other Titles'),
  'type?': type(AnimeTypesSchema).or('null'),
  'source?': type('string | null').describe('Original Material/Source adapted from'),
  'episodes?': type('number.integer | null').describe('Episode count'),
  'status?': type("'Finished Airing' | 'Currently Airing' | 'Not yet aired' | null").describe(
    'Airing status',
  ),
  'airing?': type('boolean').describe('Airing boolean'),
  'aired?': DaterangeSchema,
  'duration?': type('string | null').describe('Parsed raw duration'),
  'rating?': type(
    "'G - All Ages' | 'PG - Children' | 'PG-13 - Teens 13 or older' | 'R - 17+ (violence & profanity)' | 'R+ - Mild Nudity' | 'Rx - Hentai' | null",
  ).describe('Anime audience rating'),
  'score?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('Score'),
  'scored_by?': type('number.integer | null').describe('Number of users'),
  'rank?': type('number.integer | null').describe('Ranking'),
  'popularity?': type('number.integer | null').describe('Popularity'),
  'members?': type('number.integer | null').describe(
    'Number of users who have added this entry to their list',
  ),
  'favorites?': type('number.integer | null').describe(
    'Number of users who have favorited this entry',
  ),
  'synopsis?': type('string | null').describe('Synopsis'),
  'background?': type('string | null').describe('Background'),
  'season?': type("'summer' | 'winter' | 'spring' | 'fall' | null").describe('Season'),
  'year?': type('number.integer | null').describe('Year'),
  'broadcast?': BroadcastSchema,
  'producers?': type(MalUrlSchema).array(),
  'licensors?': type(MalUrlSchema).array(),
  'studios?': type(MalUrlSchema).array(),
  'genres?': type(MalUrlSchema).array(),
  'explicit_genres?': type(MalUrlSchema).array(),
  'themes?': type(MalUrlSchema).array(),
  'demographics?': type(MalUrlSchema).array(),
})
  .describe('Anime Resource')
  .configure({ ref: 'anime' })

export type Anime = typeof AnimeSchema.infer

export const MangaSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': MangaImagesSchema,
  'approved?': type('boolean').describe('Whether the entry is pending approval on MAL or not'),
  'titles?': type(TitleSchema).array().describe('All Titles'),
  'title?': type('string').describe('Title'),
  'title_english?': type('string | null').describe('English Title'),
  'title_japanese?': type('string | null').describe('Japanese Title'),
  'type?': type(
    "'Manga' | 'Novel' | 'Light Novel' | 'One-shot' | 'Doujinshi' | 'Manhua' | 'Manhwa' | 'OEL' | null",
  ).describe('Manga Type'),
  'chapters?': type('number.integer | null').describe('Chapter count'),
  'volumes?': type('number.integer | null').describe('Volume count'),
  'status?': type(
    "'Finished' | 'Publishing' | 'On Hiatus' | 'Discontinued' | 'Not yet published'",
  ).describe('Publishing status'),
  'publishing?': type('boolean').describe('Publishing boolean'),
  'published?': DaterangeSchema,
  'score?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('Score'),
  'scored_by?': type('number.integer | null').describe('Number of users'),
  'rank?': type('number.integer | null').describe('Ranking'),
  'popularity?': type('number.integer | null').describe('Popularity'),
  'members?': type('number.integer | null').describe(
    'Number of users who have added this entry to their list',
  ),
  'favorites?': type('number.integer | null').describe(
    'Number of users who have favorited this entry',
  ),
  'synopsis?': type('string | null').describe('Synopsis'),
  'background?': type('string | null').describe('Background'),
  'authors?': type(MalUrlSchema).array(),
  'serializations?': type(MalUrlSchema).array(),
  'genres?': type(MalUrlSchema).array(),
  'explicit_genres?': type(MalUrlSchema).array(),
  'themes?': type(MalUrlSchema).array(),
  'demographics?': type(MalUrlSchema).array(),
})
  .describe('Manga Resource')
  .configure({ ref: 'manga' })

export type Manga = typeof MangaSchema.infer

export const CharacterImagesSchema = type({
  'jpg?': type({
    'image_url?': type('string | null').describe('Image URL JPG'),
    'small_image_url?': type('string | null').describe('Small Image URL JPG'),
  }).describe('Available images in JPG'),
  'webp?': type({
    'image_url?': type('string | null').describe('Image URL WEBP'),
    'small_image_url?': type('string | null').describe('Small Image URL WEBP'),
  }).describe('Available images in WEBP'),
}).configure({ ref: 'character_images' })

export type CharacterImages = typeof CharacterImagesSchema.infer

export const CharacterSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': CharacterImagesSchema,
  'name?': type('string').describe('Name'),
  'name_kanji?': type('string | null').describe('Name'),
  'nicknames?': type('string[]').describe('Other Names'),
  'favorites?': type('number.integer').describe('Number of users who have favorited this entry'),
  'about?': type('string | null').describe('Biography'),
})
  .describe('Character Resource')
  .configure({ ref: 'character' })

export type Character = typeof CharacterSchema.infer

export const PersonSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'website_url?': type('string | null').describe("Person's website URL"),
  'images?': PeopleImagesSchema,
  'name?': type('string').describe('Name'),
  'given_name?': type('string | null').describe('Given Name'),
  'family_name?': type('string | null').describe('Family Name'),
  'alternate_names?': type('string[]').describe('Other Names'),
  'birthday?': type('string | null').describe('Birthday Date ISO8601'),
  'favorites?': type('number.integer').describe('Number of users who have favorited this entry'),
  'about?': type('string | null').describe('Biography'),
})
  .describe('Person Resource')
  .configure({ ref: 'person' })

export type Person = typeof PersonSchema.infer

export const RandomSchema = type({
  'data?': type(
    type(type(type(AnimeSchema).or(MangaSchema)).or(CharacterSchema)).or(PersonSchema),
  ).array(),
})
  .describe('Random Resources')
  .configure({ ref: 'random' })

export type Random = typeof RandomSchema.infer

export const PaginationPlusSchema = type({
  'pagination?': type({
    'last_visible_page?': 'number.integer',
    'has_next_page?': 'boolean',
    'current_page?': 'number.integer',
    'items?': type({
      'count?': 'number.integer',
      'total?': 'number.integer',
      'per_page?': 'number.integer',
    }),
  }),
}).configure({ ref: 'pagination_plus' })

export type PaginationPlus = typeof PaginationPlusSchema.infer

export const SchedulesSchema = type(type({ 'data?': type(AnimeSchema).array() }))
  .and(PaginationPlusSchema)
  .describe('Anime resources currently airing')
  .configure({ ref: 'schedules' })

export type Schedules = typeof SchedulesSchema.infer

export const UsersSearchSchema = type(
  type({
    'data?': type(
      type({
        'url?': type('string').describe('MyAnimeList URL'),
        'username?': type('string').describe('MyAnimeList Username'),
        'images?': UserImagesSchema,
        'last_online?': type('string').describe('Last Online Date ISO8601'),
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('User Results')
  .configure({ ref: 'users_search' })

export type UsersSearch = typeof UsersSearchSchema.infer

export const SeasonsSchema = type({
  'data?': type(
    type({
      'year?': type('number.integer').describe('Year'),
      'seasons?': type('string[]').describe('List of available seasons'),
    }),
  ).array(),
})
  .describe('List of available seasons')
  .configure({ ref: 'seasons' })

export type Seasons = typeof SeasonsSchema.infer

export const AnimeReviewSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList review URL'),
  'type?': type('string').describe('Entry type'),
  'reactions?': type({
    'overall?': type('number.integer').describe('Overall reaction count'),
    'nice?': type('number.integer').describe('Nice reaction count'),
    'love_it?': type('number.integer').describe('Love it reaction count'),
    'funny?': type('number.integer').describe('Funny reaction count'),
    'confusing?': type('number.integer').describe('Confusing reaction count'),
    'informative?': type('number.integer').describe('Informative reaction count'),
    'well_written?': type('number.integer').describe('Well written reaction count'),
    'creative?': type('number.integer').describe('Creative reaction count'),
  }).describe('User reaction count on the review'),
  'date?': type('string').describe('Review created date ISO8601'),
  'review?': type('string').describe('Review content'),
  'score?': type('number.integer').describe('Number of user votes on the Review'),
  'tags?': type('string[]').describe('Review tags'),
  'is_spoiler?': type('boolean').describe('The review contains spoiler'),
  'is_preliminary?': type('boolean').describe('The review was made before the entry was completed'),
  'episodes_watched?': type('number.integer').describe('Number of episodes watched'),
}).configure({ ref: 'anime_review' })

export type AnimeReview = typeof AnimeReviewSchema.infer

export const MangaReviewSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList review URL'),
  'type?': type('string').describe('Entry type'),
  'reactions?': type({
    'overall?': type('number.integer').describe('Overall reaction count'),
    'nice?': type('number.integer').describe('Nice reaction count'),
    'love_it?': type('number.integer').describe('Love it reaction count'),
    'funny?': type('number.integer').describe('Funny reaction count'),
    'confusing?': type('number.integer').describe('Confusing reaction count'),
    'informative?': type('number.integer').describe('Informative reaction count'),
    'well_written?': type('number.integer').describe('Well written reaction count'),
    'creative?': type('number.integer').describe('Creative reaction count'),
  }).describe('User reaction count on the review'),
  'date?': type('string').describe('Review created date ISO8601'),
  'review?': type('string').describe('Review content'),
  'score?': type('number.integer').describe('Number of user votes on the Review'),
  'tags?': type('string[]').describe('Review tags'),
  'is_spoiler?': type('boolean').describe('The review contains spoiler'),
  'is_preliminary?': type('boolean').describe('The review was made before the entry was completed'),
}).configure({ ref: 'manga_review' })

export type MangaReview = typeof MangaReviewSchema.infer

export const ReviewsCollectionSchema = type({
  'data?': type(type(AnimeReviewSchema).or(MangaReviewSchema)).array(),
})
  .describe('Anime & Manga Reviews Resource')
  .configure({ ref: 'reviews_collection' })

export type ReviewsCollection = typeof ReviewsCollectionSchema.infer

export const UserMetaSchema = type({
  'username?': type('string').describe('MyAnimeList Username'),
  'url?': type('string').describe('MyAnimeList Profile URL'),
  'images?': UserImagesSchema,
}).configure({ ref: 'user_meta' })

export type UserMeta = typeof UserMetaSchema.infer

export const UserFriendsSchema = type(
  type({
    'data?': type(
      type(type({ 'user?': UserMetaSchema })).and(
        type({
          'last_online?': type('string').describe('Last Online Date ISO8601 format'),
          'friends_since?': type('string').describe('Friends Since Date ISO8601 format'),
        }),
      ),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('User Friends')
  .configure({ ref: 'user_friends' })

export type UserFriends = typeof UserFriendsSchema.infer

export const UserClubsSchema = type(
  type({
    'data?': type(
      type({
        'mal_id?': type('number.integer').describe('MyAnimeList ID'),
        'name?': type('string').describe('Club Name'),
        'url?': type('string').describe('Club URL'),
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('User Clubs')
  .configure({ ref: 'user_clubs' })

export type UserClubs = typeof UserClubsSchema.infer

export const AnimeMetaSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': AnimeImagesSchema,
  'title?': type('string').describe('Entry title'),
}).configure({ ref: 'anime_meta' })

export type AnimeMeta = typeof AnimeMetaSchema.infer

export const WatchEpisodesSchema = type(
  type({
    'data?': type(
      type({
        'entry?': AnimeMetaSchema,
        'episodes?': type(
          type({
            'mal_id?': type('string').describe('MyAnimeList ID'),
            'url?': type('string').describe('MyAnimeList URL'),
            'title?': type('string').describe('Episode Title'),
            'premium?': type('boolean').describe('For MyAnimeList Premium Users'),
          }),
        )
          .array()
          .describe('Recent Episodes (max 2 listed)'),
        'region_locked?': type('boolean').describe('Region Locked Episode'),
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('Watch Episodes')
  .configure({ ref: 'watch_episodes' })

export type WatchEpisodes = typeof WatchEpisodesSchema.infer

export const TrailerImagesSchema = type({
  'images?': type({
    'image_url?': type('string | null').describe('Default Image Size URL (120x90)'),
    'small_image_url?': type('string | null').describe('Small Image Size URL (640x480)'),
    'medium_image_url?': type('string | null').describe('Medium Image Size URL (320x180)'),
    'large_image_url?': type('string | null').describe('Large Image Size URL (480x360)'),
    'maximum_image_url?': type('string | null').describe('Maximum Image Size URL (1280x720)'),
  }),
})
  .describe('Youtube Images')
  .configure({ ref: 'trailer_images' })

export type TrailerImages = typeof TrailerImagesSchema.infer

export const TrailerSchema = type(TrailerBaseSchema)
  .and(TrailerImagesSchema)
  .describe('Youtube Details')
  .configure({ ref: 'trailer' })

export type Trailer = typeof TrailerSchema.infer

export const WatchPromosSchema = type(PaginationSchema)
  .and(
    type({
      'data?': type(
        type({
          'title?': type('string').describe('Promo Title'),
          'entry?': AnimeMetaSchema,
          'trailer?': TrailerSchema,
        }),
      ).array(),
    }),
  )
  .describe('Watch Promos')
  .configure({ ref: 'watch_promos' })

export type WatchPromos = typeof WatchPromosSchema.infer

export const AnimeCharactersSchema = type({
  'data?': type(
    type({
      'character?': type({
        'mal_id?': type('number.integer').describe('MyAnimeList ID'),
        'url?': type('string').describe('MyAnimeList URL'),
        'images?': CharacterImagesSchema,
        'name?': type('string').describe('Character Name'),
      }).describe('Character details'),
      'role?': type('string').describe("Character's Role"),
      'voice_actors?': type(
        type({
          'person?': type({
            'mal_id?': 'number.integer',
            'url?': 'string',
            'images?': PeopleImagesSchema,
            'name?': 'string',
          }),
          'language?': 'string',
        }),
      ).array(),
    }),
  ).array(),
})
  .describe('Anime Characters Resource')
  .configure({ ref: 'anime_characters' })

export type AnimeCharacters = typeof AnimeCharactersSchema.infer

export const AnimeSearchSchema = type(type({ 'data?': type(AnimeSchema).array() }))
  .and(PaginationPlusSchema)
  .describe('Anime Collection Resource')
  .configure({ ref: 'anime_search' })

export type AnimeSearch = typeof AnimeSearchSchema.infer

export const AnimeEpisodeSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'title?': type('string').describe('Title'),
  'title_japanese?': type('string | null').describe('Title Japanese'),
  'title_romanji?': type('string | null').describe('title_romanji'),
  'duration?': type('number.integer | null').describe('Episode duration in seconds'),
  'aired?': type('string | null').describe('Aired Date ISO8601'),
  'filler?': type('boolean').describe('Filler episode'),
  'recap?': type('boolean').describe('Recap episode'),
  'synopsis?': type('string | null').describe('Episode Synopsis'),
})
  .describe('Anime Episode Resource')
  .configure({ ref: 'anime_episode' })

export type AnimeEpisode = typeof AnimeEpisodeSchema.infer

export const AnimeFullSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': AnimeImagesSchema,
  'trailer?': TrailerBaseSchema,
  'approved?': type('boolean').describe('Whether the entry is pending approval on MAL or not'),
  'titles?': type(TitleSchema).array().describe('All titles'),
  'title?': type('string').describe('Title'),
  'title_english?': type('string | null').describe('English Title'),
  'title_japanese?': type('string | null').describe('Japanese Title'),
  'title_synonyms?': type('string[]').describe('Other Titles'),
  'type?': type(AnimeTypesSchema).or('null'),
  'source?': type('string | null').describe('Original Material/Source adapted from'),
  'episodes?': type('number.integer | null').describe('Episode count'),
  'status?': type("'Finished Airing' | 'Currently Airing' | 'Not yet aired' | null").describe(
    'Airing status',
  ),
  'airing?': type('boolean').describe('Airing boolean'),
  'aired?': DaterangeSchema,
  'duration?': type('string | null').describe('Parsed raw duration'),
  'rating?': type(
    "'G - All Ages' | 'PG - Children' | 'PG-13 - Teens 13 or older' | 'R - 17+ (violence & profanity)' | 'R+ - Mild Nudity' | 'Rx - Hentai' | null",
  ).describe('Anime audience rating'),
  'score?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('Score'),
  'scored_by?': type('number.integer | null').describe('Number of users'),
  'rank?': type('number.integer | null').describe('Ranking'),
  'popularity?': type('number.integer | null').describe('Popularity'),
  'members?': type('number.integer | null').describe(
    'Number of users who have added this entry to their list',
  ),
  'favorites?': type('number.integer | null').describe(
    'Number of users who have favorited this entry',
  ),
  'synopsis?': type('string | null').describe('Synopsis'),
  'background?': type('string | null').describe('Background'),
  'season?': type("'summer' | 'winter' | 'spring' | 'fall' | null").describe('Season'),
  'year?': type('number.integer | null').describe('Year'),
  'broadcast?': BroadcastSchema,
  'producers?': type(MalUrlSchema).array(),
  'licensors?': type(MalUrlSchema).array(),
  'studios?': type(MalUrlSchema).array(),
  'genres?': type(MalUrlSchema).array(),
  'explicit_genres?': type(MalUrlSchema).array(),
  'themes?': type(MalUrlSchema).array(),
  'demographics?': type(MalUrlSchema).array(),
  'relations?': type(
    type({
      'relation?': type('string').describe('Relation type'),
      'entry?': type(MalUrlSchema).array(),
    }),
  ).array(),
  'theme?': type({ 'openings?': 'string[]', 'endings?': 'string[]' }),
  'external?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
  'streaming?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
})
  .describe('Full anime Resource')
  .configure({ ref: 'anime_full' })

export type AnimeFull = typeof AnimeFullSchema.infer

export const AnimeRelationsSchema = type({
  'data?': type(
    type({
      'relation?': type('string').describe('Relation type'),
      'entry?': type(MalUrlSchema).array(),
    }),
  ).array(),
})
  .describe('Anime Relations')
  .configure({ ref: 'anime_relations' })

export type AnimeRelations = typeof AnimeRelationsSchema.infer

export const AnimeStaffSchema = type({
  'data?': type(
    type({
      'person?': type({
        'mal_id?': type('number.integer').describe('MyAnimeList ID'),
        'url?': type('string').describe('MyAnimeList URL'),
        'images?': PeopleImagesSchema,
        'name?': type('string').describe('Name'),
      }).describe('Person details'),
      'positions?': type('string[]').describe('Staff Positions'),
    }),
  ).array(),
})
  .describe('Anime Staff Resource')
  .configure({ ref: 'anime_staff' })

export type AnimeStaff = typeof AnimeStaffSchema.infer

export const AnimeStatisticsSchema = type({
  'data?': type({
    'watching?': type('number.integer').describe('Number of users watching the resource'),
    'completed?': type('number.integer').describe(
      'Number of users who have completed the resource',
    ),
    'on_hold?': type('number.integer').describe(
      'Number of users who have put the resource on hold',
    ),
    'dropped?': type('number.integer').describe('Number of users who have dropped the resource'),
    'plan_to_watch?': type('number.integer').describe(
      'Number of users who have planned to watch the resource',
    ),
    'total?': type('number.integer').describe(
      'Total number of users who have the resource added to their lists',
    ),
    'scores?': type(
      type({
        'score?': type('number.integer').describe('Scoring value'),
        'votes?': type('number.integer').describe('Number of votes for this score'),
        'percentage?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Percentage of votes for this score'),
      }),
    ).array(),
  }),
})
  .describe('Anime Statistics Resource')
  .configure({ ref: 'anime_statistics' })

export type AnimeStatistics = typeof AnimeStatisticsSchema.infer

export const AnimeThemesSchema = type({
  'data?': type({ 'openings?': 'string[]', 'endings?': 'string[]' }),
})
  .describe('Anime Opening and Ending Themes')
  .configure({ ref: 'anime_themes' })

export type AnimeThemes = typeof AnimeThemesSchema.infer

export const AnimeVideosSchema = type({
  'data?': type({
    'promo?': type(
      type({ 'title?': type('string').describe('Title'), 'trailer?': TrailerSchema }),
    ).array(),
    'episodes?': type(
      type({
        'mal_id?': type('number.integer').describe('MyAnimeList ID'),
        'url?': type('string').describe('MyAnimeList URL'),
        'title?': type('string').describe('Title'),
        'episode?': type('string').describe('Episode'),
        'images?': CommonImagesSchema,
      }),
    ).array(),
    'music_videos?': type(
      type({
        'title?': type('string').describe('Title'),
        'video?': TrailerSchema,
        'meta?': type({ 'title?': 'string | null', 'author?': 'string | null' }),
      }),
    ).array(),
  }),
})
  .describe('Anime Videos Resource')
  .configure({ ref: 'anime_videos' })

export type AnimeVideos = typeof AnimeVideosSchema.infer

export const CharacterAnimeSchema = type({
  'data?': type(
    type({ 'role?': type('string').describe("Character's Role"), 'anime?': AnimeMetaSchema }),
  ).array(),
})
  .describe('Character casted in anime')
  .configure({ ref: 'character_anime' })

export type CharacterAnime = typeof CharacterAnimeSchema.infer

export const CharactersSearchSchema = type(type({ 'data?': type(CharacterSchema).array() }))
  .and(PaginationPlusSchema)
  .describe('Characters Search Resource')
  .configure({ ref: 'characters_search' })

export type CharactersSearch = typeof CharactersSearchSchema.infer

export const MangaMetaSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': MangaImagesSchema,
  'title?': type('string').describe('Entry title'),
}).configure({ ref: 'manga_meta' })

export type MangaMeta = typeof MangaMetaSchema.infer

export const PersonMetaSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': PeopleImagesSchema,
  'name?': type('string').describe('Entry name'),
}).configure({ ref: 'person_meta' })

export type PersonMeta = typeof PersonMetaSchema.infer

export const CharacterFullSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': CharacterImagesSchema,
  'name?': type('string').describe('Name'),
  'name_kanji?': type('string | null').describe('Name'),
  'nicknames?': type('string[]').describe('Other Names'),
  'favorites?': type('number.integer').describe('Number of users who have favorited this entry'),
  'about?': type('string | null').describe('Biography'),
  'anime?': type(
    type({ 'role?': type('string').describe("Character's Role"), 'anime?': AnimeMetaSchema }),
  ).array(),
  'manga?': type(
    type({ 'role?': type('string').describe("Character's Role"), 'manga?': MangaMetaSchema }),
  ).array(),
  'voices?': type(
    type({ 'language?': type('string').describe("Character's Role"), 'person?': PersonMetaSchema }),
  ).array(),
})
  .describe('Character Resource')
  .configure({ ref: 'character_full' })

export type CharacterFull = typeof CharacterFullSchema.infer

export const CharacterMangaSchema = type({
  'data?': type(
    type({ 'role?': type('string').describe("Character's Role"), 'manga?': MangaMetaSchema }),
  ).array(),
})
  .describe('Character casted in manga')
  .configure({ ref: 'character_manga' })

export type CharacterManga = typeof CharacterMangaSchema.infer

export const CharacterVoiceActorsSchema = type({
  'data?': type(
    type({ 'language?': type('string').describe("Character's Role"), 'person?': PersonMetaSchema }),
  ).array(),
})
  .describe('Character voice actors')
  .configure({ ref: 'character_voice_actors' })

export type CharacterVoiceActors = typeof CharacterVoiceActorsSchema.infer

export const ClubSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'name?': type('string').describe('Club name'),
  'url?': type('string').describe('Club URL'),
  'images?': CommonImagesSchema,
  'members?': type('number.integer').describe('Number of club members'),
  'category?': type(
    "'actors & artists' | 'anime' | 'characters' | 'cities & neighborhoods' | 'companies' | 'conventions' | 'games' | 'japan' | 'manga' | 'music' | 'others' | 'schools'",
  ).describe('Club Category'),
  'created?': type('string').describe('Date Created ISO8601'),
  'access?': type("'public' | 'private' | 'secret'").describe('Club access'),
})
  .describe('Club Resource')
  .configure({ ref: 'club' })

export type Club = typeof ClubSchema.infer

export const ClubsSearchSchema = type(type({ 'data?': type(ClubSchema).array() }))
  .and(PaginationSchema)
  .describe('Clubs Search Resource')
  .configure({ ref: 'clubs_search' })

export type ClubsSearch = typeof ClubsSearchSchema.infer

export const ClubRelationsSchema = type({
  'data?': type({
    'anime?': type(MalUrlSchema).array(),
    'manga?': type(MalUrlSchema).array(),
    'characters?': type(MalUrlSchema).array(),
  }),
})
  .describe('Club Relations')
  .configure({ ref: 'club_relations' })

export type ClubRelations = typeof ClubRelationsSchema.infer

export const ClubStaffSchema = type({
  'data?': type(
    type({
      'url?': type('string').describe('User URL'),
      'username?': type('string').describe("User's username"),
    }),
  ).array(),
})
  .describe('Club Staff Resource')
  .configure({ ref: 'club_staff' })

export type ClubStaff = typeof ClubStaffSchema.infer

export const MalUrl2Schema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'type?': type('string').describe('Type of resource'),
  'title?': type('string').describe('Resource Name/Title'),
  'url?': type('string').describe('MyAnimeList URL'),
})
  .describe('Parsed URL Data')
  .configure({ ref: 'mal_url_2' })

export type MalUrl2 = typeof MalUrl2Schema.infer

export const EntryMetaSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'image_url?': type('string').describe('Image URL'),
  'name?': type('string').describe('Entry Name/Title'),
})
  .describe('Entry Meta data')
  .configure({ ref: 'entry_meta' })

export type EntryMeta = typeof EntryMetaSchema.infer

export const RelationSchema = type({
  'relation?': type('string').describe('Relation type'),
  'entry?': type(MalUrlSchema).array().describe('Related entries'),
})
  .describe('Related resources')
  .configure({ ref: 'relation' })

export type Relation = typeof RelationSchema.infer

export const UserByIdSchema = type({
  'url?': type('string').describe('MyAnimeList URL'),
  'username?': type('string').describe('MyAnimeList Username'),
})
  .describe('User Meta By ID')
  .configure({ ref: 'user_by_id' })

export type UserById = typeof UserByIdSchema.infer

export const CharacterMetaSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': CharacterImagesSchema,
  'name?': type('string').describe('Entry name'),
}).configure({ ref: 'character_meta' })

export type CharacterMeta = typeof CharacterMetaSchema.infer

export const ExternalLinksSchema = type({
  'data?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
})
  .describe('External links')
  .configure({ ref: 'external_links' })

export type ExternalLinks = typeof ExternalLinksSchema.infer

export const ForumSchema = type({
  'data?': type(
    type({
      'mal_id?': type('number.integer').describe('MyAnimeList ID'),
      'url?': type('string').describe('MyAnimeList URL'),
      'title?': type('string').describe('Title'),
      'date?': type('string').describe('Post Date ISO8601'),
      'author_username?': type('string').describe('Author MyAnimeList Username'),
      'author_url?': type('string').describe('Author Profile URL'),
      'comments?': type('number.integer').describe('Comment count'),
      'last_comment?': type({
        'url?': type('string').describe('Last comment URL'),
        'author_username?': type('string').describe('Author MyAnimeList Username'),
        'author_url?': type('string').describe('Author Profile URL'),
        'date?': type('string | null').describe('Last comment date posted ISO8601'),
      }).describe('Last comment details'),
    }),
  ).array(),
})
  .describe('Forum Resource')
  .configure({ ref: 'forum' })

export type Forum = typeof ForumSchema.infer

export const GenreSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'name?': type('string').describe('Genre Name'),
  'url?': type('string').describe('MyAnimeList URL'),
  'count?': type('number.integer').describe("Genre's entry count"),
})
  .describe('Genre Resource')
  .configure({ ref: 'genre' })

export type Genre = typeof GenreSchema.infer

export const GenresSchema = type({ 'data?': type(GenreSchema).array() })
  .describe('Genres Collection Resource')
  .configure({ ref: 'genres' })

export type Genres = typeof GenresSchema.infer

export const MagazineSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'name?': type('string').describe('Magazine Name'),
  'url?': type('string').describe('MyAnimeList URL'),
  'count?': type('number.integer').describe("Magazine's manga count"),
})
  .describe('Magazine Resource')
  .configure({ ref: 'magazine' })

export type Magazine = typeof MagazineSchema.infer

export const MagazinesSchema = type(type({ 'data?': type(MagazineSchema).array() }))
  .and(PaginationSchema)
  .describe('Magazine Collection Resource')
  .configure({ ref: 'magazines' })

export type Magazines = typeof MagazinesSchema.infer

export const MangaCharactersSchema = type({
  'data?': type(
    type({
      'character?': CharacterMetaSchema,
      'role?': type('string').describe("Character's Role"),
    }),
  ).array(),
})
  .describe('Manga Characters Resource')
  .configure({ ref: 'manga_characters' })

export type MangaCharacters = typeof MangaCharactersSchema.infer

export const MangaSearchSchema = type(type({ 'data?': type(MangaSchema).array() }))
  .and(PaginationPlusSchema)
  .describe('Manga Search Resource')
  .configure({ ref: 'manga_search' })

export type MangaSearch = typeof MangaSearchSchema.infer

export const MangaFullSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': MangaImagesSchema,
  'approved?': type('boolean').describe('Whether the entry is pending approval on MAL or not'),
  'titles?': type(TitleSchema).array().describe('All Titles'),
  'title?': type('string').describe('Title'),
  'title_english?': type('string | null').describe('English Title'),
  'title_japanese?': type('string | null').describe('Japanese Title'),
  'title_synonyms?': type('string[]').describe('Other Titles'),
  'type?': type(
    "'Manga' | 'Novel' | 'Light Novel' | 'One-shot' | 'Doujinshi' | 'Manhua' | 'Manhwa' | 'OEL' | null",
  ).describe('Manga Type'),
  'chapters?': type('number.integer | null').describe('Chapter count'),
  'volumes?': type('number.integer | null').describe('Volume count'),
  'status?': type(
    "'Finished' | 'Publishing' | 'On Hiatus' | 'Discontinued' | 'Not yet published'",
  ).describe('Publishing status'),
  'publishing?': type('boolean').describe('Publishing boolean'),
  'published?': DaterangeSchema,
  'score?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('Score'),
  'scored_by?': type('number.integer | null').describe('Number of users'),
  'rank?': type('number.integer | null').describe('Ranking'),
  'popularity?': type('number.integer | null').describe('Popularity'),
  'members?': type('number.integer | null').describe(
    'Number of users who have added this entry to their list',
  ),
  'favorites?': type('number.integer | null').describe(
    'Number of users who have favorited this entry',
  ),
  'synopsis?': type('string | null').describe('Synopsis'),
  'background?': type('string | null').describe('Background'),
  'authors?': type(MalUrlSchema).array(),
  'serializations?': type(MalUrlSchema).array(),
  'genres?': type(MalUrlSchema).array(),
  'explicit_genres?': type(MalUrlSchema).array(),
  'themes?': type(MalUrlSchema).array(),
  'demographics?': type(MalUrlSchema).array(),
  'relations?': type(
    type({
      'relation?': type('string').describe('Relation type'),
      'entry?': type(MalUrlSchema).array(),
    }),
  ).array(),
  'external?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
})
  .describe('Manga Resource')
  .configure({ ref: 'manga_full' })

export type MangaFull = typeof MangaFullSchema.infer

export const MangaStatisticsSchema = type({
  'data?': type({
    'reading?': type('number.integer').describe('Number of users reading the resource'),
    'completed?': type('number.integer').describe(
      'Number of users who have completed the resource',
    ),
    'on_hold?': type('number.integer').describe(
      'Number of users who have put the resource on hold',
    ),
    'dropped?': type('number.integer').describe('Number of users who have dropped the resource'),
    'plan_to_read?': type('number.integer').describe(
      'Number of users who have planned to read the resource',
    ),
    'total?': type('number.integer').describe(
      'Total number of users who have the resource added to their lists',
    ),
    'scores?': type(
      type({
        'score?': type('number.integer').describe('Scoring value'),
        'votes?': type('number.integer').describe('Number of votes for this score'),
        'percentage?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Percentage of votes for this score'),
      }),
    ).array(),
  }),
})
  .describe('Manga Statistics Resource')
  .configure({ ref: 'manga_statistics' })

export type MangaStatistics = typeof MangaStatisticsSchema.infer

export const MoreinfoSchema = type({
  'data?': type({
    'moreinfo?': type('string | null').describe('Additional information on the entry'),
  }),
})
  .describe('More Info Resource')
  .configure({ ref: 'moreinfo' })

export type Moreinfo = typeof MoreinfoSchema.infer

export const PersonAnimeSchema = type({
  'data?': type(
    type({ 'position?': type('string').describe("Person's position"), 'anime?': AnimeMetaSchema }),
  ).array(),
})
  .describe('Person anime staff positions')
  .configure({ ref: 'person_anime' })

export type PersonAnime = typeof PersonAnimeSchema.infer

export const PeopleSearchSchema = type(type({ 'data?': type(PersonSchema).array() }))
  .and(PaginationPlusSchema)
  .describe('People Search')
  .configure({ ref: 'people_search' })

export type PeopleSearch = typeof PeopleSearchSchema.infer

export const PersonFullSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'website_url?': type('string | null').describe("Person's website URL"),
  'images?': PeopleImagesSchema,
  'name?': type('string').describe('Name'),
  'given_name?': type('string | null').describe('Given Name'),
  'family_name?': type('string | null').describe('Family Name'),
  'alternate_names?': type('string[]').describe('Other Names'),
  'birthday?': type('string | null').describe('Birthday Date ISO8601'),
  'favorites?': type('number.integer').describe('Number of users who have favorited this entry'),
  'about?': type('string | null').describe('Biography'),
  'anime?': type(
    type({ 'position?': type('string').describe("Person's position"), 'anime?': AnimeMetaSchema }),
  ).array(),
  'manga?': type(
    type({ 'position?': type('string').describe("Person's position"), 'manga?': MangaMetaSchema }),
  ).array(),
  'voices?': type(
    type({
      'role?': type('string').describe("Person's Character's role in the anime"),
      'anime?': AnimeMetaSchema,
      'character?': CharacterMetaSchema,
    }),
  ).array(),
})
  .describe('Person Resource')
  .configure({ ref: 'person_full' })

export type PersonFull = typeof PersonFullSchema.infer

export const PersonMangaSchema = type({
  'data?': type(
    type({ 'position?': type('string').describe("Person's position"), 'manga?': MangaMetaSchema }),
  ).array(),
})
  .describe("Person's mangaography")
  .configure({ ref: 'person_manga' })

export type PersonManga = typeof PersonMangaSchema.infer

export const PersonVoiceActingRolesSchema = type({
  'data?': type(
    type({
      'role?': type('string').describe("Person's Character's role in the anime"),
      'anime?': AnimeMetaSchema,
      'character?': CharacterMetaSchema,
    }),
  ).array(),
})
  .describe("Person's voice acting roles")
  .configure({ ref: 'person_voice_acting_roles' })

export type PersonVoiceActingRoles = typeof PersonVoiceActingRolesSchema.infer

export const PicturesSchema = type({
  'data?': type(type({ 'images?': AnimeImagesSchema })).array(),
})
  .describe('Pictures Resource')
  .configure({ ref: 'pictures' })

export type Pictures = typeof PicturesSchema.infer

export const PicturesVariantsSchema = type({
  'data?': type(type({ 'images?': CommonImagesSchema })).array(),
})
  .describe('Pictures Resource')
  .configure({ ref: 'pictures_variants' })

export type PicturesVariants = typeof PicturesVariantsSchema.infer

export const ProducerSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'titles?': type(TitleSchema).array().describe('All titles'),
  'images?': CommonImagesSchema,
  'favorites?': type('number.integer').describe("Producers's member favorites count"),
  'count?': type('number.integer').describe("Producers's anime count"),
  'established?': type('string | null').describe('Established Date ISO8601'),
  'about?': type('string | null').describe('About the Producer'),
})
  .describe('Producers Resource')
  .configure({ ref: 'producer' })

export type Producer = typeof ProducerSchema.infer

export const ProducersSchema = type(type({ 'data?': type(ProducerSchema).array() }))
  .and(PaginationSchema)
  .describe('Producers Collection Resource')
  .configure({ ref: 'producers' })

export type Producers = typeof ProducersSchema.infer

export const ProducerFullSchema = type({
  'mal_id?': type('number.integer').describe('MyAnimeList ID'),
  'url?': type('string').describe('MyAnimeList URL'),
  'titles?': type(TitleSchema).array().describe('All titles'),
  'images?': CommonImagesSchema,
  'favorites?': type('number.integer').describe("Producers's member favorites count"),
  'count?': type('number.integer').describe("Producers's anime count"),
  'established?': type('string | null').describe('Established Date ISO8601'),
  'about?': type('string | null').describe('About the Producer'),
  'external?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
})
  .describe('Producers Resource')
  .configure({ ref: 'producer_full' })

export type ProducerFull = typeof ProducerFullSchema.infer

export const UserAboutSchema = type({
  'data?': type(
    type({
      'about?': type('string | null').describe(
        'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
      ),
    }),
  ).array(),
}).configure({ ref: 'user_about' })

export type UserAbout = typeof UserAboutSchema.infer

export const UserFavoritesSchema = type({
  'anime?': type(
    type(type({ 'type?': 'string', 'start_year?': 'number.integer' })).and(AnimeMetaSchema),
  )
    .array()
    .describe('Favorite Anime'),
  'manga?': type(
    type(type({ 'type?': 'string', 'start_year?': 'number.integer' })).and(MangaMetaSchema),
  )
    .array()
    .describe('Favorite Manga'),
  'characters?': type(type(CharacterMetaSchema).and(MalUrl2Schema))
    .array()
    .describe('Favorite Characters'),
  'people?': type(CharacterMetaSchema).array().describe('Favorite People'),
}).configure({ ref: 'user_favorites' })

export type UserFavorites = typeof UserFavoritesSchema.infer

export const UserProfileFullSchema = type({
  'mal_id?': type('number.integer | null').describe('MyAnimeList ID'),
  'username?': type('string').describe('MyAnimeList Username'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': UserImagesSchema,
  'last_online?': type('string | null').describe('Last Online Date ISO8601'),
  'gender?': type('string | null').describe('User Gender'),
  'birthday?': type('string | null').describe('Birthday Date ISO8601'),
  'location?': type('string | null').describe('Location'),
  'joined?': type('string | null').describe('Joined Date ISO8601'),
  'statistics?': type({
    'anime?': type({
      'days_watched?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Number of days spent watching Anime'),
      'mean_score?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Mean Score'),
      'watching?': type('number.integer').describe('Anime Watching'),
      'completed?': type('number.integer').describe('Anime Completed'),
      'on_hold?': type('number.integer').describe('Anime On-Hold'),
      'dropped?': type('number.integer').describe('Anime Dropped'),
      'plan_to_watch?': type('number.integer').describe('Anime Planned to Watch'),
      'total_entries?': type('number.integer').describe('Total Anime entries on User list'),
      'rewatched?': type('number.integer').describe('Anime re-watched'),
      'episodes_watched?': type('number.integer').describe('Number of Anime Episodes Watched'),
    }).describe('Anime Statistics'),
    'manga?': type({
      'days_read?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Number of days spent reading Manga'),
      'mean_score?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Mean Score'),
      'reading?': type('number.integer').describe('Manga Reading'),
      'completed?': type('number.integer').describe('Manga Completed'),
      'on_hold?': type('number.integer').describe('Manga On-Hold'),
      'dropped?': type('number.integer').describe('Manga Dropped'),
      'plan_to_read?': type('number.integer').describe('Manga Planned to Read'),
      'total_entries?': type('number.integer').describe('Total Manga entries on User list'),
      'reread?': type('number.integer').describe('Manga re-read'),
      'chapters_read?': type('number.integer').describe('Number of Manga Chapters Read'),
      'volumes_read?': type('number.integer').describe('Number of Manga Volumes Read'),
    }).describe('Manga Statistics'),
  }),
  'external?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
})
  .describe('Transform the resource into an array.')
  .configure({ ref: 'user_profile_full' })

export type UserProfileFull = typeof UserProfileFullSchema.infer

export const HistorySchema = type({
  'entry?': MalUrlSchema,
  'increment?': type('number.integer').describe('Number of episodes/chapters watched/read'),
  'date?': type('string').describe('Date ISO8601'),
})
  .describe('Transform the resource into an array.')
  .configure({ ref: 'history' })

export type History = typeof HistorySchema.infer

export const UserHistorySchema = type({ 'data?': type(HistorySchema).array() }).configure({
  ref: 'user_history',
})

export type UserHistory = typeof UserHistorySchema.infer

export const UserUpdatesSchema = type({
  'data?': type({
    'anime?': type(
      type(type({ 'entry?': AnimeMetaSchema })).and(
        type({
          'score?': 'number.integer | null',
          'status?': 'string',
          'episodes_seen?': 'number.integer | null',
          'episodes_total?': 'number.integer | null',
          'date?': type('string').describe('ISO8601 format'),
        }),
      ),
    )
      .array()
      .describe('Last updated Anime'),
    'manga?': type(
      type(type({ 'entry?': MangaMetaSchema })).and(
        type({
          'score?': 'number.integer | null',
          'status?': 'string',
          'chapters_read?': 'number.integer | null',
          'chapters_total?': 'number.integer | null',
          'volumes_read?': 'number.integer | null',
          'volumes_total?': 'number.integer | null',
          'date?': type('string').describe('ISO8601 format'),
        }),
      ),
    )
      .array()
      .describe('Last updated Manga'),
  }),
}).configure({ ref: 'user_updates' })

export type UserUpdates = typeof UserUpdatesSchema.infer

export const UserProfileSchema = type({
  'mal_id?': type('number.integer | null').describe('MyAnimeList ID'),
  'username?': type('string').describe('MyAnimeList Username'),
  'url?': type('string').describe('MyAnimeList URL'),
  'images?': UserImagesSchema,
  'last_online?': type('string | null').describe('Last Online Date ISO8601'),
  'gender?': type('string | null').describe('User Gender'),
  'birthday?': type('string | null').describe('Birthday Date ISO8601'),
  'location?': type('string | null').describe('Location'),
  'joined?': type('string | null').describe('Joined Date ISO8601'),
}).configure({ ref: 'user_profile' })

export type UserProfile = typeof UserProfileSchema.infer

export const UsersTempSchema = type({
  'data?': type(
    type({
      'mal_id?': type('number.integer').describe('MyAnimeList ID'),
      'username?': type('string').describe('MyAnimeList Username'),
      'url?': type('string').describe('MyAnimeList URL'),
      'images?': type({
        'jpg?': type({ 'image_url?': type('string').describe('Image URL JPG (225x335)') }).describe(
          'Available images in JPG',
        ),
        'webp?': type({
          'image_url?': type('string').describe('Image URL WEBP (225x335)'),
        }).describe('Available images in WEBP'),
      }).describe('Images'),
      'last_online?': type('string').describe('Last Online Date ISO8601'),
      'gender?': type('string').describe('User Gender'),
      'birthday?': type('string').describe('Birthday Date ISO8601'),
      'location?': type('string').describe('Location'),
      'joined?': type('string').describe('Joined Date ISO8601'),
      'anime_stats?': type({
        'days_watched?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Number of days spent watching Anime'),
        'mean_score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Mean Score'),
        'watching?': type('number.integer').describe('Anime Watching'),
        'completed?': type('number.integer').describe('Anime Completed'),
        'on_hold?': type('number.integer').describe('Anime On-Hold'),
        'dropped?': type('number.integer').describe('Anime Dropped'),
        'plan_to_watch?': type('number.integer').describe('Anime Planned to Watch'),
        'total_entries?': type('number.integer').describe('Total Anime entries on User list'),
        'rewatched?': type('number.integer').describe('Anime re-watched'),
        'episodes_watched?': type('number.integer').describe('Number of Anime Episodes Watched'),
      }).describe('Anime Stats'),
      'manga_stats?': type({
        'days_read?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Number of days spent reading Manga'),
        'mean_score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Mean Score'),
        'reading?': type('number.integer').describe('Manga Reading'),
        'completed?': type('number.integer').describe('Manga Completed'),
        'on_hold?': type('number.integer').describe('Manga On-Hold'),
        'dropped?': type('number.integer').describe('Manga Dropped'),
        'plan_to_read?': type('number.integer').describe('Manga Planned to Read'),
        'total_entries?': type('number.integer').describe('Total Manga entries on User list'),
        'reread?': type('number.integer').describe('Manga re-read'),
        'chapters_read?': type('number.integer').describe('Number of Manga Chapters Read'),
        'volumes_read?': type('number.integer').describe('Number of Manga Volumes Read'),
      }).describe('Manga Stats'),
      'favorites?': type({
        'anime?': type(EntryMetaSchema).array().describe('Favorite Anime'),
        'manga?': type(EntryMetaSchema).array().describe('Favorite Manga'),
        'characters?': type(EntryMetaSchema).array().describe('Favorite Characters'),
        'people?': type(EntryMetaSchema).array().describe('Favorite People'),
      }).describe('Favorite entries'),
      'about?': type('string').describe(
        'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
      ),
    }),
  ).array(),
})
  .describe('Transform the resource into an array.')
  .configure({ ref: 'users_temp' })

export type UsersTemp = typeof UsersTempSchema.infer

export const UserStatisticsSchema = type({
  'data?': type({
    'anime?': type({
      'days_watched?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Number of days spent watching Anime'),
      'mean_score?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Mean Score'),
      'watching?': type('number.integer').describe('Anime Watching'),
      'completed?': type('number.integer').describe('Anime Completed'),
      'on_hold?': type('number.integer').describe('Anime On-Hold'),
      'dropped?': type('number.integer').describe('Anime Dropped'),
      'plan_to_watch?': type('number.integer').describe('Anime Planned to Watch'),
      'total_entries?': type('number.integer').describe('Total Anime entries on User list'),
      'rewatched?': type('number.integer').describe('Anime re-watched'),
      'episodes_watched?': type('number.integer').describe('Number of Anime Episodes Watched'),
    }).describe('Anime Statistics'),
    'manga?': type({
      'days_read?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Number of days spent reading Manga'),
      'mean_score?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Mean Score'),
      'reading?': type('number.integer').describe('Manga Reading'),
      'completed?': type('number.integer').describe('Manga Completed'),
      'on_hold?': type('number.integer').describe('Manga On-Hold'),
      'dropped?': type('number.integer').describe('Manga Dropped'),
      'plan_to_read?': type('number.integer').describe('Manga Planned to Read'),
      'total_entries?': type('number.integer').describe('Total Manga entries on User list'),
      'reread?': type('number.integer').describe('Manga re-read'),
      'chapters_read?': type('number.integer').describe('Number of Manga Chapters Read'),
      'volumes_read?': type('number.integer').describe('Number of Manga Volumes Read'),
    }).describe('Manga Statistics'),
  }),
}).configure({ ref: 'user_statistics' })

export type UserStatistics = typeof UserStatisticsSchema.infer

export const RecommendationsSchema = type(
  type({
    'data?': type(
      type({
        'mal_id?': type('string').describe(
          "MAL IDs of recommendations is both of the MAL ID's with a `-` delimiter",
        ),
        'entry?': type(type(AnimeMetaSchema).or(MangaMetaSchema))
          .array()
          .describe('Array of 2 entries that are being recommended to each other'),
        'content?': type('string').describe('Recommendation context provided by the user'),
        'user?': UserByIdSchema,
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('Recommendations')
  .configure({ ref: 'recommendations' })

export type Recommendations = typeof RecommendationsSchema.infer

export const EntryRecommendationsSchema = type({
  'data?': type({
    'url?': type('string').describe('Recommendation MyAnimeList URL'),
    'votes?': type('number.integer').describe('Number of users who have recommended this entry'),
  }),
})
  .describe('Entry Recommendations Resource')
  .configure({ ref: 'entry_recommendations' })

export type EntryRecommendations = typeof EntryRecommendationsSchema.infer

export const AnimeReviewsSchema = type(
  type({ 'data?': type(type(type({ 'user?': UserMetaSchema })).and(AnimeReviewSchema)).array() }),
)
  .and(PaginationSchema)
  .describe('Anime Reviews Resource')
  .configure({ ref: 'anime_reviews' })

export type AnimeReviews = typeof AnimeReviewsSchema.infer

export const MangaReviewsSchema = type(
  type({ 'data?': type(type(type({ 'user?': UserMetaSchema })).and(MangaReviewSchema)).array() }),
)
  .and(PaginationSchema)
  .describe('Manga Reviews Resource')
  .configure({ ref: 'manga_reviews' })

export type MangaReviews = typeof MangaReviewsSchema.infer

export const StreamingLinksSchema = type({
  'data?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
})
  .describe('Streaming links')
  .configure({ ref: 'streaming_links' })

export type StreamingLinks = typeof StreamingLinksSchema.infer

export const AnimeUserupdatesSchema = type(
  type({
    'data?': type(
      type({
        'user?': UserMetaSchema,
        'score?': type('number.integer | null').describe('User Score'),
        'status?': type('string').describe('User list status'),
        'episodes_seen?': type('number.integer | null').describe('Number of episodes seen'),
        'episodes_total?': type('number.integer | null').describe('Total number of episodes'),
        'date?': type('string').describe('Last updated date ISO8601'),
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('Anime User Updates Resource')
  .configure({ ref: 'anime_userupdates' })

export type AnimeUserupdates = typeof AnimeUserupdatesSchema.infer

export const MangaUserupdatesSchema = type(
  type({
    'data?': type(
      type({
        'user?': UserMetaSchema,
        'score?': type('number.integer | null').describe('User Score'),
        'status?': type('string').describe('User list status'),
        'volumes_read?': type('number.integer').describe('Number of volumes read'),
        'volumes_total?': type('number.integer').describe('Total number of volumes'),
        'chapters_read?': type('number.integer').describe('Number of chapters read'),
        'chapters_total?': type('number.integer').describe('Total number of chapters'),
        'date?': type('string').describe('Last updated date ISO8601'),
      }),
    ).array(),
  }),
)
  .and(PaginationSchema)
  .describe('Manga User Updates Resource')
  .configure({ ref: 'manga_userupdates' })

export type MangaUserupdates = typeof MangaUserupdatesSchema.infer

export const ContinuingParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const KidsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const LimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PageParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PreliminaryParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const SfwParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const SpoilersParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const UnapprovedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)

export const _400Response = {
  description: 'Error: Bad request. When required parameters were not supplied.',
}
