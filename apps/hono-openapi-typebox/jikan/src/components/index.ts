import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const UserAnimeListStatusFilterSchema = Type.Union(
  [
    Type.Literal('all'),
    Type.Literal('watching'),
    Type.Literal('completed'),
    Type.Literal('onhold'),
    Type.Literal('dropped'),
    Type.Literal('plantowatch'),
  ],
  { ref: 'user_anime_list_status_filter', description: "User's anime list status filter options" },
)

export type UserAnimeListStatusFilter = Static<typeof UserAnimeListStatusFilterSchema>

export const AnimeSearchQueryOrderbySchema = Type.Union(
  [
    Type.Literal('mal_id'),
    Type.Literal('title'),
    Type.Literal('start_date'),
    Type.Literal('end_date'),
    Type.Literal('episodes'),
    Type.Literal('score'),
    Type.Literal('scored_by'),
    Type.Literal('rank'),
    Type.Literal('popularity'),
    Type.Literal('members'),
    Type.Literal('favorites'),
  ],
  { ref: 'anime_search_query_orderby', description: 'Available Anime order_by properties' },
)

export type AnimeSearchQueryOrderby = Static<typeof AnimeSearchQueryOrderbySchema>

export const AnimeSearchQueryRatingSchema = Type.Union(
  [
    Type.Literal('g'),
    Type.Literal('pg'),
    Type.Literal('pg13'),
    Type.Literal('r17'),
    Type.Literal('r'),
    Type.Literal('rx'),
  ],
  {
    ref: 'anime_search_query_rating',
    description:
      'Available Anime audience ratings<br><br><b>Ratings</b><br><ul><li>G - All Ages</li><li>PG - Children</li><li>PG-13 - Teens 13 or older</li><li>R - 17+ (violence & profanity)</li><li>R+ - Mild Nudity</li><li>Rx - Hentai</li></ul>',
  },
)

export type AnimeSearchQueryRating = Static<typeof AnimeSearchQueryRatingSchema>

export const AnimeSearchQueryStatusSchema = Type.Union(
  [Type.Literal('airing'), Type.Literal('complete'), Type.Literal('upcoming')],
  { ref: 'anime_search_query_status', description: 'Available Anime statuses' },
)

export type AnimeSearchQueryStatus = Static<typeof AnimeSearchQueryStatusSchema>

export const AnimeTypesSchema = Type.Union(
  [
    Type.Literal('TV'),
    Type.Literal('OVA'),
    Type.Literal('Movie'),
    Type.Literal('Special'),
    Type.Literal('ONA'),
    Type.Literal('Music'),
    Type.Literal('CM'),
    Type.Literal('PV'),
    Type.Literal('TV Special'),
  ],
  { ref: 'anime_types', description: 'Anime Type' },
)

export type AnimeTypes = Static<typeof AnimeTypesSchema>

export const AnimeSearchQueryTypeSchema = AnimeTypesSchema

export type AnimeSearchQueryType = Static<typeof AnimeSearchQueryTypeSchema>

export const CharactersSearchQueryOrderbySchema = Type.Union(
  [Type.Literal('mal_id'), Type.Literal('name'), Type.Literal('favorites')],
  {
    ref: 'characters_search_query_orderby',
    description: 'Available Character order_by properties',
  },
)

export type CharactersSearchQueryOrderby = Static<typeof CharactersSearchQueryOrderbySchema>

export const ClubSearchQueryCategorySchema = Type.Union(
  [
    Type.Literal('anime'),
    Type.Literal('manga'),
    Type.Literal('actors_and_artists'),
    Type.Literal('characters'),
    Type.Literal('cities_and_neighborhoods'),
    Type.Literal('companies'),
    Type.Literal('conventions'),
    Type.Literal('games'),
    Type.Literal('japan'),
    Type.Literal('music'),
    Type.Literal('other'),
    Type.Literal('schools'),
  ],
  { ref: 'club_search_query_category', description: 'Club Search Query Category' },
)

export type ClubSearchQueryCategory = Static<typeof ClubSearchQueryCategorySchema>

export const ClubSearchQueryOrderbySchema = Type.Union(
  [
    Type.Literal('mal_id'),
    Type.Literal('name'),
    Type.Literal('members_count'),
    Type.Literal('created'),
  ],
  { ref: 'club_search_query_orderby', description: 'Club Search Query OrderBy' },
)

export type ClubSearchQueryOrderby = Static<typeof ClubSearchQueryOrderbySchema>

export const ClubSearchQueryTypeSchema = Type.Union(
  [Type.Literal('public'), Type.Literal('private'), Type.Literal('secret')],
  { ref: 'club_search_query_type', description: 'Club Search Query Type' },
)

export type ClubSearchQueryType = Static<typeof ClubSearchQueryTypeSchema>

export const UsersSearchQueryGenderSchema = Type.Union(
  [Type.Literal('any'), Type.Literal('male'), Type.Literal('female'), Type.Literal('nonbinary')],
  { ref: 'users_search_query_gender', description: 'Users Search Query Gender.' },
)

export type UsersSearchQueryGender = Static<typeof UsersSearchQueryGenderSchema>

export const GenreQueryFilterSchema = Type.Union(
  [
    Type.Literal('genres'),
    Type.Literal('explicit_genres'),
    Type.Literal('themes'),
    Type.Literal('demographics'),
  ],
  { ref: 'genre_query_filter', description: 'Filter genres by type' },
)

export type GenreQueryFilter = Static<typeof GenreQueryFilterSchema>

export const MagazinesQueryOrderbySchema = Type.Union(
  [Type.Literal('mal_id'), Type.Literal('name'), Type.Literal('count')],
  { ref: 'magazines_query_orderby', description: 'Order by magazine data' },
)

export type MagazinesQueryOrderby = Static<typeof MagazinesQueryOrderbySchema>

export const UserMangaListStatusFilterSchema = Type.Union(
  [
    Type.Literal('all'),
    Type.Literal('reading'),
    Type.Literal('completed'),
    Type.Literal('onhold'),
    Type.Literal('dropped'),
    Type.Literal('plantoread'),
  ],
  { ref: 'user_manga_list_status_filter', description: "User's anime list status filter options" },
)

export type UserMangaListStatusFilter = Static<typeof UserMangaListStatusFilterSchema>

export const MangaSearchQueryOrderbySchema = Type.Union(
  [
    Type.Literal('mal_id'),
    Type.Literal('title'),
    Type.Literal('start_date'),
    Type.Literal('end_date'),
    Type.Literal('chapters'),
    Type.Literal('volumes'),
    Type.Literal('score'),
    Type.Literal('scored_by'),
    Type.Literal('rank'),
    Type.Literal('popularity'),
    Type.Literal('members'),
    Type.Literal('favorites'),
  ],
  { ref: 'manga_search_query_orderby', description: 'Available Manga order_by properties' },
)

export type MangaSearchQueryOrderby = Static<typeof MangaSearchQueryOrderbySchema>

export const MangaSearchQueryStatusSchema = Type.Union(
  [
    Type.Literal('publishing'),
    Type.Literal('complete'),
    Type.Literal('hiatus'),
    Type.Literal('discontinued'),
    Type.Literal('upcoming'),
  ],
  { ref: 'manga_search_query_status', description: 'Available Manga statuses' },
)

export type MangaSearchQueryStatus = Static<typeof MangaSearchQueryStatusSchema>

export const MangaSearchQueryTypeSchema = Type.Union(
  [
    Type.Literal('manga'),
    Type.Literal('novel'),
    Type.Literal('lightnovel'),
    Type.Literal('oneshot'),
    Type.Literal('doujin'),
    Type.Literal('manhwa'),
    Type.Literal('manhua'),
  ],
  { ref: 'manga_search_query_type', description: 'Available Manga types' },
)

export type MangaSearchQueryType = Static<typeof MangaSearchQueryTypeSchema>

export const PeopleSearchQueryOrderbySchema = Type.Union(
  [
    Type.Literal('mal_id'),
    Type.Literal('name'),
    Type.Literal('birthday'),
    Type.Literal('favorites'),
  ],
  { ref: 'people_search_query_orderby', description: 'Available People order_by properties' },
)

export type PeopleSearchQueryOrderby = Static<typeof PeopleSearchQueryOrderbySchema>

export const ProducersQueryOrderbySchema = Type.Union(
  [
    Type.Literal('mal_id'),
    Type.Literal('count'),
    Type.Literal('favorites'),
    Type.Literal('established'),
  ],
  { ref: 'producers_query_orderby', description: 'Producers Search Query Order By' },
)

export type ProducersQueryOrderby = Static<typeof ProducersQueryOrderbySchema>

export const SearchQuerySortSchema = Type.Union([Type.Literal('desc'), Type.Literal('asc')], {
  ref: 'search_query_sort',
  description: 'Search query sort direction',
})

export type SearchQuerySort = Static<typeof SearchQuerySortSchema>

export const TopAnimeFilterSchema = Type.Union(
  [
    Type.Literal('airing'),
    Type.Literal('upcoming'),
    Type.Literal('bypopularity'),
    Type.Literal('favorite'),
  ],
  { ref: 'top_anime_filter', description: 'Top items filter types' },
)

export type TopAnimeFilter = Static<typeof TopAnimeFilterSchema>

export const TopMangaFilterSchema = Type.Union(
  [
    Type.Literal('publishing'),
    Type.Literal('upcoming'),
    Type.Literal('bypopularity'),
    Type.Literal('favorite'),
  ],
  { ref: 'top_manga_filter', description: 'Top items filter types' },
)

export type TopMangaFilter = Static<typeof TopMangaFilterSchema>

export const TopReviewsTypeEnumSchema = Type.Union([Type.Literal('anime'), Type.Literal('manga')], {
  ref: 'top_reviews_type_enum',
  description: 'The type of reviews to filter by. Defaults to anime.',
})

export type TopReviewsTypeEnum = Static<typeof TopReviewsTypeEnumSchema>

export const PaginationSchema = Type.Object(
  {
    pagination: Type.Optional(
      Type.Object({
        last_visible_page: Type.Optional(Type.Integer()),
        has_next_page: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const AnimeEpisodesSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
            url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "MyAnimeList URL. This is the URL of the episode's video. If there is no video url, this will be null.",
                }),
                Type.Null(),
              ]),
            ),
            title: Type.Optional(Type.String({ description: 'Title' })),
            title_japanese: Type.Optional(
              Type.Union([Type.String({ description: 'Title Japanese' }), Type.Null()]),
            ),
            title_romanji: Type.Optional(
              Type.Union([Type.String({ description: 'title_romanji' }), Type.Null()]),
            ),
            aired: Type.Optional(
              Type.Union([Type.String({ description: 'Aired Date ISO8601' }), Type.Null()]),
            ),
            score: Type.Optional(
              Type.Union([
                Type.Any({
                  description:
                    'Aggregated episode score (1.00 - 5.00) based on MyAnimeList user voting',
                }),
                Type.Null(),
              ]),
            ),
            filler: Type.Optional(Type.Boolean({ description: 'Filler episode' })),
            recap: Type.Optional(Type.Boolean({ description: 'Recap episode' })),
            forum_url: Type.Optional(
              Type.Union([
                Type.String({ description: 'Episode discussion forum URL' }),
                Type.Null(),
              ]),
            ),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'anime_episodes', description: 'Anime Episodes Resource' },
)

export type AnimeEpisodes = Static<typeof AnimeEpisodesSchema>

export const CommonImagesSchema = Type.Object(
  {
    jpg: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
        },
        { description: 'Available images in JPG' },
      ),
    ),
  },
  { ref: 'common_images' },
)

export type CommonImages = Static<typeof CommonImagesSchema>

export const NewsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
          url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
          title: Type.Optional(Type.String({ description: 'Title' })),
          date: Type.Optional(Type.String({ description: 'Post Date ISO8601' })),
          author_username: Type.Optional(
            Type.String({ description: 'Author MyAnimeList Username' }),
          ),
          author_url: Type.Optional(Type.String({ description: 'Author Profile URL' })),
          forum_url: Type.Optional(Type.String({ description: 'Forum topic URL' })),
          images: Type.Optional(CommonImagesSchema),
          comments: Type.Optional(Type.Integer({ description: 'Comment count' })),
          excerpt: Type.Optional(Type.String({ description: 'Excerpt' })),
        }),
      ),
    ),
  },
  { ref: 'news' },
)

export type News = Static<typeof NewsSchema>

export const AnimeNewsSchema = Type.Intersect([PaginationSchema, NewsSchema], {
  ref: 'anime_news',
  description: 'Anime News Resource',
})

export type AnimeNews = Static<typeof AnimeNewsSchema>

export const AnimeVideosEpisodesSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            mal_id: Type.Optional(
              Type.Integer({ description: 'MyAnimeList ID or Episode Number' }),
            ),
            title: Type.Optional(Type.String({ description: 'Episode Title' })),
            episode: Type.Optional(Type.String({ description: 'Episode Subtitle' })),
            url: Type.Optional(Type.String({ description: 'Episode Page URL' })),
            images: Type.Optional(CommonImagesSchema),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'anime_videos_episodes', description: 'Anime Videos Episodes Resource' },
)

export type AnimeVideosEpisodes = Static<typeof AnimeVideosEpisodesSchema>

export const CharacterPicturesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Default JPG Image Size URL' }), Type.Null()]),
          ),
          large_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Large JPG Image Size URL' }), Type.Null()]),
          ),
        }),
      ),
    ),
  },
  { ref: 'character_pictures', description: 'Character Pictures' },
)

export type CharacterPictures = Static<typeof CharacterPicturesSchema>

export const UserImagesSchema = Type.Object(
  {
    jpg: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
        },
        { description: 'Available images in JPG' },
      ),
    ),
    webp: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL WEBP' }), Type.Null()]),
          ),
        },
        { description: 'Available images in WEBP' },
      ),
    ),
  },
  { ref: 'user_images' },
)

export type UserImages = Static<typeof UserImagesSchema>

export const ClubMemberSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          username: Type.Optional(Type.String({ description: "User's username" })),
          url: Type.Optional(Type.String({ description: 'User URL' })),
          images: Type.Optional(UserImagesSchema),
        }),
      ),
    ),
  },
  { ref: 'club_member', description: 'Club Member' },
)

export type ClubMember = Static<typeof ClubMemberSchema>

export const MangaNewsSchema = Type.Intersect([PaginationSchema, NewsSchema], {
  ref: 'manga_news',
  description: 'Manga News Resource',
})

export type MangaNews = Static<typeof MangaNewsSchema>

export const MangaImagesSchema = Type.Object(
  {
    jpg: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
          small_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Small Image URL JPG' }), Type.Null()]),
          ),
          large_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
        },
        { description: 'Available images in JPG' },
      ),
    ),
    webp: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL WEBP' }), Type.Null()]),
          ),
          small_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Small Image URL WEBP' }), Type.Null()]),
          ),
          large_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL WEBP' }), Type.Null()]),
          ),
        },
        { description: 'Available images in WEBP' },
      ),
    ),
  },
  { ref: 'manga_images' },
)

export type MangaImages = Static<typeof MangaImagesSchema>

export const MangaPicturesSchema = Type.Object(
  { data: Type.Optional(Type.Array(MangaImagesSchema)) },
  { ref: 'manga_pictures', description: 'Manga Pictures' },
)

export type MangaPictures = Static<typeof MangaPicturesSchema>

export const PeopleImagesSchema = Type.Object(
  {
    jpg: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
        },
        { description: 'Available images in JPG' },
      ),
    ),
  },
  { ref: 'people_images' },
)

export type PeopleImages = Static<typeof PeopleImagesSchema>

export const PersonPicturesSchema = Type.Object(
  { data: Type.Optional(Type.Array(PeopleImagesSchema)) },
  { ref: 'person_pictures', description: 'Character Pictures' },
)

export type PersonPictures = Static<typeof PersonPicturesSchema>

export const AnimeImagesSchema = Type.Object(
  {
    jpg: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
          small_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Small Image URL JPG' }), Type.Null()]),
          ),
          large_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
        },
        { description: 'Available images in JPG' },
      ),
    ),
    webp: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL WEBP' }), Type.Null()]),
          ),
          small_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Small Image URL WEBP' }), Type.Null()]),
          ),
          large_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL WEBP' }), Type.Null()]),
          ),
        },
        { description: 'Available images in WEBP' },
      ),
    ),
  },
  { ref: 'anime_images' },
)

export type AnimeImages = Static<typeof AnimeImagesSchema>

export const TrailerBaseSchema = Type.Object(
  {
    youtube_id: Type.Optional(
      Type.Union([Type.String({ description: 'YouTube ID' }), Type.Null()]),
    ),
    url: Type.Optional(Type.Union([Type.String({ description: 'YouTube URL' }), Type.Null()])),
    embed_url: Type.Optional(
      Type.Union([Type.String({ description: 'Parsed Embed URL' }), Type.Null()]),
    ),
  },
  { ref: 'trailer_base', description: 'Youtube Details' },
)

export type TrailerBase = Static<typeof TrailerBaseSchema>

export const TitleSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'Title type' })),
    title: Type.Optional(Type.String({ description: 'Title value' })),
  },
  { ref: 'title' },
)

export type Title = Static<typeof TitleSchema>

export const DaterangeSchema = Type.Object(
  {
    from: Type.Optional(Type.Union([Type.String({ description: 'Date ISO8601' }), Type.Null()])),
    to: Type.Optional(Type.Union([Type.String({ description: 'Date ISO8601' }), Type.Null()])),
    prop: Type.Optional(
      Type.Object(
        {
          from: Type.Optional(
            Type.Object(
              {
                day: Type.Optional(Type.Union([Type.Integer({ description: 'Day' }), Type.Null()])),
                month: Type.Optional(
                  Type.Union([Type.Integer({ description: 'Month' }), Type.Null()]),
                ),
                year: Type.Optional(
                  Type.Union([Type.Integer({ description: 'Year' }), Type.Null()]),
                ),
              },
              { description: 'Date Prop From' },
            ),
          ),
          to: Type.Optional(
            Type.Object(
              {
                day: Type.Optional(Type.Union([Type.Integer({ description: 'Day' }), Type.Null()])),
                month: Type.Optional(
                  Type.Union([Type.Integer({ description: 'Month' }), Type.Null()]),
                ),
                year: Type.Optional(
                  Type.Union([Type.Integer({ description: 'Year' }), Type.Null()]),
                ),
              },
              { description: 'Date Prop To' },
            ),
          ),
          string: Type.Optional(
            Type.Union([Type.String({ description: 'Raw parsed string' }), Type.Null()]),
          ),
        },
        { description: 'Date Prop' },
      ),
    ),
  },
  { ref: 'daterange', description: 'Date range' },
)

export type Daterange = Static<typeof DaterangeSchema>

export const BroadcastSchema = Type.Object(
  {
    day: Type.Optional(Type.Union([Type.String({ description: 'Day of the week' }), Type.Null()])),
    time: Type.Optional(
      Type.Union([Type.String({ description: 'Time in 24 hour format' }), Type.Null()]),
    ),
    timezone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Timezone (Tz Database format https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)',
        }),
        Type.Null(),
      ]),
    ),
    string: Type.Optional(
      Type.Union([Type.String({ description: 'Raw parsed broadcast string' }), Type.Null()]),
    ),
  },
  { ref: 'broadcast', description: 'Broadcast Details' },
)

export type Broadcast = Static<typeof BroadcastSchema>

export const MalUrlSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    type: Type.Optional(Type.String({ description: 'Type of resource' })),
    name: Type.Optional(Type.String({ description: 'Resource Name/Title' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
  },
  { ref: 'mal_url', description: 'Parsed URL Data' },
)

export type MalUrl = Static<typeof MalUrlSchema>

export const AnimeSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(AnimeImagesSchema),
    trailer: Type.Optional(TrailerBaseSchema),
    approved: Type.Optional(
      Type.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: Type.Optional(Type.Array(TitleSchema, { description: 'All titles' })),
    title: Type.Optional(Type.String({ description: 'Title', deprecated: true })),
    title_english: Type.Optional(
      Type.Union([Type.String({ description: 'English Title', deprecated: true }), Type.Null()]),
    ),
    title_japanese: Type.Optional(
      Type.Union([Type.String({ description: 'Japanese Title', deprecated: true }), Type.Null()]),
    ),
    title_synonyms: Type.Optional(
      Type.Array(Type.String(), { description: 'Other Titles', deprecated: true }),
    ),
    type: Type.Optional(Type.Union([AnimeTypesSchema, Type.Null()])),
    source: Type.Optional(
      Type.Union([
        Type.String({ description: 'Original Material/Source adapted from' }),
        Type.Null(),
      ]),
    ),
    episodes: Type.Optional(
      Type.Union([Type.Integer({ description: 'Episode count' }), Type.Null()]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('Finished Airing'),
            Type.Literal('Currently Airing'),
            Type.Literal('Not yet aired'),
          ],
          { description: 'Airing status' },
        ),
        Type.Null(),
      ]),
    ),
    airing: Type.Optional(Type.Boolean({ description: 'Airing boolean' })),
    aired: Type.Optional(DaterangeSchema),
    duration: Type.Optional(
      Type.Union([Type.String({ description: 'Parsed raw duration' }), Type.Null()]),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('G - All Ages'),
            Type.Literal('PG - Children'),
            Type.Literal('PG-13 - Teens 13 or older'),
            Type.Literal('R - 17+ (violence & profanity)'),
            Type.Literal('R+ - Mild Nudity'),
            Type.Literal('Rx - Hentai'),
          ],
          { description: 'Anime audience rating' },
        ),
        Type.Null(),
      ]),
    ),
    score: Type.Optional(Type.Union([Type.Number({ description: 'Score' }), Type.Null()])),
    scored_by: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of users' }), Type.Null()]),
    ),
    rank: Type.Optional(Type.Union([Type.Integer({ description: 'Ranking' }), Type.Null()])),
    popularity: Type.Optional(
      Type.Union([Type.Integer({ description: 'Popularity' }), Type.Null()]),
    ),
    members: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have added this entry to their list' }),
        Type.Null(),
      ]),
    ),
    favorites: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have favorited this entry' }),
        Type.Null(),
      ]),
    ),
    synopsis: Type.Optional(Type.Union([Type.String({ description: 'Synopsis' }), Type.Null()])),
    background: Type.Optional(
      Type.Union([Type.String({ description: 'Background' }), Type.Null()]),
    ),
    season: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('summer'),
            Type.Literal('winter'),
            Type.Literal('spring'),
            Type.Literal('fall'),
          ],
          { description: 'Season' },
        ),
        Type.Null(),
      ]),
    ),
    year: Type.Optional(Type.Union([Type.Integer({ description: 'Year' }), Type.Null()])),
    broadcast: Type.Optional(BroadcastSchema),
    producers: Type.Optional(Type.Array(MalUrlSchema)),
    licensors: Type.Optional(Type.Array(MalUrlSchema)),
    studios: Type.Optional(Type.Array(MalUrlSchema)),
    genres: Type.Optional(Type.Array(MalUrlSchema)),
    explicit_genres: Type.Optional(Type.Array(MalUrlSchema)),
    themes: Type.Optional(Type.Array(MalUrlSchema)),
    demographics: Type.Optional(Type.Array(MalUrlSchema)),
  },
  { ref: 'anime', description: 'Anime Resource' },
)

export type Anime = Static<typeof AnimeSchema>

export const MangaSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(MangaImagesSchema),
    approved: Type.Optional(
      Type.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: Type.Optional(Type.Array(TitleSchema, { description: 'All Titles' })),
    title: Type.Optional(Type.String({ description: 'Title', deprecated: true })),
    title_english: Type.Optional(
      Type.Union([Type.String({ description: 'English Title', deprecated: true }), Type.Null()]),
    ),
    title_japanese: Type.Optional(
      Type.Union([Type.String({ description: 'Japanese Title', deprecated: true }), Type.Null()]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('Manga'),
            Type.Literal('Novel'),
            Type.Literal('Light Novel'),
            Type.Literal('One-shot'),
            Type.Literal('Doujinshi'),
            Type.Literal('Manhua'),
            Type.Literal('Manhwa'),
            Type.Literal('OEL'),
          ],
          { description: 'Manga Type' },
        ),
        Type.Null(),
      ]),
    ),
    chapters: Type.Optional(
      Type.Union([Type.Integer({ description: 'Chapter count' }), Type.Null()]),
    ),
    volumes: Type.Optional(
      Type.Union([Type.Integer({ description: 'Volume count' }), Type.Null()]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Finished'),
          Type.Literal('Publishing'),
          Type.Literal('On Hiatus'),
          Type.Literal('Discontinued'),
          Type.Literal('Not yet published'),
        ],
        { description: 'Publishing status' },
      ),
    ),
    publishing: Type.Optional(Type.Boolean({ description: 'Publishing boolean' })),
    published: Type.Optional(DaterangeSchema),
    score: Type.Optional(Type.Union([Type.Number({ description: 'Score' }), Type.Null()])),
    scored_by: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of users' }), Type.Null()]),
    ),
    rank: Type.Optional(Type.Union([Type.Integer({ description: 'Ranking' }), Type.Null()])),
    popularity: Type.Optional(
      Type.Union([Type.Integer({ description: 'Popularity' }), Type.Null()]),
    ),
    members: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have added this entry to their list' }),
        Type.Null(),
      ]),
    ),
    favorites: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have favorited this entry' }),
        Type.Null(),
      ]),
    ),
    synopsis: Type.Optional(Type.Union([Type.String({ description: 'Synopsis' }), Type.Null()])),
    background: Type.Optional(
      Type.Union([Type.String({ description: 'Background' }), Type.Null()]),
    ),
    authors: Type.Optional(Type.Array(MalUrlSchema)),
    serializations: Type.Optional(Type.Array(MalUrlSchema)),
    genres: Type.Optional(Type.Array(MalUrlSchema)),
    explicit_genres: Type.Optional(Type.Array(MalUrlSchema)),
    themes: Type.Optional(Type.Array(MalUrlSchema)),
    demographics: Type.Optional(Type.Array(MalUrlSchema)),
  },
  { ref: 'manga', description: 'Manga Resource' },
)

export type Manga = Static<typeof MangaSchema>

export const CharacterImagesSchema = Type.Object(
  {
    jpg: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL JPG' }), Type.Null()]),
          ),
          small_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Small Image URL JPG' }), Type.Null()]),
          ),
        },
        { description: 'Available images in JPG' },
      ),
    ),
    webp: Type.Optional(
      Type.Object(
        {
          image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Image URL WEBP' }), Type.Null()]),
          ),
          small_image_url: Type.Optional(
            Type.Union([Type.String({ description: 'Small Image URL WEBP' }), Type.Null()]),
          ),
        },
        { description: 'Available images in WEBP' },
      ),
    ),
  },
  { ref: 'character_images' },
)

export type CharacterImages = Static<typeof CharacterImagesSchema>

export const CharacterSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(CharacterImagesSchema),
    name: Type.Optional(Type.String({ description: 'Name' })),
    name_kanji: Type.Optional(Type.Union([Type.String({ description: 'Name' }), Type.Null()])),
    nicknames: Type.Optional(Type.Array(Type.String(), { description: 'Other Names' })),
    favorites: Type.Optional(
      Type.Integer({ description: 'Number of users who have favorited this entry' }),
    ),
    about: Type.Optional(Type.Union([Type.String({ description: 'Biography' }), Type.Null()])),
  },
  { ref: 'character', description: 'Character Resource' },
)

export type Character = Static<typeof CharacterSchema>

export const PersonSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    website_url: Type.Optional(
      Type.Union([Type.String({ description: "Person's website URL" }), Type.Null()]),
    ),
    images: Type.Optional(PeopleImagesSchema),
    name: Type.Optional(Type.String({ description: 'Name' })),
    given_name: Type.Optional(
      Type.Union([Type.String({ description: 'Given Name' }), Type.Null()]),
    ),
    family_name: Type.Optional(
      Type.Union([Type.String({ description: 'Family Name' }), Type.Null()]),
    ),
    alternate_names: Type.Optional(Type.Array(Type.String(), { description: 'Other Names' })),
    birthday: Type.Optional(
      Type.Union([Type.String({ description: 'Birthday Date ISO8601' }), Type.Null()]),
    ),
    favorites: Type.Optional(
      Type.Integer({ description: 'Number of users who have favorited this entry' }),
    ),
    about: Type.Optional(Type.Union([Type.String({ description: 'Biography' }), Type.Null()])),
  },
  { ref: 'person', description: 'Person Resource' },
)

export type Person = Static<typeof PersonSchema>

export const RandomSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(Type.Union([AnimeSchema, MangaSchema, CharacterSchema, PersonSchema])),
    ),
  },
  { ref: 'random', description: 'Random Resources' },
)

export type Random = Static<typeof RandomSchema>

export const PaginationPlusSchema = Type.Object(
  {
    pagination: Type.Optional(
      Type.Object({
        last_visible_page: Type.Optional(Type.Integer()),
        has_next_page: Type.Optional(Type.Boolean()),
        current_page: Type.Optional(Type.Integer()),
        items: Type.Optional(
          Type.Object({
            count: Type.Optional(Type.Integer()),
            total: Type.Optional(Type.Integer()),
            per_page: Type.Optional(Type.Integer()),
          }),
        ),
      }),
    ),
  },
  { ref: 'pagination_plus' },
)

export type PaginationPlus = Static<typeof PaginationPlusSchema>

export const SchedulesSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(AnimeSchema)) }), PaginationPlusSchema],
  { ref: 'schedules', description: 'Anime resources currently airing' },
)

export type Schedules = Static<typeof SchedulesSchema>

export const UsersSearchSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
            username: Type.Optional(Type.String({ description: 'MyAnimeList Username' })),
            images: Type.Optional(UserImagesSchema),
            last_online: Type.Optional(Type.String({ description: 'Last Online Date ISO8601' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'users_search', description: 'User Results' },
)

export type UsersSearch = Static<typeof UsersSearchSchema>

export const SeasonsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          year: Type.Optional(Type.Integer({ description: 'Year' })),
          seasons: Type.Optional(
            Type.Array(Type.String(), { description: 'List of available seasons' }),
          ),
        }),
      ),
    ),
  },
  { ref: 'seasons', description: 'List of available seasons' },
)

export type Seasons = Static<typeof SeasonsSchema>

export const AnimeReviewSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList review URL' })),
    type: Type.Optional(Type.String({ description: 'Entry type' })),
    reactions: Type.Optional(
      Type.Object(
        {
          overall: Type.Optional(Type.Integer({ description: 'Overall reaction count' })),
          nice: Type.Optional(Type.Integer({ description: 'Nice reaction count' })),
          love_it: Type.Optional(Type.Integer({ description: 'Love it reaction count' })),
          funny: Type.Optional(Type.Integer({ description: 'Funny reaction count' })),
          confusing: Type.Optional(Type.Integer({ description: 'Confusing reaction count' })),
          informative: Type.Optional(Type.Integer({ description: 'Informative reaction count' })),
          well_written: Type.Optional(Type.Integer({ description: 'Well written reaction count' })),
          creative: Type.Optional(Type.Integer({ description: 'Creative reaction count' })),
        },
        { description: 'User reaction count on the review' },
      ),
    ),
    date: Type.Optional(Type.String({ description: 'Review created date ISO8601' })),
    review: Type.Optional(Type.String({ description: 'Review content' })),
    score: Type.Optional(Type.Integer({ description: 'Number of user votes on the Review' })),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'Review tags' })),
    is_spoiler: Type.Optional(Type.Boolean({ description: 'The review contains spoiler' })),
    is_preliminary: Type.Optional(
      Type.Boolean({ description: 'The review was made before the entry was completed' }),
    ),
    episodes_watched: Type.Optional(Type.Integer({ description: 'Number of episodes watched' })),
  },
  { ref: 'anime_review' },
)

export type AnimeReview = Static<typeof AnimeReviewSchema>

export const MangaReviewSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList review URL' })),
    type: Type.Optional(Type.String({ description: 'Entry type' })),
    reactions: Type.Optional(
      Type.Object(
        {
          overall: Type.Optional(Type.Integer({ description: 'Overall reaction count' })),
          nice: Type.Optional(Type.Integer({ description: 'Nice reaction count' })),
          love_it: Type.Optional(Type.Integer({ description: 'Love it reaction count' })),
          funny: Type.Optional(Type.Integer({ description: 'Funny reaction count' })),
          confusing: Type.Optional(Type.Integer({ description: 'Confusing reaction count' })),
          informative: Type.Optional(Type.Integer({ description: 'Informative reaction count' })),
          well_written: Type.Optional(Type.Integer({ description: 'Well written reaction count' })),
          creative: Type.Optional(Type.Integer({ description: 'Creative reaction count' })),
        },
        { description: 'User reaction count on the review' },
      ),
    ),
    date: Type.Optional(Type.String({ description: 'Review created date ISO8601' })),
    review: Type.Optional(Type.String({ description: 'Review content' })),
    score: Type.Optional(Type.Integer({ description: 'Number of user votes on the Review' })),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'Review tags' })),
    is_spoiler: Type.Optional(Type.Boolean({ description: 'The review contains spoiler' })),
    is_preliminary: Type.Optional(
      Type.Boolean({ description: 'The review was made before the entry was completed' }),
    ),
  },
  { ref: 'manga_review' },
)

export type MangaReview = Static<typeof MangaReviewSchema>

export const ReviewsCollectionSchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.Union([AnimeReviewSchema, MangaReviewSchema]))) },
  { ref: 'reviews_collection', description: 'Anime & Manga Reviews Resource' },
)

export type ReviewsCollection = Static<typeof ReviewsCollectionSchema>

export const UserMetaSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'MyAnimeList Username' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList Profile URL' })),
    images: Type.Optional(UserImagesSchema),
  },
  { ref: 'user_meta' },
)

export type UserMeta = Static<typeof UserMetaSchema>

export const UserFriendsSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ user: Type.Optional(UserMetaSchema) }),
            Type.Object({
              last_online: Type.Optional(
                Type.String({ description: 'Last Online Date ISO8601 format' }),
              ),
              friends_since: Type.Optional(
                Type.String({ description: 'Friends Since Date ISO8601 format' }),
              ),
            }),
          ]),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'user_friends', description: 'User Friends' },
)

export type UserFriends = Static<typeof UserFriendsSchema>

export const UserClubsSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
            name: Type.Optional(Type.String({ description: 'Club Name' })),
            url: Type.Optional(Type.String({ description: 'Club URL' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'user_clubs', description: 'User Clubs' },
)

export type UserClubs = Static<typeof UserClubsSchema>

export const AnimeMetaSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(AnimeImagesSchema),
    title: Type.Optional(Type.String({ description: 'Entry title' })),
  },
  { ref: 'anime_meta' },
)

export type AnimeMeta = Static<typeof AnimeMetaSchema>

export const WatchEpisodesSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            entry: Type.Optional(AnimeMetaSchema),
            episodes: Type.Optional(
              Type.Array(
                Type.Object({
                  mal_id: Type.Optional(Type.String({ description: 'MyAnimeList ID' })),
                  url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
                  title: Type.Optional(Type.String({ description: 'Episode Title' })),
                  premium: Type.Optional(
                    Type.Boolean({ description: 'For MyAnimeList Premium Users' }),
                  ),
                }),
                { description: 'Recent Episodes (max 2 listed)' },
              ),
            ),
            region_locked: Type.Optional(Type.Boolean({ description: 'Region Locked Episode' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'watch_episodes', description: 'Watch Episodes' },
)

export type WatchEpisodes = Static<typeof WatchEpisodesSchema>

export const TrailerImagesSchema = Type.Object(
  {
    images: Type.Optional(
      Type.Object({
        image_url: Type.Optional(
          Type.Union([
            Type.String({ description: 'Default Image Size URL (120x90)' }),
            Type.Null(),
          ]),
        ),
        small_image_url: Type.Optional(
          Type.Union([Type.String({ description: 'Small Image Size URL (640x480)' }), Type.Null()]),
        ),
        medium_image_url: Type.Optional(
          Type.Union([
            Type.String({ description: 'Medium Image Size URL (320x180)' }),
            Type.Null(),
          ]),
        ),
        large_image_url: Type.Optional(
          Type.Union([Type.String({ description: 'Large Image Size URL (480x360)' }), Type.Null()]),
        ),
        maximum_image_url: Type.Optional(
          Type.Union([
            Type.String({ description: 'Maximum Image Size URL (1280x720)' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'trailer_images', description: 'Youtube Images' },
)

export type TrailerImages = Static<typeof TrailerImagesSchema>

export const TrailerSchema = Type.Intersect([TrailerBaseSchema, TrailerImagesSchema], {
  ref: 'trailer',
  description: 'Youtube Details',
})

export type Trailer = Static<typeof TrailerSchema>

export const WatchPromosSchema = Type.Intersect(
  [
    PaginationSchema,
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            title: Type.Optional(Type.String({ description: 'Promo Title' })),
            entry: Type.Optional(AnimeMetaSchema),
            trailer: Type.Optional(TrailerSchema),
          }),
        ),
      ),
    }),
  ],
  { ref: 'watch_promos', description: 'Watch Promos' },
)

export type WatchPromos = Static<typeof WatchPromosSchema>

export const AnimeCharactersSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          character: Type.Optional(
            Type.Object(
              {
                mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
                url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
                images: Type.Optional(CharacterImagesSchema),
                name: Type.Optional(Type.String({ description: 'Character Name' })),
              },
              { description: 'Character details' },
            ),
          ),
          role: Type.Optional(Type.String({ description: "Character's Role" })),
          voice_actors: Type.Optional(
            Type.Array(
              Type.Object({
                person: Type.Optional(
                  Type.Object({
                    mal_id: Type.Optional(Type.Integer()),
                    url: Type.Optional(Type.String()),
                    images: Type.Optional(PeopleImagesSchema),
                    name: Type.Optional(Type.String()),
                  }),
                ),
                language: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ),
    ),
  },
  { ref: 'anime_characters', description: 'Anime Characters Resource' },
)

export type AnimeCharacters = Static<typeof AnimeCharactersSchema>

export const AnimeSearchSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(AnimeSchema)) }), PaginationPlusSchema],
  { ref: 'anime_search', description: 'Anime Collection Resource' },
)

export type AnimeSearch = Static<typeof AnimeSearchSchema>

export const AnimeEpisodeSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    title: Type.Optional(Type.String({ description: 'Title' })),
    title_japanese: Type.Optional(
      Type.Union([Type.String({ description: 'Title Japanese' }), Type.Null()]),
    ),
    title_romanji: Type.Optional(
      Type.Union([Type.String({ description: 'title_romanji' }), Type.Null()]),
    ),
    duration: Type.Optional(
      Type.Union([Type.Integer({ description: 'Episode duration in seconds' }), Type.Null()]),
    ),
    aired: Type.Optional(
      Type.Union([Type.String({ description: 'Aired Date ISO8601' }), Type.Null()]),
    ),
    filler: Type.Optional(Type.Boolean({ description: 'Filler episode' })),
    recap: Type.Optional(Type.Boolean({ description: 'Recap episode' })),
    synopsis: Type.Optional(
      Type.Union([Type.String({ description: 'Episode Synopsis' }), Type.Null()]),
    ),
  },
  { ref: 'anime_episode', description: 'Anime Episode Resource' },
)

export type AnimeEpisode = Static<typeof AnimeEpisodeSchema>

export const AnimeFullSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(AnimeImagesSchema),
    trailer: Type.Optional(TrailerBaseSchema),
    approved: Type.Optional(
      Type.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: Type.Optional(Type.Array(TitleSchema, { description: 'All titles' })),
    title: Type.Optional(Type.String({ description: 'Title', deprecated: true })),
    title_english: Type.Optional(
      Type.Union([Type.String({ description: 'English Title', deprecated: true }), Type.Null()]),
    ),
    title_japanese: Type.Optional(
      Type.Union([Type.String({ description: 'Japanese Title', deprecated: true }), Type.Null()]),
    ),
    title_synonyms: Type.Optional(
      Type.Array(Type.String(), { description: 'Other Titles', deprecated: true }),
    ),
    type: Type.Optional(Type.Union([AnimeTypesSchema, Type.Null()])),
    source: Type.Optional(
      Type.Union([
        Type.String({ description: 'Original Material/Source adapted from' }),
        Type.Null(),
      ]),
    ),
    episodes: Type.Optional(
      Type.Union([Type.Integer({ description: 'Episode count' }), Type.Null()]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('Finished Airing'),
            Type.Literal('Currently Airing'),
            Type.Literal('Not yet aired'),
          ],
          { description: 'Airing status' },
        ),
        Type.Null(),
      ]),
    ),
    airing: Type.Optional(Type.Boolean({ description: 'Airing boolean' })),
    aired: Type.Optional(DaterangeSchema),
    duration: Type.Optional(
      Type.Union([Type.String({ description: 'Parsed raw duration' }), Type.Null()]),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('G - All Ages'),
            Type.Literal('PG - Children'),
            Type.Literal('PG-13 - Teens 13 or older'),
            Type.Literal('R - 17+ (violence & profanity)'),
            Type.Literal('R+ - Mild Nudity'),
            Type.Literal('Rx - Hentai'),
          ],
          { description: 'Anime audience rating' },
        ),
        Type.Null(),
      ]),
    ),
    score: Type.Optional(Type.Union([Type.Number({ description: 'Score' }), Type.Null()])),
    scored_by: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of users' }), Type.Null()]),
    ),
    rank: Type.Optional(Type.Union([Type.Integer({ description: 'Ranking' }), Type.Null()])),
    popularity: Type.Optional(
      Type.Union([Type.Integer({ description: 'Popularity' }), Type.Null()]),
    ),
    members: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have added this entry to their list' }),
        Type.Null(),
      ]),
    ),
    favorites: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have favorited this entry' }),
        Type.Null(),
      ]),
    ),
    synopsis: Type.Optional(Type.Union([Type.String({ description: 'Synopsis' }), Type.Null()])),
    background: Type.Optional(
      Type.Union([Type.String({ description: 'Background' }), Type.Null()]),
    ),
    season: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('summer'),
            Type.Literal('winter'),
            Type.Literal('spring'),
            Type.Literal('fall'),
          ],
          { description: 'Season' },
        ),
        Type.Null(),
      ]),
    ),
    year: Type.Optional(Type.Union([Type.Integer({ description: 'Year' }), Type.Null()])),
    broadcast: Type.Optional(BroadcastSchema),
    producers: Type.Optional(Type.Array(MalUrlSchema)),
    licensors: Type.Optional(Type.Array(MalUrlSchema)),
    studios: Type.Optional(Type.Array(MalUrlSchema)),
    genres: Type.Optional(Type.Array(MalUrlSchema)),
    explicit_genres: Type.Optional(Type.Array(MalUrlSchema)),
    themes: Type.Optional(Type.Array(MalUrlSchema)),
    demographics: Type.Optional(Type.Array(MalUrlSchema)),
    relations: Type.Optional(
      Type.Array(
        Type.Object({
          relation: Type.Optional(Type.String({ description: 'Relation type' })),
          entry: Type.Optional(Type.Array(MalUrlSchema)),
        }),
      ),
    ),
    theme: Type.Optional(
      Type.Object({
        openings: Type.Optional(Type.Array(Type.String())),
        endings: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    external: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), url: Type.Optional(Type.String()) }),
      ),
    ),
    streaming: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), url: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'anime_full', description: 'Full anime Resource' },
)

export type AnimeFull = Static<typeof AnimeFullSchema>

export const AnimeRelationsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          relation: Type.Optional(Type.String({ description: 'Relation type' })),
          entry: Type.Optional(Type.Array(MalUrlSchema)),
        }),
      ),
    ),
  },
  { ref: 'anime_relations', description: 'Anime Relations' },
)

export type AnimeRelations = Static<typeof AnimeRelationsSchema>

export const AnimeStaffSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          person: Type.Optional(
            Type.Object(
              {
                mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
                url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
                images: Type.Optional(PeopleImagesSchema),
                name: Type.Optional(Type.String({ description: 'Name' })),
              },
              { description: 'Person details' },
            ),
          ),
          positions: Type.Optional(Type.Array(Type.String(), { description: 'Staff Positions' })),
        }),
      ),
    ),
  },
  { ref: 'anime_staff', description: 'Anime Staff Resource' },
)

export type AnimeStaff = Static<typeof AnimeStaffSchema>

export const AnimeStatisticsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        watching: Type.Optional(
          Type.Integer({ description: 'Number of users watching the resource' }),
        ),
        completed: Type.Optional(
          Type.Integer({ description: 'Number of users who have completed the resource' }),
        ),
        on_hold: Type.Optional(
          Type.Integer({ description: 'Number of users who have put the resource on hold' }),
        ),
        dropped: Type.Optional(
          Type.Integer({ description: 'Number of users who have dropped the resource' }),
        ),
        plan_to_watch: Type.Optional(
          Type.Integer({ description: 'Number of users who have planned to watch the resource' }),
        ),
        total: Type.Optional(
          Type.Integer({
            description: 'Total number of users who have the resource added to their lists',
          }),
        ),
        scores: Type.Optional(
          Type.Array(
            Type.Object({
              score: Type.Optional(Type.Integer({ description: 'Scoring value' })),
              votes: Type.Optional(Type.Integer({ description: 'Number of votes for this score' })),
              percentage: Type.Optional(
                Type.Number({ description: 'Percentage of votes for this score' }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'anime_statistics', description: 'Anime Statistics Resource' },
)

export type AnimeStatistics = Static<typeof AnimeStatisticsSchema>

export const AnimeThemesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        openings: Type.Optional(Type.Array(Type.String())),
        endings: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  },
  { ref: 'anime_themes', description: 'Anime Opening and Ending Themes' },
)

export type AnimeThemes = Static<typeof AnimeThemesSchema>

export const AnimeVideosSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        promo: Type.Optional(
          Type.Array(
            Type.Object({
              title: Type.Optional(Type.String({ description: 'Title' })),
              trailer: Type.Optional(TrailerSchema),
            }),
          ),
        ),
        episodes: Type.Optional(
          Type.Array(
            Type.Object({
              mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
              url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
              title: Type.Optional(Type.String({ description: 'Title' })),
              episode: Type.Optional(Type.String({ description: 'Episode' })),
              images: Type.Optional(CommonImagesSchema),
            }),
          ),
        ),
        music_videos: Type.Optional(
          Type.Array(
            Type.Object({
              title: Type.Optional(Type.String({ description: 'Title' })),
              video: Type.Optional(TrailerSchema),
              meta: Type.Optional(
                Type.Object({
                  title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'anime_videos', description: 'Anime Videos Resource' },
)

export type AnimeVideos = Static<typeof AnimeVideosSchema>

export const CharacterAnimeSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          role: Type.Optional(Type.String({ description: "Character's Role" })),
          anime: Type.Optional(AnimeMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'character_anime', description: 'Character casted in anime' },
)

export type CharacterAnime = Static<typeof CharacterAnimeSchema>

export const CharactersSearchSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(CharacterSchema)) }), PaginationPlusSchema],
  { ref: 'characters_search', description: 'Characters Search Resource' },
)

export type CharactersSearch = Static<typeof CharactersSearchSchema>

export const MangaMetaSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(MangaImagesSchema),
    title: Type.Optional(Type.String({ description: 'Entry title' })),
  },
  { ref: 'manga_meta' },
)

export type MangaMeta = Static<typeof MangaMetaSchema>

export const PersonMetaSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(PeopleImagesSchema),
    name: Type.Optional(Type.String({ description: 'Entry name' })),
  },
  { ref: 'person_meta' },
)

export type PersonMeta = Static<typeof PersonMetaSchema>

export const CharacterFullSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(CharacterImagesSchema),
    name: Type.Optional(Type.String({ description: 'Name' })),
    name_kanji: Type.Optional(Type.Union([Type.String({ description: 'Name' }), Type.Null()])),
    nicknames: Type.Optional(Type.Array(Type.String(), { description: 'Other Names' })),
    favorites: Type.Optional(
      Type.Integer({ description: 'Number of users who have favorited this entry' }),
    ),
    about: Type.Optional(Type.Union([Type.String({ description: 'Biography' }), Type.Null()])),
    anime: Type.Optional(
      Type.Array(
        Type.Object({
          role: Type.Optional(Type.String({ description: "Character's Role" })),
          anime: Type.Optional(AnimeMetaSchema),
        }),
      ),
    ),
    manga: Type.Optional(
      Type.Array(
        Type.Object({
          role: Type.Optional(Type.String({ description: "Character's Role" })),
          manga: Type.Optional(MangaMetaSchema),
        }),
      ),
    ),
    voices: Type.Optional(
      Type.Array(
        Type.Object({
          language: Type.Optional(Type.String({ description: "Character's Role" })),
          person: Type.Optional(PersonMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'character_full', description: 'Character Resource' },
)

export type CharacterFull = Static<typeof CharacterFullSchema>

export const CharacterMangaSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          role: Type.Optional(Type.String({ description: "Character's Role" })),
          manga: Type.Optional(MangaMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'character_manga', description: 'Character casted in manga' },
)

export type CharacterManga = Static<typeof CharacterMangaSchema>

export const CharacterVoiceActorsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          language: Type.Optional(Type.String({ description: "Character's Role" })),
          person: Type.Optional(PersonMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'character_voice_actors', description: 'Character voice actors' },
)

export type CharacterVoiceActors = Static<typeof CharacterVoiceActorsSchema>

export const ClubSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    name: Type.Optional(Type.String({ description: 'Club name' })),
    url: Type.Optional(Type.String({ description: 'Club URL' })),
    images: Type.Optional(CommonImagesSchema),
    members: Type.Optional(Type.Integer({ description: 'Number of club members' })),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('actors & artists'),
          Type.Literal('anime'),
          Type.Literal('characters'),
          Type.Literal('cities & neighborhoods'),
          Type.Literal('companies'),
          Type.Literal('conventions'),
          Type.Literal('games'),
          Type.Literal('japan'),
          Type.Literal('manga'),
          Type.Literal('music'),
          Type.Literal('others'),
          Type.Literal('schools'),
        ],
        { description: 'Club Category' },
      ),
    ),
    created: Type.Optional(Type.String({ description: 'Date Created ISO8601' })),
    access: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private'), Type.Literal('secret')], {
        description: 'Club access',
      }),
    ),
  },
  { ref: 'club', description: 'Club Resource' },
)

export type Club = Static<typeof ClubSchema>

export const ClubsSearchSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(ClubSchema)) }), PaginationSchema],
  { ref: 'clubs_search', description: 'Clubs Search Resource' },
)

export type ClubsSearch = Static<typeof ClubsSearchSchema>

export const ClubRelationsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        anime: Type.Optional(Type.Array(MalUrlSchema)),
        manga: Type.Optional(Type.Array(MalUrlSchema)),
        characters: Type.Optional(Type.Array(MalUrlSchema)),
      }),
    ),
  },
  { ref: 'club_relations', description: 'Club Relations' },
)

export type ClubRelations = Static<typeof ClubRelationsSchema>

export const ClubStaffSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          url: Type.Optional(Type.String({ description: 'User URL' })),
          username: Type.Optional(Type.String({ description: "User's username" })),
        }),
      ),
    ),
  },
  { ref: 'club_staff', description: 'Club Staff Resource' },
)

export type ClubStaff = Static<typeof ClubStaffSchema>

export const MalUrl2Schema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    type: Type.Optional(Type.String({ description: 'Type of resource' })),
    title: Type.Optional(Type.String({ description: 'Resource Name/Title' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
  },
  { ref: 'mal_url_2', description: 'Parsed URL Data' },
)

export type MalUrl2 = Static<typeof MalUrl2Schema>

export const EntryMetaSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    image_url: Type.Optional(Type.String({ description: 'Image URL' })),
    name: Type.Optional(Type.String({ description: 'Entry Name/Title' })),
  },
  { ref: 'entry_meta', description: 'Entry Meta data' },
)

export type EntryMeta = Static<typeof EntryMetaSchema>

export const RelationSchema = Type.Object(
  {
    relation: Type.Optional(Type.String({ description: 'Relation type' })),
    entry: Type.Optional(Type.Array(MalUrlSchema, { description: 'Related entries' })),
  },
  { ref: 'relation', description: 'Related resources' },
)

export type Relation = Static<typeof RelationSchema>

export const UserByIdSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    username: Type.Optional(Type.String({ description: 'MyAnimeList Username' })),
  },
  { ref: 'user_by_id', description: 'User Meta By ID' },
)

export type UserById = Static<typeof UserByIdSchema>

export const CharacterMetaSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(CharacterImagesSchema),
    name: Type.Optional(Type.String({ description: 'Entry name' })),
  },
  { ref: 'character_meta' },
)

export type CharacterMeta = Static<typeof CharacterMetaSchema>

export const ExternalLinksSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), url: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'external_links', description: 'External links' },
)

export type ExternalLinks = Static<typeof ExternalLinksSchema>

export const ForumSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
          url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
          title: Type.Optional(Type.String({ description: 'Title' })),
          date: Type.Optional(Type.String({ description: 'Post Date ISO8601' })),
          author_username: Type.Optional(
            Type.String({ description: 'Author MyAnimeList Username' }),
          ),
          author_url: Type.Optional(Type.String({ description: 'Author Profile URL' })),
          comments: Type.Optional(Type.Integer({ description: 'Comment count' })),
          last_comment: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(Type.String({ description: 'Last comment URL' })),
                author_username: Type.Optional(
                  Type.String({ description: 'Author MyAnimeList Username' }),
                ),
                author_url: Type.Optional(Type.String({ description: 'Author Profile URL' })),
                date: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Last comment date posted ISO8601' }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Last comment details' },
            ),
          ),
        }),
      ),
    ),
  },
  { ref: 'forum', description: 'Forum Resource' },
)

export type Forum = Static<typeof ForumSchema>

export const GenreSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    name: Type.Optional(Type.String({ description: 'Genre Name' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    count: Type.Optional(Type.Integer({ description: "Genre's entry count" })),
  },
  { ref: 'genre', description: 'Genre Resource' },
)

export type Genre = Static<typeof GenreSchema>

export const GenresSchema = Type.Object(
  { data: Type.Optional(Type.Array(GenreSchema)) },
  { ref: 'genres', description: 'Genres Collection Resource' },
)

export type Genres = Static<typeof GenresSchema>

export const MagazineSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    name: Type.Optional(Type.String({ description: 'Magazine Name' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    count: Type.Optional(Type.Integer({ description: "Magazine's manga count" })),
  },
  { ref: 'magazine', description: 'Magazine Resource' },
)

export type Magazine = Static<typeof MagazineSchema>

export const MagazinesSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(MagazineSchema)) }), PaginationSchema],
  { ref: 'magazines', description: 'Magazine Collection Resource' },
)

export type Magazines = Static<typeof MagazinesSchema>

export const MangaCharactersSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          character: Type.Optional(CharacterMetaSchema),
          role: Type.Optional(Type.String({ description: "Character's Role" })),
        }),
      ),
    ),
  },
  { ref: 'manga_characters', description: 'Manga Characters Resource' },
)

export type MangaCharacters = Static<typeof MangaCharactersSchema>

export const MangaSearchSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(MangaSchema)) }), PaginationPlusSchema],
  { ref: 'manga_search', description: 'Manga Search Resource' },
)

export type MangaSearch = Static<typeof MangaSearchSchema>

export const MangaFullSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(MangaImagesSchema),
    approved: Type.Optional(
      Type.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: Type.Optional(Type.Array(TitleSchema, { description: 'All Titles' })),
    title: Type.Optional(Type.String({ description: 'Title', deprecated: true })),
    title_english: Type.Optional(
      Type.Union([Type.String({ description: 'English Title', deprecated: true }), Type.Null()]),
    ),
    title_japanese: Type.Optional(
      Type.Union([Type.String({ description: 'Japanese Title', deprecated: true }), Type.Null()]),
    ),
    title_synonyms: Type.Optional(
      Type.Array(Type.String(), { description: 'Other Titles', deprecated: true }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('Manga'),
            Type.Literal('Novel'),
            Type.Literal('Light Novel'),
            Type.Literal('One-shot'),
            Type.Literal('Doujinshi'),
            Type.Literal('Manhua'),
            Type.Literal('Manhwa'),
            Type.Literal('OEL'),
          ],
          { description: 'Manga Type' },
        ),
        Type.Null(),
      ]),
    ),
    chapters: Type.Optional(
      Type.Union([Type.Integer({ description: 'Chapter count' }), Type.Null()]),
    ),
    volumes: Type.Optional(
      Type.Union([Type.Integer({ description: 'Volume count' }), Type.Null()]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Finished'),
          Type.Literal('Publishing'),
          Type.Literal('On Hiatus'),
          Type.Literal('Discontinued'),
          Type.Literal('Not yet published'),
        ],
        { description: 'Publishing status' },
      ),
    ),
    publishing: Type.Optional(Type.Boolean({ description: 'Publishing boolean' })),
    published: Type.Optional(DaterangeSchema),
    score: Type.Optional(Type.Union([Type.Number({ description: 'Score' }), Type.Null()])),
    scored_by: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of users' }), Type.Null()]),
    ),
    rank: Type.Optional(Type.Union([Type.Integer({ description: 'Ranking' }), Type.Null()])),
    popularity: Type.Optional(
      Type.Union([Type.Integer({ description: 'Popularity' }), Type.Null()]),
    ),
    members: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have added this entry to their list' }),
        Type.Null(),
      ]),
    ),
    favorites: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who have favorited this entry' }),
        Type.Null(),
      ]),
    ),
    synopsis: Type.Optional(Type.Union([Type.String({ description: 'Synopsis' }), Type.Null()])),
    background: Type.Optional(
      Type.Union([Type.String({ description: 'Background' }), Type.Null()]),
    ),
    authors: Type.Optional(Type.Array(MalUrlSchema)),
    serializations: Type.Optional(Type.Array(MalUrlSchema)),
    genres: Type.Optional(Type.Array(MalUrlSchema)),
    explicit_genres: Type.Optional(Type.Array(MalUrlSchema)),
    themes: Type.Optional(Type.Array(MalUrlSchema)),
    demographics: Type.Optional(Type.Array(MalUrlSchema)),
    relations: Type.Optional(
      Type.Array(
        Type.Object({
          relation: Type.Optional(Type.String({ description: 'Relation type' })),
          entry: Type.Optional(Type.Array(MalUrlSchema)),
        }),
      ),
    ),
    external: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), url: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'manga_full', description: 'Manga Resource' },
)

export type MangaFull = Static<typeof MangaFullSchema>

export const MangaStatisticsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        reading: Type.Optional(
          Type.Integer({ description: 'Number of users reading the resource' }),
        ),
        completed: Type.Optional(
          Type.Integer({ description: 'Number of users who have completed the resource' }),
        ),
        on_hold: Type.Optional(
          Type.Integer({ description: 'Number of users who have put the resource on hold' }),
        ),
        dropped: Type.Optional(
          Type.Integer({ description: 'Number of users who have dropped the resource' }),
        ),
        plan_to_read: Type.Optional(
          Type.Integer({ description: 'Number of users who have planned to read the resource' }),
        ),
        total: Type.Optional(
          Type.Integer({
            description: 'Total number of users who have the resource added to their lists',
          }),
        ),
        scores: Type.Optional(
          Type.Array(
            Type.Object({
              score: Type.Optional(Type.Integer({ description: 'Scoring value' })),
              votes: Type.Optional(Type.Integer({ description: 'Number of votes for this score' })),
              percentage: Type.Optional(
                Type.Number({ description: 'Percentage of votes for this score' }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'manga_statistics', description: 'Manga Statistics Resource' },
)

export type MangaStatistics = Static<typeof MangaStatisticsSchema>

export const MoreinfoSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        moreinfo: Type.Optional(
          Type.Union([
            Type.String({ description: 'Additional information on the entry' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'moreinfo', description: 'More Info Resource' },
)

export type Moreinfo = Static<typeof MoreinfoSchema>

export const PersonAnimeSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          position: Type.Optional(Type.String({ description: "Person's position" })),
          anime: Type.Optional(AnimeMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'person_anime', description: 'Person anime staff positions' },
)

export type PersonAnime = Static<typeof PersonAnimeSchema>

export const PeopleSearchSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(PersonSchema)) }), PaginationPlusSchema],
  { ref: 'people_search', description: 'People Search' },
)

export type PeopleSearch = Static<typeof PeopleSearchSchema>

export const PersonFullSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    website_url: Type.Optional(
      Type.Union([Type.String({ description: "Person's website URL" }), Type.Null()]),
    ),
    images: Type.Optional(PeopleImagesSchema),
    name: Type.Optional(Type.String({ description: 'Name' })),
    given_name: Type.Optional(
      Type.Union([Type.String({ description: 'Given Name' }), Type.Null()]),
    ),
    family_name: Type.Optional(
      Type.Union([Type.String({ description: 'Family Name' }), Type.Null()]),
    ),
    alternate_names: Type.Optional(Type.Array(Type.String(), { description: 'Other Names' })),
    birthday: Type.Optional(
      Type.Union([Type.String({ description: 'Birthday Date ISO8601' }), Type.Null()]),
    ),
    favorites: Type.Optional(
      Type.Integer({ description: 'Number of users who have favorited this entry' }),
    ),
    about: Type.Optional(Type.Union([Type.String({ description: 'Biography' }), Type.Null()])),
    anime: Type.Optional(
      Type.Array(
        Type.Object({
          position: Type.Optional(Type.String({ description: "Person's position" })),
          anime: Type.Optional(AnimeMetaSchema),
        }),
      ),
    ),
    manga: Type.Optional(
      Type.Array(
        Type.Object({
          position: Type.Optional(Type.String({ description: "Person's position" })),
          manga: Type.Optional(MangaMetaSchema),
        }),
      ),
    ),
    voices: Type.Optional(
      Type.Array(
        Type.Object({
          role: Type.Optional(
            Type.String({ description: "Person's Character's role in the anime" }),
          ),
          anime: Type.Optional(AnimeMetaSchema),
          character: Type.Optional(CharacterMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'person_full', description: 'Person Resource' },
)

export type PersonFull = Static<typeof PersonFullSchema>

export const PersonMangaSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          position: Type.Optional(Type.String({ description: "Person's position" })),
          manga: Type.Optional(MangaMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'person_manga', description: "Person's mangaography" },
)

export type PersonManga = Static<typeof PersonMangaSchema>

export const PersonVoiceActingRolesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          role: Type.Optional(
            Type.String({ description: "Person's Character's role in the anime" }),
          ),
          anime: Type.Optional(AnimeMetaSchema),
          character: Type.Optional(CharacterMetaSchema),
        }),
      ),
    ),
  },
  { ref: 'person_voice_acting_roles', description: "Person's voice acting roles" },
)

export type PersonVoiceActingRoles = Static<typeof PersonVoiceActingRolesSchema>

export const PicturesSchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.Object({ images: Type.Optional(AnimeImagesSchema) }))) },
  { ref: 'pictures', description: 'Pictures Resource' },
)

export type Pictures = Static<typeof PicturesSchema>

export const PicturesVariantsSchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.Object({ images: Type.Optional(CommonImagesSchema) }))) },
  { ref: 'pictures_variants', description: 'Pictures Resource' },
)

export type PicturesVariants = Static<typeof PicturesVariantsSchema>

export const ProducerSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    titles: Type.Optional(Type.Array(TitleSchema, { description: 'All titles' })),
    images: Type.Optional(CommonImagesSchema),
    favorites: Type.Optional(Type.Integer({ description: "Producers's member favorites count" })),
    count: Type.Optional(Type.Integer({ description: "Producers's anime count" })),
    established: Type.Optional(
      Type.Union([Type.String({ description: 'Established Date ISO8601' }), Type.Null()]),
    ),
    about: Type.Optional(
      Type.Union([Type.String({ description: 'About the Producer' }), Type.Null()]),
    ),
  },
  { ref: 'producer', description: 'Producers Resource' },
)

export type Producer = Static<typeof ProducerSchema>

export const ProducersSchema = Type.Intersect(
  [Type.Object({ data: Type.Optional(Type.Array(ProducerSchema)) }), PaginationSchema],
  { ref: 'producers', description: 'Producers Collection Resource' },
)

export type Producers = Static<typeof ProducersSchema>

export const ProducerFullSchema = Type.Object(
  {
    mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    titles: Type.Optional(Type.Array(TitleSchema, { description: 'All titles' })),
    images: Type.Optional(CommonImagesSchema),
    favorites: Type.Optional(Type.Integer({ description: "Producers's member favorites count" })),
    count: Type.Optional(Type.Integer({ description: "Producers's anime count" })),
    established: Type.Optional(
      Type.Union([Type.String({ description: 'Established Date ISO8601' }), Type.Null()]),
    ),
    about: Type.Optional(
      Type.Union([Type.String({ description: 'About the Producer' }), Type.Null()]),
    ),
    external: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), url: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'producer_full', description: 'Producers Resource' },
)

export type ProducerFull = Static<typeof ProducerFullSchema>

export const UserAboutSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          about: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
  },
  { ref: 'user_about' },
)

export type UserAbout = Static<typeof UserAboutSchema>

export const UserFavoritesSchema = Type.Object(
  {
    anime: Type.Optional(
      Type.Array(
        Type.Intersect([
          Type.Object({
            type: Type.Optional(Type.String()),
            start_year: Type.Optional(Type.Integer()),
          }),
          AnimeMetaSchema,
        ]),
        { description: 'Favorite Anime' },
      ),
    ),
    manga: Type.Optional(
      Type.Array(
        Type.Intersect([
          Type.Object({
            type: Type.Optional(Type.String()),
            start_year: Type.Optional(Type.Integer()),
          }),
          MangaMetaSchema,
        ]),
        { description: 'Favorite Manga' },
      ),
    ),
    characters: Type.Optional(
      Type.Array(Type.Intersect([CharacterMetaSchema, MalUrl2Schema]), {
        description: 'Favorite Characters',
      }),
    ),
    people: Type.Optional(Type.Array(CharacterMetaSchema, { description: 'Favorite People' })),
  },
  { ref: 'user_favorites' },
)

export type UserFavorites = Static<typeof UserFavoritesSchema>

export const UserProfileFullSchema = Type.Object(
  {
    mal_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'MyAnimeList ID' }), Type.Null()]),
    ),
    username: Type.Optional(Type.String({ description: 'MyAnimeList Username' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(UserImagesSchema),
    last_online: Type.Optional(
      Type.Union([Type.String({ description: 'Last Online Date ISO8601' }), Type.Null()]),
    ),
    gender: Type.Optional(Type.Union([Type.String({ description: 'User Gender' }), Type.Null()])),
    birthday: Type.Optional(
      Type.Union([Type.String({ description: 'Birthday Date ISO8601' }), Type.Null()]),
    ),
    location: Type.Optional(Type.Union([Type.String({ description: 'Location' }), Type.Null()])),
    joined: Type.Optional(
      Type.Union([Type.String({ description: 'Joined Date ISO8601' }), Type.Null()]),
    ),
    statistics: Type.Optional(
      Type.Object({
        anime: Type.Optional(
          Type.Object(
            {
              days_watched: Type.Optional(
                Type.Number({ description: 'Number of days spent watching Anime' }),
              ),
              mean_score: Type.Optional(Type.Number({ description: 'Mean Score' })),
              watching: Type.Optional(Type.Integer({ description: 'Anime Watching' })),
              completed: Type.Optional(Type.Integer({ description: 'Anime Completed' })),
              on_hold: Type.Optional(Type.Integer({ description: 'Anime On-Hold' })),
              dropped: Type.Optional(Type.Integer({ description: 'Anime Dropped' })),
              plan_to_watch: Type.Optional(Type.Integer({ description: 'Anime Planned to Watch' })),
              total_entries: Type.Optional(
                Type.Integer({ description: 'Total Anime entries on User list' }),
              ),
              rewatched: Type.Optional(Type.Integer({ description: 'Anime re-watched' })),
              episodes_watched: Type.Optional(
                Type.Integer({ description: 'Number of Anime Episodes Watched' }),
              ),
            },
            { description: 'Anime Statistics' },
          ),
        ),
        manga: Type.Optional(
          Type.Object(
            {
              days_read: Type.Optional(
                Type.Number({ description: 'Number of days spent reading Manga' }),
              ),
              mean_score: Type.Optional(Type.Number({ description: 'Mean Score' })),
              reading: Type.Optional(Type.Integer({ description: 'Manga Reading' })),
              completed: Type.Optional(Type.Integer({ description: 'Manga Completed' })),
              on_hold: Type.Optional(Type.Integer({ description: 'Manga On-Hold' })),
              dropped: Type.Optional(Type.Integer({ description: 'Manga Dropped' })),
              plan_to_read: Type.Optional(Type.Integer({ description: 'Manga Planned to Read' })),
              total_entries: Type.Optional(
                Type.Integer({ description: 'Total Manga entries on User list' }),
              ),
              reread: Type.Optional(Type.Integer({ description: 'Manga re-read' })),
              chapters_read: Type.Optional(
                Type.Integer({ description: 'Number of Manga Chapters Read' }),
              ),
              volumes_read: Type.Optional(
                Type.Integer({ description: 'Number of Manga Volumes Read' }),
              ),
            },
            { description: 'Manga Statistics' },
          ),
        ),
      }),
    ),
    external: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), url: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'user_profile_full', description: 'Transform the resource into an array.' },
)

export type UserProfileFull = Static<typeof UserProfileFullSchema>

export const HistorySchema = Type.Object(
  {
    entry: Type.Optional(MalUrlSchema),
    increment: Type.Optional(
      Type.Integer({ description: 'Number of episodes/chapters watched/read' }),
    ),
    date: Type.Optional(Type.String({ description: 'Date ISO8601' })),
  },
  { ref: 'history', description: 'Transform the resource into an array.' },
)

export type History = Static<typeof HistorySchema>

export const UserHistorySchema = Type.Object(
  { data: Type.Optional(Type.Array(HistorySchema)) },
  { ref: 'user_history' },
)

export type UserHistory = Static<typeof UserHistorySchema>

export const UserUpdatesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        anime: Type.Optional(
          Type.Array(
            Type.Intersect([
              Type.Object({ entry: Type.Optional(AnimeMetaSchema) }),
              Type.Object({
                score: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                status: Type.Optional(Type.String()),
                episodes_seen: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                episodes_total: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                date: Type.Optional(Type.String({ description: 'ISO8601 format' })),
              }),
            ]),
            { description: 'Last updated Anime' },
          ),
        ),
        manga: Type.Optional(
          Type.Array(
            Type.Intersect([
              Type.Object({ entry: Type.Optional(MangaMetaSchema) }),
              Type.Object({
                score: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                status: Type.Optional(Type.String()),
                chapters_read: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                chapters_total: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                volumes_read: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                volumes_total: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                date: Type.Optional(Type.String({ description: 'ISO8601 format' })),
              }),
            ]),
            { description: 'Last updated Manga' },
          ),
        ),
      }),
    ),
  },
  { ref: 'user_updates' },
)

export type UserUpdates = Static<typeof UserUpdatesSchema>

export const UserProfileSchema = Type.Object(
  {
    mal_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'MyAnimeList ID' }), Type.Null()]),
    ),
    username: Type.Optional(Type.String({ description: 'MyAnimeList Username' })),
    url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
    images: Type.Optional(UserImagesSchema),
    last_online: Type.Optional(
      Type.Union([Type.String({ description: 'Last Online Date ISO8601' }), Type.Null()]),
    ),
    gender: Type.Optional(Type.Union([Type.String({ description: 'User Gender' }), Type.Null()])),
    birthday: Type.Optional(
      Type.Union([Type.String({ description: 'Birthday Date ISO8601' }), Type.Null()]),
    ),
    location: Type.Optional(Type.Union([Type.String({ description: 'Location' }), Type.Null()])),
    joined: Type.Optional(
      Type.Union([Type.String({ description: 'Joined Date ISO8601' }), Type.Null()]),
    ),
  },
  { ref: 'user_profile' },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const UsersTempSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          mal_id: Type.Optional(Type.Integer({ description: 'MyAnimeList ID' })),
          username: Type.Optional(Type.String({ description: 'MyAnimeList Username' })),
          url: Type.Optional(Type.String({ description: 'MyAnimeList URL' })),
          images: Type.Optional(
            Type.Object(
              {
                jpg: Type.Optional(
                  Type.Object(
                    {
                      image_url: Type.Optional(
                        Type.String({ description: 'Image URL JPG (225x335)' }),
                      ),
                    },
                    { description: 'Available images in JPG' },
                  ),
                ),
                webp: Type.Optional(
                  Type.Object(
                    {
                      image_url: Type.Optional(
                        Type.String({ description: 'Image URL WEBP (225x335)' }),
                      ),
                    },
                    { description: 'Available images in WEBP' },
                  ),
                ),
              },
              { description: 'Images' },
            ),
          ),
          last_online: Type.Optional(Type.String({ description: 'Last Online Date ISO8601' })),
          gender: Type.Optional(Type.String({ description: 'User Gender' })),
          birthday: Type.Optional(Type.String({ description: 'Birthday Date ISO8601' })),
          location: Type.Optional(Type.String({ description: 'Location' })),
          joined: Type.Optional(Type.String({ description: 'Joined Date ISO8601' })),
          anime_stats: Type.Optional(
            Type.Object(
              {
                days_watched: Type.Optional(
                  Type.Number({ description: 'Number of days spent watching Anime' }),
                ),
                mean_score: Type.Optional(Type.Number({ description: 'Mean Score' })),
                watching: Type.Optional(Type.Integer({ description: 'Anime Watching' })),
                completed: Type.Optional(Type.Integer({ description: 'Anime Completed' })),
                on_hold: Type.Optional(Type.Integer({ description: 'Anime On-Hold' })),
                dropped: Type.Optional(Type.Integer({ description: 'Anime Dropped' })),
                plan_to_watch: Type.Optional(
                  Type.Integer({ description: 'Anime Planned to Watch' }),
                ),
                total_entries: Type.Optional(
                  Type.Integer({ description: 'Total Anime entries on User list' }),
                ),
                rewatched: Type.Optional(Type.Integer({ description: 'Anime re-watched' })),
                episodes_watched: Type.Optional(
                  Type.Integer({ description: 'Number of Anime Episodes Watched' }),
                ),
              },
              { description: 'Anime Stats' },
            ),
          ),
          manga_stats: Type.Optional(
            Type.Object(
              {
                days_read: Type.Optional(
                  Type.Number({ description: 'Number of days spent reading Manga' }),
                ),
                mean_score: Type.Optional(Type.Number({ description: 'Mean Score' })),
                reading: Type.Optional(Type.Integer({ description: 'Manga Reading' })),
                completed: Type.Optional(Type.Integer({ description: 'Manga Completed' })),
                on_hold: Type.Optional(Type.Integer({ description: 'Manga On-Hold' })),
                dropped: Type.Optional(Type.Integer({ description: 'Manga Dropped' })),
                plan_to_read: Type.Optional(Type.Integer({ description: 'Manga Planned to Read' })),
                total_entries: Type.Optional(
                  Type.Integer({ description: 'Total Manga entries on User list' }),
                ),
                reread: Type.Optional(Type.Integer({ description: 'Manga re-read' })),
                chapters_read: Type.Optional(
                  Type.Integer({ description: 'Number of Manga Chapters Read' }),
                ),
                volumes_read: Type.Optional(
                  Type.Integer({ description: 'Number of Manga Volumes Read' }),
                ),
              },
              { description: 'Manga Stats' },
            ),
          ),
          favorites: Type.Optional(
            Type.Object(
              {
                anime: Type.Optional(
                  Type.Array(EntryMetaSchema, { description: 'Favorite Anime' }),
                ),
                manga: Type.Optional(
                  Type.Array(EntryMetaSchema, { description: 'Favorite Manga' }),
                ),
                characters: Type.Optional(
                  Type.Array(EntryMetaSchema, { description: 'Favorite Characters' }),
                ),
                people: Type.Optional(
                  Type.Array(EntryMetaSchema, { description: 'Favorite People' }),
                ),
              },
              { description: 'Favorite entries' },
            ),
          ),
          about: Type.Optional(
            Type.String({
              description:
                'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'users_temp', description: 'Transform the resource into an array.' },
)

export type UsersTemp = Static<typeof UsersTempSchema>

export const UserStatisticsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        anime: Type.Optional(
          Type.Object(
            {
              days_watched: Type.Optional(
                Type.Number({ description: 'Number of days spent watching Anime' }),
              ),
              mean_score: Type.Optional(Type.Number({ description: 'Mean Score' })),
              watching: Type.Optional(Type.Integer({ description: 'Anime Watching' })),
              completed: Type.Optional(Type.Integer({ description: 'Anime Completed' })),
              on_hold: Type.Optional(Type.Integer({ description: 'Anime On-Hold' })),
              dropped: Type.Optional(Type.Integer({ description: 'Anime Dropped' })),
              plan_to_watch: Type.Optional(Type.Integer({ description: 'Anime Planned to Watch' })),
              total_entries: Type.Optional(
                Type.Integer({ description: 'Total Anime entries on User list' }),
              ),
              rewatched: Type.Optional(Type.Integer({ description: 'Anime re-watched' })),
              episodes_watched: Type.Optional(
                Type.Integer({ description: 'Number of Anime Episodes Watched' }),
              ),
            },
            { description: 'Anime Statistics' },
          ),
        ),
        manga: Type.Optional(
          Type.Object(
            {
              days_read: Type.Optional(
                Type.Number({ description: 'Number of days spent reading Manga' }),
              ),
              mean_score: Type.Optional(Type.Number({ description: 'Mean Score' })),
              reading: Type.Optional(Type.Integer({ description: 'Manga Reading' })),
              completed: Type.Optional(Type.Integer({ description: 'Manga Completed' })),
              on_hold: Type.Optional(Type.Integer({ description: 'Manga On-Hold' })),
              dropped: Type.Optional(Type.Integer({ description: 'Manga Dropped' })),
              plan_to_read: Type.Optional(Type.Integer({ description: 'Manga Planned to Read' })),
              total_entries: Type.Optional(
                Type.Integer({ description: 'Total Manga entries on User list' }),
              ),
              reread: Type.Optional(Type.Integer({ description: 'Manga re-read' })),
              chapters_read: Type.Optional(
                Type.Integer({ description: 'Number of Manga Chapters Read' }),
              ),
              volumes_read: Type.Optional(
                Type.Integer({ description: 'Number of Manga Volumes Read' }),
              ),
            },
            { description: 'Manga Statistics' },
          ),
        ),
      }),
    ),
  },
  { ref: 'user_statistics' },
)

export type UserStatistics = Static<typeof UserStatisticsSchema>

export const RecommendationsSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            mal_id: Type.Optional(
              Type.String({
                description:
                  "MAL IDs of recommendations is both of the MAL ID's with a `-` delimiter",
              }),
            ),
            entry: Type.Optional(
              Type.Array(Type.Union([AnimeMetaSchema, MangaMetaSchema]), {
                description: 'Array of 2 entries that are being recommended to each other',
              }),
            ),
            content: Type.Optional(
              Type.String({ description: 'Recommendation context provided by the user' }),
            ),
            user: Type.Optional(UserByIdSchema),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'recommendations', description: 'Recommendations' },
)

export type Recommendations = Static<typeof RecommendationsSchema>

export const EntryRecommendationsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        url: Type.Optional(Type.String({ description: 'Recommendation MyAnimeList URL' })),
        votes: Type.Optional(
          Type.Integer({ description: 'Number of users who have recommended this entry' }),
        ),
      }),
    ),
  },
  { ref: 'entry_recommendations', description: 'Entry Recommendations Resource' },
)

export type EntryRecommendations = Static<typeof EntryRecommendationsSchema>

export const AnimeReviewsSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Intersect([Type.Object({ user: Type.Optional(UserMetaSchema) }), AnimeReviewSchema]),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'anime_reviews', description: 'Anime Reviews Resource' },
)

export type AnimeReviews = Static<typeof AnimeReviewsSchema>

export const MangaReviewsSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Intersect([Type.Object({ user: Type.Optional(UserMetaSchema) }), MangaReviewSchema]),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'manga_reviews', description: 'Manga Reviews Resource' },
)

export type MangaReviews = Static<typeof MangaReviewsSchema>

export const StreamingLinksSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), url: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'streaming_links', description: 'Streaming links' },
)

export type StreamingLinks = Static<typeof StreamingLinksSchema>

export const AnimeUserupdatesSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            user: Type.Optional(UserMetaSchema),
            score: Type.Optional(
              Type.Union([Type.Integer({ description: 'User Score' }), Type.Null()]),
            ),
            status: Type.Optional(Type.String({ description: 'User list status' })),
            episodes_seen: Type.Optional(
              Type.Union([Type.Integer({ description: 'Number of episodes seen' }), Type.Null()]),
            ),
            episodes_total: Type.Optional(
              Type.Union([Type.Integer({ description: 'Total number of episodes' }), Type.Null()]),
            ),
            date: Type.Optional(Type.String({ description: 'Last updated date ISO8601' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'anime_userupdates', description: 'Anime User Updates Resource' },
)

export type AnimeUserupdates = Static<typeof AnimeUserupdatesSchema>

export const MangaUserupdatesSchema = Type.Intersect(
  [
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            user: Type.Optional(UserMetaSchema),
            score: Type.Optional(
              Type.Union([Type.Integer({ description: 'User Score' }), Type.Null()]),
            ),
            status: Type.Optional(Type.String({ description: 'User list status' })),
            volumes_read: Type.Optional(Type.Integer({ description: 'Number of volumes read' })),
            volumes_total: Type.Optional(Type.Integer({ description: 'Total number of volumes' })),
            chapters_read: Type.Optional(Type.Integer({ description: 'Number of chapters read' })),
            chapters_total: Type.Optional(
              Type.Integer({ description: 'Total number of chapters' }),
            ),
            date: Type.Optional(Type.String({ description: 'Last updated date ISO8601' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { ref: 'manga_userupdates', description: 'Manga User Updates Resource' },
)

export type MangaUserupdates = Static<typeof MangaUserupdatesSchema>

export const ContinuingParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const KidsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PreliminaryParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SfwParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SpoilersParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const UnapprovedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)

export const _400Response = {
  description: 'Error: Bad request. When required parameters were not supplied.',
}
