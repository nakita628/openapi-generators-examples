import { t } from 'elysia'

export const UserAnimeListStatusFilterSchema = t.UnionEnum(
  ['all', 'watching', 'completed', 'onhold', 'dropped', 'plantowatch'],
  { description: "User's anime list status filter options", default: undefined },
)

export const AnimeSearchQueryOrderbySchema = t.UnionEnum(
  [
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
  ],
  { description: 'Available Anime order_by properties', default: undefined },
)

export const AnimeSearchQueryRatingSchema = t.UnionEnum(['g', 'pg', 'pg13', 'r17', 'r', 'rx'], {
  description:
    'Available Anime audience ratings<br><br><b>Ratings</b><br><ul><li>G - All Ages</li><li>PG - Children</li><li>PG-13 - Teens 13 or older</li><li>R - 17+ (violence & profanity)</li><li>R+ - Mild Nudity</li><li>Rx - Hentai</li></ul>',
  default: undefined,
})

export const AnimeSearchQueryStatusSchema = t.UnionEnum(['airing', 'complete', 'upcoming'], {
  description: 'Available Anime statuses',
  default: undefined,
})

export const AnimeTypesSchema = t.UnionEnum(
  ['TV', 'OVA', 'Movie', 'Special', 'ONA', 'Music', 'CM', 'PV', 'TV Special'],
  { description: 'Anime Type', default: undefined },
)

export const AnimeSearchQueryTypeSchema = AnimeTypesSchema

export const CharactersSearchQueryOrderbySchema = t.UnionEnum(['mal_id', 'name', 'favorites'], {
  description: 'Available Character order_by properties',
  default: undefined,
})

export const ClubSearchQueryCategorySchema = t.UnionEnum(
  [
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
  ],
  { description: 'Club Search Query Category', default: undefined },
)

export const ClubSearchQueryOrderbySchema = t.UnionEnum(
  ['mal_id', 'name', 'members_count', 'created'],
  { description: 'Club Search Query OrderBy', default: undefined },
)

export const ClubSearchQueryTypeSchema = t.UnionEnum(['public', 'private', 'secret'], {
  description: 'Club Search Query Type',
  default: undefined,
})

export const UsersSearchQueryGenderSchema = t.UnionEnum(['any', 'male', 'female', 'nonbinary'], {
  description: 'Users Search Query Gender.',
  default: undefined,
})

export const GenreQueryFilterSchema = t.UnionEnum(
  ['genres', 'explicit_genres', 'themes', 'demographics'],
  { description: 'Filter genres by type', default: undefined },
)

export const MagazinesQueryOrderbySchema = t.UnionEnum(['mal_id', 'name', 'count'], {
  description: 'Order by magazine data',
  default: undefined,
})

export const UserMangaListStatusFilterSchema = t.UnionEnum(
  ['all', 'reading', 'completed', 'onhold', 'dropped', 'plantoread'],
  { description: "User's anime list status filter options", default: undefined },
)

export const MangaSearchQueryOrderbySchema = t.UnionEnum(
  [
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
  ],
  { description: 'Available Manga order_by properties', default: undefined },
)

export const MangaSearchQueryStatusSchema = t.UnionEnum(
  ['publishing', 'complete', 'hiatus', 'discontinued', 'upcoming'],
  { description: 'Available Manga statuses', default: undefined },
)

export const MangaSearchQueryTypeSchema = t.UnionEnum(
  ['manga', 'novel', 'lightnovel', 'oneshot', 'doujin', 'manhwa', 'manhua'],
  { description: 'Available Manga types', default: undefined },
)

export const PeopleSearchQueryOrderbySchema = t.UnionEnum(
  ['mal_id', 'name', 'birthday', 'favorites'],
  { description: 'Available People order_by properties', default: undefined },
)

export const ProducersQueryOrderbySchema = t.UnionEnum(
  ['mal_id', 'count', 'favorites', 'established'],
  { description: 'Producers Search Query Order By', default: undefined },
)

export const SearchQuerySortSchema = t.UnionEnum(['desc', 'asc'], {
  description: 'Search query sort direction',
  default: undefined,
})

export const TopAnimeFilterSchema = t.UnionEnum(
  ['airing', 'upcoming', 'bypopularity', 'favorite'],
  { description: 'Top items filter types', default: undefined },
)

export const TopMangaFilterSchema = t.UnionEnum(
  ['publishing', 'upcoming', 'bypopularity', 'favorite'],
  { description: 'Top items filter types', default: undefined },
)

export const TopReviewsTypeEnumSchema = t.UnionEnum(['anime', 'manga'], {
  description: 'The type of reviews to filter by. Defaults to anime.',
  default: undefined,
})

export const PaginationSchema = t.Object({
  pagination: t.Optional(
    t.Object({
      last_visible_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      has_next_page: t.Optional(t.Boolean()),
    }),
  ),
})

export const AnimeEpisodesSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            mal_id: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }),
            ),
            url: t.Optional(
              t.Union([
                t.String({
                  description:
                    "MyAnimeList URL. This is the URL of the episode's video. If there is no video url, this will be null.",
                }),
                t.Null(),
              ]),
            ),
            title: t.Optional(t.String({ description: 'Title' })),
            title_japanese: t.Optional(
              t.Union([t.String({ description: 'Title Japanese' }), t.Null()]),
            ),
            title_romanji: t.Optional(
              t.Union([t.String({ description: 'title_romanji' }), t.Null()]),
            ),
            aired: t.Optional(t.Union([t.String({ description: 'Aired Date ISO8601' }), t.Null()])),
            score: t.Optional(t.Unknown()),
            filler: t.Optional(t.Boolean({ description: 'Filler episode' })),
            recap: t.Optional(t.Boolean({ description: 'Recap episode' })),
            forum_url: t.Optional(
              t.Union([t.String({ description: 'Episode discussion forum URL' }), t.Null()]),
            ),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Anime Episodes Resource' },
)

export const CommonImagesSchema = t.Object({
  jpg: t.Optional(
    t.Object(
      { image_url: t.Optional(t.Union([t.String({ description: 'Image URL JPG' }), t.Null()])) },
      { description: 'Available images in JPG' },
    ),
  ),
})

export const NewsSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
        url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
        title: t.Optional(t.String({ description: 'Title' })),
        date: t.Optional(t.String({ description: 'Post Date ISO8601' })),
        author_username: t.Optional(t.String({ description: 'Author MyAnimeList Username' })),
        author_url: t.Optional(t.String({ description: 'Author Profile URL' })),
        forum_url: t.Optional(t.String({ description: 'Forum topic URL' })),
        images: t.Optional(CommonImagesSchema),
        comments: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Comment count' }),
        ),
        excerpt: t.Optional(t.String({ description: 'Excerpt' })),
      }),
    ),
  ),
})

export const AnimeNewsSchema = t.Intersect([PaginationSchema, NewsSchema], {
  description: 'Anime News Resource',
})

export const AnimeVideosEpisodesSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            mal_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'MyAnimeList ID or Episode Number',
              }),
            ),
            title: t.Optional(t.String({ description: 'Episode Title' })),
            episode: t.Optional(t.String({ description: 'Episode Subtitle' })),
            url: t.Optional(t.String({ description: 'Episode Page URL' })),
            images: t.Optional(CommonImagesSchema),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Anime Videos Episodes Resource' },
)

export const CharacterPicturesSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          image_url: t.Optional(
            t.Union([t.String({ description: 'Default JPG Image Size URL' }), t.Null()]),
          ),
          large_image_url: t.Optional(
            t.Union([t.String({ description: 'Large JPG Image Size URL' }), t.Null()]),
          ),
        }),
      ),
    ),
  },
  { description: 'Character Pictures' },
)

export const UserImagesSchema = t.Object({
  jpg: t.Optional(
    t.Object(
      { image_url: t.Optional(t.Union([t.String({ description: 'Image URL JPG' }), t.Null()])) },
      { description: 'Available images in JPG' },
    ),
  ),
  webp: t.Optional(
    t.Object(
      { image_url: t.Optional(t.Union([t.String({ description: 'Image URL WEBP' }), t.Null()])) },
      { description: 'Available images in WEBP' },
    ),
  ),
})

export const ClubMemberSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          username: t.Optional(t.String({ description: "User's username" })),
          url: t.Optional(t.String({ description: 'User URL' })),
          images: t.Optional(UserImagesSchema),
        }),
      ),
    ),
  },
  { description: 'Club Member' },
)

export const MangaNewsSchema = t.Intersect([PaginationSchema, NewsSchema], {
  description: 'Manga News Resource',
})

export const MangaImagesSchema = t.Object({
  jpg: t.Optional(
    t.Object(
      {
        image_url: t.Optional(t.Union([t.String({ description: 'Image URL JPG' }), t.Null()])),
        small_image_url: t.Optional(
          t.Union([t.String({ description: 'Small Image URL JPG' }), t.Null()]),
        ),
        large_image_url: t.Optional(
          t.Union([t.String({ description: 'Image URL JPG' }), t.Null()]),
        ),
      },
      { description: 'Available images in JPG' },
    ),
  ),
  webp: t.Optional(
    t.Object(
      {
        image_url: t.Optional(t.Union([t.String({ description: 'Image URL WEBP' }), t.Null()])),
        small_image_url: t.Optional(
          t.Union([t.String({ description: 'Small Image URL WEBP' }), t.Null()]),
        ),
        large_image_url: t.Optional(
          t.Union([t.String({ description: 'Image URL WEBP' }), t.Null()]),
        ),
      },
      { description: 'Available images in WEBP' },
    ),
  ),
})

export const MangaPicturesSchema = t.Object(
  { data: t.Optional(t.Array(MangaImagesSchema)) },
  { description: 'Manga Pictures' },
)

export const PeopleImagesSchema = t.Object({
  jpg: t.Optional(
    t.Object(
      { image_url: t.Optional(t.Union([t.String({ description: 'Image URL JPG' }), t.Null()])) },
      { description: 'Available images in JPG' },
    ),
  ),
})

export const PersonPicturesSchema = t.Object(
  { data: t.Optional(t.Array(PeopleImagesSchema)) },
  { description: 'Character Pictures' },
)

export const AnimeImagesSchema = t.Object({
  jpg: t.Optional(
    t.Object(
      {
        image_url: t.Optional(t.Union([t.String({ description: 'Image URL JPG' }), t.Null()])),
        small_image_url: t.Optional(
          t.Union([t.String({ description: 'Small Image URL JPG' }), t.Null()]),
        ),
        large_image_url: t.Optional(
          t.Union([t.String({ description: 'Image URL JPG' }), t.Null()]),
        ),
      },
      { description: 'Available images in JPG' },
    ),
  ),
  webp: t.Optional(
    t.Object(
      {
        image_url: t.Optional(t.Union([t.String({ description: 'Image URL WEBP' }), t.Null()])),
        small_image_url: t.Optional(
          t.Union([t.String({ description: 'Small Image URL WEBP' }), t.Null()]),
        ),
        large_image_url: t.Optional(
          t.Union([t.String({ description: 'Image URL WEBP' }), t.Null()]),
        ),
      },
      { description: 'Available images in WEBP' },
    ),
  ),
})

export const TrailerBaseSchema = t.Object(
  {
    youtube_id: t.Optional(t.Union([t.String({ description: 'YouTube ID' }), t.Null()])),
    url: t.Optional(t.Union([t.String({ description: 'YouTube URL' }), t.Null()])),
    embed_url: t.Optional(t.Union([t.String({ description: 'Parsed Embed URL' }), t.Null()])),
  },
  { description: 'Youtube Details' },
)

export const TitleSchema = t.Object({
  type: t.Optional(t.String({ description: 'Title type' })),
  title: t.Optional(t.String({ description: 'Title value' })),
})

export const DaterangeSchema = t.Object(
  {
    from: t.Optional(t.Union([t.String({ description: 'Date ISO8601' }), t.Null()])),
    to: t.Optional(t.Union([t.String({ description: 'Date ISO8601' }), t.Null()])),
    prop: t.Optional(
      t.Object(
        {
          from: t.Optional(
            t.Object(
              {
                day: t.Optional(
                  t.Union([t.Integer({ maximum: 9007199254740991, description: 'Day' }), t.Null()]),
                ),
                month: t.Optional(
                  t.Union([
                    t.Integer({ maximum: 9007199254740991, description: 'Month' }),
                    t.Null(),
                  ]),
                ),
                year: t.Optional(
                  t.Union([
                    t.Integer({ maximum: 9007199254740991, description: 'Year' }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Date Prop From' },
            ),
          ),
          to: t.Optional(
            t.Object(
              {
                day: t.Optional(
                  t.Union([t.Integer({ maximum: 9007199254740991, description: 'Day' }), t.Null()]),
                ),
                month: t.Optional(
                  t.Union([
                    t.Integer({ maximum: 9007199254740991, description: 'Month' }),
                    t.Null(),
                  ]),
                ),
                year: t.Optional(
                  t.Union([
                    t.Integer({ maximum: 9007199254740991, description: 'Year' }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Date Prop To' },
            ),
          ),
          string: t.Optional(t.Union([t.String({ description: 'Raw parsed string' }), t.Null()])),
        },
        { description: 'Date Prop' },
      ),
    ),
  },
  { description: 'Date range' },
)

export const BroadcastSchema = t.Object(
  {
    day: t.Optional(t.Union([t.String({ description: 'Day of the week' }), t.Null()])),
    time: t.Optional(t.Union([t.String({ description: 'Time in 24 hour format' }), t.Null()])),
    timezone: t.Optional(
      t.Union([
        t.String({
          description:
            'Timezone (Tz Database format https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)',
        }),
        t.Null(),
      ]),
    ),
    string: t.Optional(
      t.Union([t.String({ description: 'Raw parsed broadcast string' }), t.Null()]),
    ),
  },
  { description: 'Broadcast Details' },
)

export const MalUrlSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    type: t.Optional(t.String({ description: 'Type of resource' })),
    name: t.Optional(t.String({ description: 'Resource Name/Title' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
  },
  { description: 'Parsed URL Data' },
)

export const AnimeSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    images: t.Optional(AnimeImagesSchema),
    trailer: t.Optional(TrailerBaseSchema),
    approved: t.Optional(
      t.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: t.Optional(t.Array(TitleSchema, { description: 'All titles' })),
    title: t.Optional(t.String({ description: 'Title', deprecated: true })),
    title_english: t.Optional(
      t.Union([t.String({ description: 'English Title', deprecated: true }), t.Null()]),
    ),
    title_japanese: t.Optional(
      t.Union([t.String({ description: 'Japanese Title', deprecated: true }), t.Null()]),
    ),
    title_synonyms: t.Optional(
      t.Array(t.String(), { description: 'Other Titles', deprecated: true }),
    ),
    type: t.Optional(t.Union([AnimeTypesSchema, t.Null()])),
    source: t.Optional(
      t.Union([t.String({ description: 'Original Material/Source adapted from' }), t.Null()]),
    ),
    episodes: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Episode count' }), t.Null()]),
    ),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['Finished Airing', 'Currently Airing', 'Not yet aired'], {
          description: 'Airing status',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    airing: t.Optional(t.Boolean({ description: 'Airing boolean' })),
    aired: t.Optional(DaterangeSchema),
    duration: t.Optional(t.Union([t.String({ description: 'Parsed raw duration' }), t.Null()])),
    rating: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'G - All Ages',
            'PG - Children',
            'PG-13 - Teens 13 or older',
            'R - 17+ (violence & profanity)',
            'R+ - Mild Nudity',
            'Rx - Hentai',
          ],
          { description: 'Anime audience rating', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    score: t.Optional(t.Union([t.Number({ format: 'float', description: 'Score' }), t.Null()])),
    scored_by: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Number of users' }), t.Null()]),
    ),
    rank: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Ranking' }), t.Null()]),
    ),
    popularity: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Popularity' }), t.Null()]),
    ),
    members: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have added this entry to their list',
        }),
        t.Null(),
      ]),
    ),
    favorites: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have favorited this entry',
        }),
        t.Null(),
      ]),
    ),
    synopsis: t.Optional(t.Union([t.String({ description: 'Synopsis' }), t.Null()])),
    background: t.Optional(t.Union([t.String({ description: 'Background' }), t.Null()])),
    season: t.Optional(
      t.Union([
        t.UnionEnum(['summer', 'winter', 'spring', 'fall'], {
          description: 'Season',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    year: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Year' }), t.Null()]),
    ),
    broadcast: t.Optional(BroadcastSchema),
    producers: t.Optional(t.Array(MalUrlSchema)),
    licensors: t.Optional(t.Array(MalUrlSchema)),
    studios: t.Optional(t.Array(MalUrlSchema)),
    genres: t.Optional(t.Array(MalUrlSchema)),
    explicit_genres: t.Optional(t.Array(MalUrlSchema)),
    themes: t.Optional(t.Array(MalUrlSchema)),
    demographics: t.Optional(t.Array(MalUrlSchema)),
  },
  { description: 'Anime Resource' },
)

export const MangaSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    images: t.Optional(MangaImagesSchema),
    approved: t.Optional(
      t.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: t.Optional(t.Array(TitleSchema, { description: 'All Titles' })),
    title: t.Optional(t.String({ description: 'Title', deprecated: true })),
    title_english: t.Optional(
      t.Union([t.String({ description: 'English Title', deprecated: true }), t.Null()]),
    ),
    title_japanese: t.Optional(
      t.Union([t.String({ description: 'Japanese Title', deprecated: true }), t.Null()]),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(
          ['Manga', 'Novel', 'Light Novel', 'One-shot', 'Doujinshi', 'Manhua', 'Manhwa', 'OEL'],
          { description: 'Manga Type', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    chapters: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Chapter count' }), t.Null()]),
    ),
    volumes: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Volume count' }), t.Null()]),
    ),
    status: t.Optional(
      t.UnionEnum(['Finished', 'Publishing', 'On Hiatus', 'Discontinued', 'Not yet published'], {
        description: 'Publishing status',
        default: undefined,
      }),
    ),
    publishing: t.Optional(t.Boolean({ description: 'Publishing boolean' })),
    published: t.Optional(DaterangeSchema),
    score: t.Optional(t.Union([t.Number({ format: 'float', description: 'Score' }), t.Null()])),
    scored_by: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Number of users' }), t.Null()]),
    ),
    rank: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Ranking' }), t.Null()]),
    ),
    popularity: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Popularity' }), t.Null()]),
    ),
    members: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have added this entry to their list',
        }),
        t.Null(),
      ]),
    ),
    favorites: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have favorited this entry',
        }),
        t.Null(),
      ]),
    ),
    synopsis: t.Optional(t.Union([t.String({ description: 'Synopsis' }), t.Null()])),
    background: t.Optional(t.Union([t.String({ description: 'Background' }), t.Null()])),
    authors: t.Optional(t.Array(MalUrlSchema)),
    serializations: t.Optional(t.Array(MalUrlSchema)),
    genres: t.Optional(t.Array(MalUrlSchema)),
    explicit_genres: t.Optional(t.Array(MalUrlSchema)),
    themes: t.Optional(t.Array(MalUrlSchema)),
    demographics: t.Optional(t.Array(MalUrlSchema)),
  },
  { description: 'Manga Resource' },
)

export const CharacterImagesSchema = t.Object({
  jpg: t.Optional(
    t.Object(
      {
        image_url: t.Optional(t.Union([t.String({ description: 'Image URL JPG' }), t.Null()])),
        small_image_url: t.Optional(
          t.Union([t.String({ description: 'Small Image URL JPG' }), t.Null()]),
        ),
      },
      { description: 'Available images in JPG' },
    ),
  ),
  webp: t.Optional(
    t.Object(
      {
        image_url: t.Optional(t.Union([t.String({ description: 'Image URL WEBP' }), t.Null()])),
        small_image_url: t.Optional(
          t.Union([t.String({ description: 'Small Image URL WEBP' }), t.Null()]),
        ),
      },
      { description: 'Available images in WEBP' },
    ),
  ),
})

export const CharacterSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    images: t.Optional(CharacterImagesSchema),
    name: t.Optional(t.String({ description: 'Name' })),
    name_kanji: t.Optional(t.Union([t.String({ description: 'Name' }), t.Null()])),
    nicknames: t.Optional(t.Array(t.String(), { description: 'Other Names' })),
    favorites: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of users who have favorited this entry',
      }),
    ),
    about: t.Optional(t.Union([t.String({ description: 'Biography' }), t.Null()])),
  },
  { description: 'Character Resource' },
)

export const PersonSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    website_url: t.Optional(t.Union([t.String({ description: "Person's website URL" }), t.Null()])),
    images: t.Optional(PeopleImagesSchema),
    name: t.Optional(t.String({ description: 'Name' })),
    given_name: t.Optional(t.Union([t.String({ description: 'Given Name' }), t.Null()])),
    family_name: t.Optional(t.Union([t.String({ description: 'Family Name' }), t.Null()])),
    alternate_names: t.Optional(t.Array(t.String(), { description: 'Other Names' })),
    birthday: t.Optional(t.Union([t.String({ description: 'Birthday Date ISO8601' }), t.Null()])),
    favorites: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of users who have favorited this entry',
      }),
    ),
    about: t.Optional(t.Union([t.String({ description: 'Biography' }), t.Null()])),
  },
  { description: 'Person Resource' },
)

export const RandomSchema = t.Object(
  { data: t.Optional(t.Array(t.Union([AnimeSchema, MangaSchema, CharacterSchema, PersonSchema]))) },
  { description: 'Random Resources' },
)

export const PaginationPlusSchema = t.Object({
  pagination: t.Optional(
    t.Object({
      last_visible_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      has_next_page: t.Optional(t.Boolean()),
      current_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      items: t.Optional(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    }),
  ),
})

export const SchedulesSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(AnimeSchema)) }), PaginationPlusSchema],
  { description: 'Anime resources currently airing' },
)

export const UsersSearchSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
            username: t.Optional(t.String({ description: 'MyAnimeList Username' })),
            images: t.Optional(UserImagesSchema),
            last_online: t.Optional(t.String({ description: 'Last Online Date ISO8601' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'User Results' },
)

export const SeasonsSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Year' })),
          seasons: t.Optional(t.Array(t.String(), { description: 'List of available seasons' })),
        }),
      ),
    ),
  },
  { description: 'List of available seasons' },
)

export const AnimeReviewSchema = t.Object({
  mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
  url: t.Optional(t.String({ description: 'MyAnimeList review URL' })),
  type: t.Optional(t.String({ description: 'Entry type' })),
  reactions: t.Optional(
    t.Object(
      {
        overall: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Overall reaction count' }),
        ),
        nice: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Nice reaction count' }),
        ),
        love_it: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Love it reaction count' }),
        ),
        funny: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Funny reaction count' }),
        ),
        confusing: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Confusing reaction count' }),
        ),
        informative: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Informative reaction count' }),
        ),
        well_written: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Well written reaction count' }),
        ),
        creative: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Creative reaction count' }),
        ),
      },
      { description: 'User reaction count on the review' },
    ),
  ),
  date: t.Optional(t.String({ description: 'Review created date ISO8601' })),
  review: t.Optional(t.String({ description: 'Review content' })),
  score: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of user votes on the Review' }),
  ),
  tags: t.Optional(t.Array(t.String(), { description: 'Review tags' })),
  is_spoiler: t.Optional(t.Boolean({ description: 'The review contains spoiler' })),
  is_preliminary: t.Optional(
    t.Boolean({ description: 'The review was made before the entry was completed' }),
  ),
  episodes_watched: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of episodes watched' }),
  ),
})

export const MangaReviewSchema = t.Object({
  mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
  url: t.Optional(t.String({ description: 'MyAnimeList review URL' })),
  type: t.Optional(t.String({ description: 'Entry type' })),
  reactions: t.Optional(
    t.Object(
      {
        overall: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Overall reaction count' }),
        ),
        nice: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Nice reaction count' }),
        ),
        love_it: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Love it reaction count' }),
        ),
        funny: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Funny reaction count' }),
        ),
        confusing: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Confusing reaction count' }),
        ),
        informative: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Informative reaction count' }),
        ),
        well_written: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Well written reaction count' }),
        ),
        creative: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Creative reaction count' }),
        ),
      },
      { description: 'User reaction count on the review' },
    ),
  ),
  date: t.Optional(t.String({ description: 'Review created date ISO8601' })),
  review: t.Optional(t.String({ description: 'Review content' })),
  score: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of user votes on the Review' }),
  ),
  tags: t.Optional(t.Array(t.String(), { description: 'Review tags' })),
  is_spoiler: t.Optional(t.Boolean({ description: 'The review contains spoiler' })),
  is_preliminary: t.Optional(
    t.Boolean({ description: 'The review was made before the entry was completed' }),
  ),
})

export const ReviewsCollectionSchema = t.Object(
  { data: t.Optional(t.Array(t.Union([AnimeReviewSchema, MangaReviewSchema]))) },
  { description: 'Anime & Manga Reviews Resource' },
)

export const UserMetaSchema = t.Object({
  username: t.Optional(t.String({ description: 'MyAnimeList Username' })),
  url: t.Optional(t.String({ description: 'MyAnimeList Profile URL' })),
  images: t.Optional(UserImagesSchema),
})

export const UserFriendsSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ user: t.Optional(UserMetaSchema) }),
            t.Object({
              last_online: t.Optional(t.String({ description: 'Last Online Date ISO8601 format' })),
              friends_since: t.Optional(
                t.String({ description: 'Friends Since Date ISO8601 format' }),
              ),
            }),
          ]),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'User Friends' },
)

export const UserClubsSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            mal_id: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }),
            ),
            name: t.Optional(t.String({ description: 'Club Name' })),
            url: t.Optional(t.String({ description: 'Club URL' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'User Clubs' },
)

export const AnimeMetaSchema = t.Object({
  mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
  url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
  images: t.Optional(AnimeImagesSchema),
  title: t.Optional(t.String({ description: 'Entry title' })),
})

export const WatchEpisodesSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            entry: t.Optional(AnimeMetaSchema),
            episodes: t.Optional(
              t.Array(
                t.Object({
                  mal_id: t.Optional(t.String({ description: 'MyAnimeList ID' })),
                  url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
                  title: t.Optional(t.String({ description: 'Episode Title' })),
                  premium: t.Optional(t.Boolean({ description: 'For MyAnimeList Premium Users' })),
                }),
                { description: 'Recent Episodes (max 2 listed)' },
              ),
            ),
            region_locked: t.Optional(t.Boolean({ description: 'Region Locked Episode' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Watch Episodes' },
)

export const TrailerImagesSchema = t.Object(
  {
    images: t.Optional(
      t.Object({
        image_url: t.Optional(
          t.Union([t.String({ description: 'Default Image Size URL (120x90)' }), t.Null()]),
        ),
        small_image_url: t.Optional(
          t.Union([t.String({ description: 'Small Image Size URL (640x480)' }), t.Null()]),
        ),
        medium_image_url: t.Optional(
          t.Union([t.String({ description: 'Medium Image Size URL (320x180)' }), t.Null()]),
        ),
        large_image_url: t.Optional(
          t.Union([t.String({ description: 'Large Image Size URL (480x360)' }), t.Null()]),
        ),
        maximum_image_url: t.Optional(
          t.Union([t.String({ description: 'Maximum Image Size URL (1280x720)' }), t.Null()]),
        ),
      }),
    ),
  },
  { description: 'Youtube Images' },
)

export const TrailerSchema = t.Intersect([TrailerBaseSchema, TrailerImagesSchema], {
  description: 'Youtube Details',
})

export const WatchPromosSchema = t.Intersect(
  [
    PaginationSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            title: t.Optional(t.String({ description: 'Promo Title' })),
            entry: t.Optional(AnimeMetaSchema),
            trailer: t.Optional(TrailerSchema),
          }),
        ),
      ),
    }),
  ],
  { description: 'Watch Promos' },
)

export const AnimeCharactersSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          character: t.Optional(
            t.Object(
              {
                mal_id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }),
                ),
                url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
                images: t.Optional(CharacterImagesSchema),
                name: t.Optional(t.String({ description: 'Character Name' })),
              },
              { description: 'Character details' },
            ),
          ),
          role: t.Optional(t.String({ description: "Character's Role" })),
          voice_actors: t.Optional(
            t.Array(
              t.Object({
                person: t.Optional(
                  t.Object({
                    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    url: t.Optional(t.String()),
                    images: t.Optional(PeopleImagesSchema),
                    name: t.Optional(t.String()),
                  }),
                ),
                language: t.Optional(t.String()),
              }),
            ),
          ),
        }),
      ),
    ),
  },
  { description: 'Anime Characters Resource' },
)

export const AnimeSearchSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(AnimeSchema)) }), PaginationPlusSchema],
  { description: 'Anime Collection Resource' },
)

export const AnimeEpisodeSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    title: t.Optional(t.String({ description: 'Title' })),
    title_japanese: t.Optional(t.Union([t.String({ description: 'Title Japanese' }), t.Null()])),
    title_romanji: t.Optional(t.Union([t.String({ description: 'title_romanji' }), t.Null()])),
    duration: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Episode duration in seconds' }),
        t.Null(),
      ]),
    ),
    aired: t.Optional(t.Union([t.String({ description: 'Aired Date ISO8601' }), t.Null()])),
    filler: t.Optional(t.Boolean({ description: 'Filler episode' })),
    recap: t.Optional(t.Boolean({ description: 'Recap episode' })),
    synopsis: t.Optional(t.Union([t.String({ description: 'Episode Synopsis' }), t.Null()])),
  },
  { description: 'Anime Episode Resource' },
)

export const AnimeFullSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    images: t.Optional(AnimeImagesSchema),
    trailer: t.Optional(TrailerBaseSchema),
    approved: t.Optional(
      t.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: t.Optional(t.Array(TitleSchema, { description: 'All titles' })),
    title: t.Optional(t.String({ description: 'Title', deprecated: true })),
    title_english: t.Optional(
      t.Union([t.String({ description: 'English Title', deprecated: true }), t.Null()]),
    ),
    title_japanese: t.Optional(
      t.Union([t.String({ description: 'Japanese Title', deprecated: true }), t.Null()]),
    ),
    title_synonyms: t.Optional(
      t.Array(t.String(), { description: 'Other Titles', deprecated: true }),
    ),
    type: t.Optional(t.Union([AnimeTypesSchema, t.Null()])),
    source: t.Optional(
      t.Union([t.String({ description: 'Original Material/Source adapted from' }), t.Null()]),
    ),
    episodes: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Episode count' }), t.Null()]),
    ),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['Finished Airing', 'Currently Airing', 'Not yet aired'], {
          description: 'Airing status',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    airing: t.Optional(t.Boolean({ description: 'Airing boolean' })),
    aired: t.Optional(DaterangeSchema),
    duration: t.Optional(t.Union([t.String({ description: 'Parsed raw duration' }), t.Null()])),
    rating: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'G - All Ages',
            'PG - Children',
            'PG-13 - Teens 13 or older',
            'R - 17+ (violence & profanity)',
            'R+ - Mild Nudity',
            'Rx - Hentai',
          ],
          { description: 'Anime audience rating', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    score: t.Optional(t.Union([t.Number({ format: 'float', description: 'Score' }), t.Null()])),
    scored_by: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Number of users' }), t.Null()]),
    ),
    rank: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Ranking' }), t.Null()]),
    ),
    popularity: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Popularity' }), t.Null()]),
    ),
    members: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have added this entry to their list',
        }),
        t.Null(),
      ]),
    ),
    favorites: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have favorited this entry',
        }),
        t.Null(),
      ]),
    ),
    synopsis: t.Optional(t.Union([t.String({ description: 'Synopsis' }), t.Null()])),
    background: t.Optional(t.Union([t.String({ description: 'Background' }), t.Null()])),
    season: t.Optional(
      t.Union([
        t.UnionEnum(['summer', 'winter', 'spring', 'fall'], {
          description: 'Season',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    year: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Year' }), t.Null()]),
    ),
    broadcast: t.Optional(BroadcastSchema),
    producers: t.Optional(t.Array(MalUrlSchema)),
    licensors: t.Optional(t.Array(MalUrlSchema)),
    studios: t.Optional(t.Array(MalUrlSchema)),
    genres: t.Optional(t.Array(MalUrlSchema)),
    explicit_genres: t.Optional(t.Array(MalUrlSchema)),
    themes: t.Optional(t.Array(MalUrlSchema)),
    demographics: t.Optional(t.Array(MalUrlSchema)),
    relations: t.Optional(
      t.Array(
        t.Object({
          relation: t.Optional(t.String({ description: 'Relation type' })),
          entry: t.Optional(t.Array(MalUrlSchema)),
        }),
      ),
    ),
    theme: t.Optional(
      t.Object({
        openings: t.Optional(t.Array(t.String())),
        endings: t.Optional(t.Array(t.String())),
      }),
    ),
    external: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
    streaming: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  },
  { description: 'Full anime Resource' },
)

export const AnimeRelationsSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          relation: t.Optional(t.String({ description: 'Relation type' })),
          entry: t.Optional(t.Array(MalUrlSchema)),
        }),
      ),
    ),
  },
  { description: 'Anime Relations' },
)

export const AnimeStaffSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          person: t.Optional(
            t.Object(
              {
                mal_id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }),
                ),
                url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
                images: t.Optional(PeopleImagesSchema),
                name: t.Optional(t.String({ description: 'Name' })),
              },
              { description: 'Person details' },
            ),
          ),
          positions: t.Optional(t.Array(t.String(), { description: 'Staff Positions' })),
        }),
      ),
    ),
  },
  { description: 'Anime Staff Resource' },
)

export const AnimeStatisticsSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        watching: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users watching the resource',
          }),
        ),
        completed: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have completed the resource',
          }),
        ),
        on_hold: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have put the resource on hold',
          }),
        ),
        dropped: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have dropped the resource',
          }),
        ),
        plan_to_watch: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have planned to watch the resource',
          }),
        ),
        total: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Total number of users who have the resource added to their lists',
          }),
        ),
        scores: t.Optional(
          t.Array(
            t.Object({
              score: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Scoring value' }),
              ),
              votes: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of votes for this score',
                }),
              ),
              percentage: t.Optional(
                t.Number({ format: 'float', description: 'Percentage of votes for this score' }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { description: 'Anime Statistics Resource' },
)

export const AnimeThemesSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        openings: t.Optional(t.Array(t.String())),
        endings: t.Optional(t.Array(t.String())),
      }),
    ),
  },
  { description: 'Anime Opening and Ending Themes' },
)

export const AnimeVideosSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        promo: t.Optional(
          t.Array(
            t.Object({
              title: t.Optional(t.String({ description: 'Title' })),
              trailer: t.Optional(TrailerSchema),
            }),
          ),
        ),
        episodes: t.Optional(
          t.Array(
            t.Object({
              mal_id: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }),
              ),
              url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
              title: t.Optional(t.String({ description: 'Title' })),
              episode: t.Optional(t.String({ description: 'Episode' })),
              images: t.Optional(CommonImagesSchema),
            }),
          ),
        ),
        music_videos: t.Optional(
          t.Array(
            t.Object({
              title: t.Optional(t.String({ description: 'Title' })),
              video: t.Optional(TrailerSchema),
              meta: t.Optional(
                t.Object({
                  title: t.Optional(t.Union([t.String(), t.Null()])),
                  author: t.Optional(t.Union([t.String(), t.Null()])),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { description: 'Anime Videos Resource' },
)

export const CharacterAnimeSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          role: t.Optional(t.String({ description: "Character's Role" })),
          anime: t.Optional(AnimeMetaSchema),
        }),
      ),
    ),
  },
  { description: 'Character casted in anime' },
)

export const CharactersSearchSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(CharacterSchema)) }), PaginationPlusSchema],
  { description: 'Characters Search Resource' },
)

export const MangaMetaSchema = t.Object({
  mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
  url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
  images: t.Optional(MangaImagesSchema),
  title: t.Optional(t.String({ description: 'Entry title' })),
})

export const PersonMetaSchema = t.Object({
  mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
  url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
  images: t.Optional(PeopleImagesSchema),
  name: t.Optional(t.String({ description: 'Entry name' })),
})

export const CharacterFullSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    images: t.Optional(CharacterImagesSchema),
    name: t.Optional(t.String({ description: 'Name' })),
    name_kanji: t.Optional(t.Union([t.String({ description: 'Name' }), t.Null()])),
    nicknames: t.Optional(t.Array(t.String(), { description: 'Other Names' })),
    favorites: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of users who have favorited this entry',
      }),
    ),
    about: t.Optional(t.Union([t.String({ description: 'Biography' }), t.Null()])),
    anime: t.Optional(
      t.Array(
        t.Object({
          role: t.Optional(t.String({ description: "Character's Role" })),
          anime: t.Optional(AnimeMetaSchema),
        }),
      ),
    ),
    manga: t.Optional(
      t.Array(
        t.Object({
          role: t.Optional(t.String({ description: "Character's Role" })),
          manga: t.Optional(MangaMetaSchema),
        }),
      ),
    ),
    voices: t.Optional(
      t.Array(
        t.Object({
          language: t.Optional(t.String({ description: "Character's Role" })),
          person: t.Optional(PersonMetaSchema),
        }),
      ),
    ),
  },
  { description: 'Character Resource' },
)

export const CharacterMangaSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          role: t.Optional(t.String({ description: "Character's Role" })),
          manga: t.Optional(MangaMetaSchema),
        }),
      ),
    ),
  },
  { description: 'Character casted in manga' },
)

export const CharacterVoiceActorsSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          language: t.Optional(t.String({ description: "Character's Role" })),
          person: t.Optional(PersonMetaSchema),
        }),
      ),
    ),
  },
  { description: 'Character voice actors' },
)

export const ClubSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    name: t.Optional(t.String({ description: 'Club name' })),
    url: t.Optional(t.String({ description: 'Club URL' })),
    images: t.Optional(CommonImagesSchema),
    members: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of club members' }),
    ),
    category: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Club Category', default: undefined },
      ),
    ),
    created: t.Optional(t.String({ description: 'Date Created ISO8601' })),
    access: t.Optional(
      t.UnionEnum(['public', 'private', 'secret'], {
        description: 'Club access',
        default: undefined,
      }),
    ),
  },
  { description: 'Club Resource' },
)

export const ClubsSearchSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(ClubSchema)) }), PaginationSchema],
  { description: 'Clubs Search Resource' },
)

export const ClubRelationsSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        anime: t.Optional(t.Array(MalUrlSchema)),
        manga: t.Optional(t.Array(MalUrlSchema)),
        characters: t.Optional(t.Array(MalUrlSchema)),
      }),
    ),
  },
  { description: 'Club Relations' },
)

export const ClubStaffSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          url: t.Optional(t.String({ description: 'User URL' })),
          username: t.Optional(t.String({ description: "User's username" })),
        }),
      ),
    ),
  },
  { description: 'Club Staff Resource' },
)

export const MalUrl2Schema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    type: t.Optional(t.String({ description: 'Type of resource' })),
    title: t.Optional(t.String({ description: 'Resource Name/Title' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
  },
  { description: 'Parsed URL Data' },
)

export const EntryMetaSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    image_url: t.Optional(t.String({ description: 'Image URL' })),
    name: t.Optional(t.String({ description: 'Entry Name/Title' })),
  },
  { description: 'Entry Meta data' },
)

export const RelationSchema = t.Object(
  {
    relation: t.Optional(t.String({ description: 'Relation type' })),
    entry: t.Optional(t.Array(MalUrlSchema, { description: 'Related entries' })),
  },
  { description: 'Related resources' },
)

export const UserByIdSchema = t.Object(
  {
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    username: t.Optional(t.String({ description: 'MyAnimeList Username' })),
  },
  { description: 'User Meta By ID' },
)

export const CharacterMetaSchema = t.Object({
  mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
  url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
  images: t.Optional(CharacterImagesSchema),
  name: t.Optional(t.String({ description: 'Entry name' })),
})

export const ExternalLinksSchema = t.Object(
  {
    data: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  },
  { description: 'External links' },
)

export const ForumSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          mal_id: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }),
          ),
          url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
          title: t.Optional(t.String({ description: 'Title' })),
          date: t.Optional(t.String({ description: 'Post Date ISO8601' })),
          author_username: t.Optional(t.String({ description: 'Author MyAnimeList Username' })),
          author_url: t.Optional(t.String({ description: 'Author Profile URL' })),
          comments: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Comment count' }),
          ),
          last_comment: t.Optional(
            t.Object(
              {
                url: t.Optional(t.String({ description: 'Last comment URL' })),
                author_username: t.Optional(
                  t.String({ description: 'Author MyAnimeList Username' }),
                ),
                author_url: t.Optional(t.String({ description: 'Author Profile URL' })),
                date: t.Optional(
                  t.Union([
                    t.String({ description: 'Last comment date posted ISO8601' }),
                    t.Null(),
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
  { description: 'Forum Resource' },
)

export const GenreSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    name: t.Optional(t.String({ description: 'Genre Name' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, description: "Genre's entry count" })),
  },
  { description: 'Genre Resource' },
)

export const GenresSchema = t.Object(
  { data: t.Optional(t.Array(GenreSchema)) },
  { description: 'Genres Collection Resource' },
)

export const MagazineSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    name: t.Optional(t.String({ description: 'Magazine Name' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Magazine's manga count" }),
    ),
  },
  { description: 'Magazine Resource' },
)

export const MagazinesSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(MagazineSchema)) }), PaginationSchema],
  { description: 'Magazine Collection Resource' },
)

export const MangaCharactersSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          character: t.Optional(CharacterMetaSchema),
          role: t.Optional(t.String({ description: "Character's Role" })),
        }),
      ),
    ),
  },
  { description: 'Manga Characters Resource' },
)

export const MangaSearchSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(MangaSchema)) }), PaginationPlusSchema],
  { description: 'Manga Search Resource' },
)

export const MangaFullSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    images: t.Optional(MangaImagesSchema),
    approved: t.Optional(
      t.Boolean({ description: 'Whether the entry is pending approval on MAL or not' }),
    ),
    titles: t.Optional(t.Array(TitleSchema, { description: 'All Titles' })),
    title: t.Optional(t.String({ description: 'Title', deprecated: true })),
    title_english: t.Optional(
      t.Union([t.String({ description: 'English Title', deprecated: true }), t.Null()]),
    ),
    title_japanese: t.Optional(
      t.Union([t.String({ description: 'Japanese Title', deprecated: true }), t.Null()]),
    ),
    title_synonyms: t.Optional(
      t.Array(t.String(), { description: 'Other Titles', deprecated: true }),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(
          ['Manga', 'Novel', 'Light Novel', 'One-shot', 'Doujinshi', 'Manhua', 'Manhwa', 'OEL'],
          { description: 'Manga Type', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    chapters: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Chapter count' }), t.Null()]),
    ),
    volumes: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Volume count' }), t.Null()]),
    ),
    status: t.Optional(
      t.UnionEnum(['Finished', 'Publishing', 'On Hiatus', 'Discontinued', 'Not yet published'], {
        description: 'Publishing status',
        default: undefined,
      }),
    ),
    publishing: t.Optional(t.Boolean({ description: 'Publishing boolean' })),
    published: t.Optional(DaterangeSchema),
    score: t.Optional(t.Union([t.Number({ format: 'float', description: 'Score' }), t.Null()])),
    scored_by: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Number of users' }), t.Null()]),
    ),
    rank: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Ranking' }), t.Null()]),
    ),
    popularity: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Popularity' }), t.Null()]),
    ),
    members: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have added this entry to their list',
        }),
        t.Null(),
      ]),
    ),
    favorites: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of users who have favorited this entry',
        }),
        t.Null(),
      ]),
    ),
    synopsis: t.Optional(t.Union([t.String({ description: 'Synopsis' }), t.Null()])),
    background: t.Optional(t.Union([t.String({ description: 'Background' }), t.Null()])),
    authors: t.Optional(t.Array(MalUrlSchema)),
    serializations: t.Optional(t.Array(MalUrlSchema)),
    genres: t.Optional(t.Array(MalUrlSchema)),
    explicit_genres: t.Optional(t.Array(MalUrlSchema)),
    themes: t.Optional(t.Array(MalUrlSchema)),
    demographics: t.Optional(t.Array(MalUrlSchema)),
    relations: t.Optional(
      t.Array(
        t.Object({
          relation: t.Optional(t.String({ description: 'Relation type' })),
          entry: t.Optional(t.Array(MalUrlSchema)),
        }),
      ),
    ),
    external: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  },
  { description: 'Manga Resource' },
)

export const MangaStatisticsSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        reading: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users reading the resource',
          }),
        ),
        completed: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have completed the resource',
          }),
        ),
        on_hold: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have put the resource on hold',
          }),
        ),
        dropped: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have dropped the resource',
          }),
        ),
        plan_to_read: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of users who have planned to read the resource',
          }),
        ),
        total: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Total number of users who have the resource added to their lists',
          }),
        ),
        scores: t.Optional(
          t.Array(
            t.Object({
              score: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Scoring value' }),
              ),
              votes: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of votes for this score',
                }),
              ),
              percentage: t.Optional(
                t.Number({ format: 'float', description: 'Percentage of votes for this score' }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { description: 'Manga Statistics Resource' },
)

export const MoreinfoSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        moreinfo: t.Optional(
          t.Union([t.String({ description: 'Additional information on the entry' }), t.Null()]),
        ),
      }),
    ),
  },
  { description: 'More Info Resource' },
)

export const PersonAnimeSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          position: t.Optional(t.String({ description: "Person's position" })),
          anime: t.Optional(AnimeMetaSchema),
        }),
      ),
    ),
  },
  { description: 'Person anime staff positions' },
)

export const PeopleSearchSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(PersonSchema)) }), PaginationPlusSchema],
  { description: 'People Search' },
)

export const PersonFullSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    website_url: t.Optional(t.Union([t.String({ description: "Person's website URL" }), t.Null()])),
    images: t.Optional(PeopleImagesSchema),
    name: t.Optional(t.String({ description: 'Name' })),
    given_name: t.Optional(t.Union([t.String({ description: 'Given Name' }), t.Null()])),
    family_name: t.Optional(t.Union([t.String({ description: 'Family Name' }), t.Null()])),
    alternate_names: t.Optional(t.Array(t.String(), { description: 'Other Names' })),
    birthday: t.Optional(t.Union([t.String({ description: 'Birthday Date ISO8601' }), t.Null()])),
    favorites: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of users who have favorited this entry',
      }),
    ),
    about: t.Optional(t.Union([t.String({ description: 'Biography' }), t.Null()])),
    anime: t.Optional(
      t.Array(
        t.Object({
          position: t.Optional(t.String({ description: "Person's position" })),
          anime: t.Optional(AnimeMetaSchema),
        }),
      ),
    ),
    manga: t.Optional(
      t.Array(
        t.Object({
          position: t.Optional(t.String({ description: "Person's position" })),
          manga: t.Optional(MangaMetaSchema),
        }),
      ),
    ),
    voices: t.Optional(
      t.Array(
        t.Object({
          role: t.Optional(t.String({ description: "Person's Character's role in the anime" })),
          anime: t.Optional(AnimeMetaSchema),
          character: t.Optional(CharacterMetaSchema),
        }),
      ),
    ),
  },
  { description: 'Person Resource' },
)

export const PersonMangaSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          position: t.Optional(t.String({ description: "Person's position" })),
          manga: t.Optional(MangaMetaSchema),
        }),
      ),
    ),
  },
  { description: "Person's mangaography" },
)

export const PersonVoiceActingRolesSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          role: t.Optional(t.String({ description: "Person's Character's role in the anime" })),
          anime: t.Optional(AnimeMetaSchema),
          character: t.Optional(CharacterMetaSchema),
        }),
      ),
    ),
  },
  { description: "Person's voice acting roles" },
)

export const PicturesSchema = t.Object(
  { data: t.Optional(t.Array(t.Object({ images: t.Optional(AnimeImagesSchema) }))) },
  { description: 'Pictures Resource' },
)

export const PicturesVariantsSchema = t.Object(
  { data: t.Optional(t.Array(t.Object({ images: t.Optional(CommonImagesSchema) }))) },
  { description: 'Pictures Resource' },
)

export const ProducerSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    titles: t.Optional(t.Array(TitleSchema, { description: 'All titles' })),
    images: t.Optional(CommonImagesSchema),
    favorites: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Producers's member favorites count" }),
    ),
    count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Producers's anime count" }),
    ),
    established: t.Optional(
      t.Union([t.String({ description: 'Established Date ISO8601' }), t.Null()]),
    ),
    about: t.Optional(t.Union([t.String({ description: 'About the Producer' }), t.Null()])),
  },
  { description: 'Producers Resource' },
)

export const ProducersSchema = t.Intersect(
  [t.Object({ data: t.Optional(t.Array(ProducerSchema)) }), PaginationSchema],
  { description: 'Producers Collection Resource' },
)

export const ProducerFullSchema = t.Object(
  {
    mal_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    titles: t.Optional(t.Array(TitleSchema, { description: 'All titles' })),
    images: t.Optional(CommonImagesSchema),
    favorites: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Producers's member favorites count" }),
    ),
    count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Producers's anime count" }),
    ),
    established: t.Optional(
      t.Union([t.String({ description: 'Established Date ISO8601' }), t.Null()]),
    ),
    about: t.Optional(t.Union([t.String({ description: 'About the Producer' }), t.Null()])),
    external: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  },
  { description: 'Producers Resource' },
)

export const UserAboutSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        about: t.Optional(
          t.Union([
            t.String({
              description:
                'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
})

export const UserFavoritesSchema = t.Object({
  anime: t.Optional(
    t.Array(
      t.Intersect([
        t.Object({
          type: t.Optional(t.String()),
          start_year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        AnimeMetaSchema,
      ]),
      { description: 'Favorite Anime' },
    ),
  ),
  manga: t.Optional(
    t.Array(
      t.Intersect([
        t.Object({
          type: t.Optional(t.String()),
          start_year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        MangaMetaSchema,
      ]),
      { description: 'Favorite Manga' },
    ),
  ),
  characters: t.Optional(
    t.Array(t.Intersect([CharacterMetaSchema, MalUrl2Schema]), {
      description: 'Favorite Characters',
    }),
  ),
  people: t.Optional(t.Array(CharacterMetaSchema, { description: 'Favorite People' })),
})

export const UserProfileFullSchema = t.Object(
  {
    mal_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }), t.Null()]),
    ),
    username: t.Optional(t.String({ description: 'MyAnimeList Username' })),
    url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
    images: t.Optional(UserImagesSchema),
    last_online: t.Optional(
      t.Union([t.String({ description: 'Last Online Date ISO8601' }), t.Null()]),
    ),
    gender: t.Optional(t.Union([t.String({ description: 'User Gender' }), t.Null()])),
    birthday: t.Optional(t.Union([t.String({ description: 'Birthday Date ISO8601' }), t.Null()])),
    location: t.Optional(t.Union([t.String({ description: 'Location' }), t.Null()])),
    joined: t.Optional(t.Union([t.String({ description: 'Joined Date ISO8601' }), t.Null()])),
    statistics: t.Optional(
      t.Object({
        anime: t.Optional(
          t.Object(
            {
              days_watched: t.Optional(
                t.Number({ format: 'float', description: 'Number of days spent watching Anime' }),
              ),
              mean_score: t.Optional(t.Number({ format: 'float', description: 'Mean Score' })),
              watching: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Anime Watching' }),
              ),
              completed: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Anime Completed' }),
              ),
              on_hold: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Anime On-Hold' }),
              ),
              dropped: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Anime Dropped' }),
              ),
              plan_to_watch: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Anime Planned to Watch' }),
              ),
              total_entries: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total Anime entries on User list',
                }),
              ),
              rewatched: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Anime re-watched' }),
              ),
              episodes_watched: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of Anime Episodes Watched',
                }),
              ),
            },
            { description: 'Anime Statistics' },
          ),
        ),
        manga: t.Optional(
          t.Object(
            {
              days_read: t.Optional(
                t.Number({ format: 'float', description: 'Number of days spent reading Manga' }),
              ),
              mean_score: t.Optional(t.Number({ format: 'float', description: 'Mean Score' })),
              reading: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Manga Reading' }),
              ),
              completed: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Manga Completed' }),
              ),
              on_hold: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Manga On-Hold' }),
              ),
              dropped: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Manga Dropped' }),
              ),
              plan_to_read: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Manga Planned to Read' }),
              ),
              total_entries: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total Manga entries on User list',
                }),
              ),
              reread: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Manga re-read' }),
              ),
              chapters_read: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of Manga Chapters Read',
                }),
              ),
              volumes_read: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of Manga Volumes Read',
                }),
              ),
            },
            { description: 'Manga Statistics' },
          ),
        ),
      }),
    ),
    external: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  },
  { description: 'Transform the resource into an array.' },
)

export const HistorySchema = t.Object(
  {
    entry: t.Optional(MalUrlSchema),
    increment: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of episodes/chapters watched/read',
      }),
    ),
    date: t.Optional(t.String({ description: 'Date ISO8601' })),
  },
  { description: 'Transform the resource into an array.' },
)

export const UserHistorySchema = t.Object({ data: t.Optional(t.Array(HistorySchema)) })

export const UserUpdatesSchema = t.Object({
  data: t.Optional(
    t.Object({
      anime: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ entry: t.Optional(AnimeMetaSchema) }),
            t.Object({
              score: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
              status: t.Optional(t.String()),
              episodes_seen: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
              ),
              episodes_total: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
              ),
              date: t.Optional(t.String({ description: 'ISO8601 format' })),
            }),
          ]),
          { description: 'Last updated Anime' },
        ),
      ),
      manga: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ entry: t.Optional(MangaMetaSchema) }),
            t.Object({
              score: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
              status: t.Optional(t.String()),
              chapters_read: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
              ),
              chapters_total: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
              ),
              volumes_read: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
              ),
              volumes_total: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
              ),
              date: t.Optional(t.String({ description: 'ISO8601 format' })),
            }),
          ]),
          { description: 'Last updated Manga' },
        ),
      ),
    }),
  ),
})

export const UserProfileSchema = t.Object({
  mal_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }), t.Null()]),
  ),
  username: t.Optional(t.String({ description: 'MyAnimeList Username' })),
  url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
  images: t.Optional(UserImagesSchema),
  last_online: t.Optional(
    t.Union([t.String({ description: 'Last Online Date ISO8601' }), t.Null()]),
  ),
  gender: t.Optional(t.Union([t.String({ description: 'User Gender' }), t.Null()])),
  birthday: t.Optional(t.Union([t.String({ description: 'Birthday Date ISO8601' }), t.Null()])),
  location: t.Optional(t.Union([t.String({ description: 'Location' }), t.Null()])),
  joined: t.Optional(t.Union([t.String({ description: 'Joined Date ISO8601' }), t.Null()])),
})

export const UsersTempSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          mal_id: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'MyAnimeList ID' }),
          ),
          username: t.Optional(t.String({ description: 'MyAnimeList Username' })),
          url: t.Optional(t.String({ description: 'MyAnimeList URL' })),
          images: t.Optional(
            t.Object(
              {
                jpg: t.Optional(
                  t.Object(
                    { image_url: t.Optional(t.String({ description: 'Image URL JPG (225x335)' })) },
                    { description: 'Available images in JPG' },
                  ),
                ),
                webp: t.Optional(
                  t.Object(
                    {
                      image_url: t.Optional(t.String({ description: 'Image URL WEBP (225x335)' })),
                    },
                    { description: 'Available images in WEBP' },
                  ),
                ),
              },
              { description: 'Images' },
            ),
          ),
          last_online: t.Optional(t.String({ description: 'Last Online Date ISO8601' })),
          gender: t.Optional(t.String({ description: 'User Gender' })),
          birthday: t.Optional(t.String({ description: 'Birthday Date ISO8601' })),
          location: t.Optional(t.String({ description: 'Location' })),
          joined: t.Optional(t.String({ description: 'Joined Date ISO8601' })),
          anime_stats: t.Optional(
            t.Object(
              {
                days_watched: t.Optional(
                  t.Number({ format: 'float', description: 'Number of days spent watching Anime' }),
                ),
                mean_score: t.Optional(t.Number({ format: 'float', description: 'Mean Score' })),
                watching: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Anime Watching' }),
                ),
                completed: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Anime Completed' }),
                ),
                on_hold: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Anime On-Hold' }),
                ),
                dropped: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Anime Dropped' }),
                ),
                plan_to_watch: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Anime Planned to Watch' }),
                ),
                total_entries: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total Anime entries on User list',
                  }),
                ),
                rewatched: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Anime re-watched' }),
                ),
                episodes_watched: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of Anime Episodes Watched',
                  }),
                ),
              },
              { description: 'Anime Stats' },
            ),
          ),
          manga_stats: t.Optional(
            t.Object(
              {
                days_read: t.Optional(
                  t.Number({ format: 'float', description: 'Number of days spent reading Manga' }),
                ),
                mean_score: t.Optional(t.Number({ format: 'float', description: 'Mean Score' })),
                reading: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Manga Reading' }),
                ),
                completed: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Manga Completed' }),
                ),
                on_hold: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Manga On-Hold' }),
                ),
                dropped: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Manga Dropped' }),
                ),
                plan_to_read: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Manga Planned to Read' }),
                ),
                total_entries: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total Manga entries on User list',
                  }),
                ),
                reread: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Manga re-read' }),
                ),
                chapters_read: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of Manga Chapters Read',
                  }),
                ),
                volumes_read: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of Manga Volumes Read',
                  }),
                ),
              },
              { description: 'Manga Stats' },
            ),
          ),
          favorites: t.Optional(
            t.Object(
              {
                anime: t.Optional(t.Array(EntryMetaSchema, { description: 'Favorite Anime' })),
                manga: t.Optional(t.Array(EntryMetaSchema, { description: 'Favorite Manga' })),
                characters: t.Optional(
                  t.Array(EntryMetaSchema, { description: 'Favorite Characters' }),
                ),
                people: t.Optional(t.Array(EntryMetaSchema, { description: 'Favorite People' })),
              },
              { description: 'Favorite entries' },
            ),
          ),
          about: t.Optional(
            t.String({
              description:
                'User About. NOTE: About information is customizable by users through BBCode on MyAnimeList. This means users can add multimedia content, different text sizes, etc. Due to this freeform, Jikan returns parsed HTML. Validate on your end!',
            }),
          ),
        }),
      ),
    ),
  },
  { description: 'Transform the resource into an array.' },
)

export const UserStatisticsSchema = t.Object({
  data: t.Optional(
    t.Object({
      anime: t.Optional(
        t.Object(
          {
            days_watched: t.Optional(
              t.Number({ format: 'float', description: 'Number of days spent watching Anime' }),
            ),
            mean_score: t.Optional(t.Number({ format: 'float', description: 'Mean Score' })),
            watching: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Anime Watching' }),
            ),
            completed: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Anime Completed' }),
            ),
            on_hold: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Anime On-Hold' }),
            ),
            dropped: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Anime Dropped' }),
            ),
            plan_to_watch: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Anime Planned to Watch' }),
            ),
            total_entries: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total Anime entries on User list',
              }),
            ),
            rewatched: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Anime re-watched' }),
            ),
            episodes_watched: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of Anime Episodes Watched',
              }),
            ),
          },
          { description: 'Anime Statistics' },
        ),
      ),
      manga: t.Optional(
        t.Object(
          {
            days_read: t.Optional(
              t.Number({ format: 'float', description: 'Number of days spent reading Manga' }),
            ),
            mean_score: t.Optional(t.Number({ format: 'float', description: 'Mean Score' })),
            reading: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Manga Reading' }),
            ),
            completed: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Manga Completed' }),
            ),
            on_hold: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Manga On-Hold' }),
            ),
            dropped: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Manga Dropped' }),
            ),
            plan_to_read: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Manga Planned to Read' }),
            ),
            total_entries: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total Manga entries on User list',
              }),
            ),
            reread: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Manga re-read' }),
            ),
            chapters_read: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of Manga Chapters Read',
              }),
            ),
            volumes_read: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of Manga Volumes Read' }),
            ),
          },
          { description: 'Manga Statistics' },
        ),
      ),
    }),
  ),
})

export const RecommendationsSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            mal_id: t.Optional(
              t.String({
                description:
                  "MAL IDs of recommendations is both of the MAL ID's with a `-` delimiter",
              }),
            ),
            entry: t.Optional(
              t.Array(t.Union([AnimeMetaSchema, MangaMetaSchema]), {
                description: 'Array of 2 entries that are being recommended to each other',
              }),
            ),
            content: t.Optional(
              t.String({ description: 'Recommendation context provided by the user' }),
            ),
            user: t.Optional(UserByIdSchema),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Recommendations' },
)

export const EntryRecommendationsSchema = t.Object(
  {
    data: t.Optional(
      t.Array(t.Object({ entry: t.Optional(t.Union([AnimeMetaSchema, MangaMetaSchema])) })),
    ),
  },
  { description: 'Entry Recommendations Resource' },
)

export const AnimeReviewsSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(t.Intersect([t.Object({ user: t.Optional(UserMetaSchema) }), AnimeReviewSchema])),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Anime Reviews Resource' },
)

export const MangaReviewsSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(t.Intersect([t.Object({ user: t.Optional(UserMetaSchema) }), MangaReviewSchema])),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Manga Reviews Resource' },
)

export const StreamingLinksSchema = t.Object(
  {
    data: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  },
  { description: 'Streaming links' },
)

export const AnimeUserupdatesSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            user: t.Optional(UserMetaSchema),
            score: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'User Score' }),
                t.Null(),
              ]),
            ),
            status: t.Optional(t.String({ description: 'User list status' })),
            episodes_seen: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Number of episodes seen' }),
                t.Null(),
              ]),
            ),
            episodes_total: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Total number of episodes' }),
                t.Null(),
              ]),
            ),
            date: t.Optional(t.String({ description: 'Last updated date ISO8601' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Anime User Updates Resource' },
)

export const MangaUserupdatesSchema = t.Intersect(
  [
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            user: t.Optional(UserMetaSchema),
            score: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'User Score' }),
                t.Null(),
              ]),
            ),
            status: t.Optional(t.String({ description: 'User list status' })),
            volumes_read: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of volumes read' }),
            ),
            volumes_total: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Total number of volumes' }),
            ),
            chapters_read: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of chapters read' }),
            ),
            chapters_total: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Total number of chapters' }),
            ),
            date: t.Optional(t.String({ description: 'Last updated date ISO8601' })),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ],
  { description: 'Manga User Updates Resource' },
)
