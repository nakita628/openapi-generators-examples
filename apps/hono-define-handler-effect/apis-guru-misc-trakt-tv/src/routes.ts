import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AddHiddenItemsSchema = Schema.Unknown

export type AddHiddenItems = Schema.Schema.Type<typeof AddHiddenItemsSchema>

export const AddListItemsSchema = Schema.Unknown

export type AddListItems = Schema.Schema.Type<typeof AddListItemsSchema>

export const AddRatingsSchema = Schema.Unknown

export type AddRatings = Schema.Schema.Type<typeof AddRatingsSchema>

export const AddToCollectionSchema = Schema.Unknown

export type AddToCollection = Schema.Schema.Type<typeof AddToCollectionSchema>

export const AddToHistorySchema = Schema.Unknown

export type AddToHistory = Schema.Schema.Type<typeof AddToHistorySchema>

export const AddToPersonalRecommendationsBETASchema = Schema.Unknown

export type AddToPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof AddToPersonalRecommendationsBETASchema
>

export const AddToWatchlistSchema = Schema.Unknown

export type AddToWatchlist = Schema.Schema.Type<typeof AddToWatchlistSchema>

export const AliasesSchema = Schema.Unknown

export type Aliases = Schema.Schema.Type<typeof AliasesSchema>

export const AllDVDSchema = Schema.Unknown

export type AllDVD = Schema.Schema.Type<typeof AllDVDSchema>

export const AllMoviesSchema = Schema.Unknown

export type AllMovies = Schema.Schema.Type<typeof AllMoviesSchema>

export const AllNewShowsSchema = Schema.Unknown

export type AllNewShows = Schema.Schema.Type<typeof AllNewShowsSchema>

export const AllSeasonPremieresSchema = Schema.Unknown

export type AllSeasonPremieres = Schema.Schema.Type<typeof AllSeasonPremieresSchema>

export const AllShowsSchema = Schema.Unknown

export type AllShows = Schema.Schema.Type<typeof AllShowsSchema>

export const AnticipatedSchema = Schema.Unknown

export type Anticipated = Schema.Schema.Type<typeof AnticipatedSchema>

export const ApproveOrDenyFollowerRequestsSchema = Schema.Unknown

export type ApproveOrDenyFollowerRequests = Schema.Schema.Type<
  typeof ApproveOrDenyFollowerRequestsSchema
>

export const AuthorizeSchema = Schema.Unknown

export type Authorize = Schema.Schema.Type<typeof AuthorizeSchema>

export const BoxOfficeSchema = Schema.Unknown

export type BoxOffice = Schema.Schema.Type<typeof BoxOfficeSchema>

export const CertificationsSchema = Schema.Unknown

export type Certifications = Schema.Schema.Type<typeof CertificationsSchema>

export const CheckinSchema = Schema.Unknown

export type Checkin = Schema.Schema.Type<typeof CheckinSchema>

export const CollaborationsSchema = Schema.Unknown

export type Collaborations = Schema.Schema.Type<typeof CollaborationsSchema>

export const CollectedSchema = Schema.Unknown

export type Collected = Schema.Schema.Type<typeof CollectedSchema>

export const CollectionSchema = Schema.Unknown

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionProgressSchema = Schema.Unknown

export type CollectionProgress = Schema.Schema.Type<typeof CollectionProgressSchema>

export const CommentSchema = Schema.Unknown

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentsSchema = Schema.Unknown

export type Comments = Schema.Schema.Type<typeof CommentsSchema>

export const DeviceCodeSchema = Schema.Unknown

export type DeviceCode = Schema.Schema.Type<typeof DeviceCodeSchema>

export const FollowSchema = Schema.Unknown

export type Follow = Schema.Schema.Type<typeof FollowSchema>

export const FollowerRequestsSchema = Schema.Unknown

export type FollowerRequests = Schema.Schema.Type<typeof FollowerRequestsSchema>

export const FollowersSchema = Schema.Unknown

export type Followers = Schema.Schema.Type<typeof FollowersSchema>

export const FollowingSchema = Schema.Unknown

export type Following = Schema.Schema.Type<typeof FollowingSchema>

export const FollowingRequestsSchema = Schema.Unknown

export type FollowingRequests = Schema.Schema.Type<typeof FollowingRequestsSchema>

export const FriendsSchema = Schema.Unknown

export type Friends = Schema.Schema.Type<typeof FriendsSchema>

export const GetCollectionSchema = Schema.Unknown

export type GetCollection = Schema.Schema.Type<typeof GetCollectionSchema>

export const GetHistorySchema = Schema.Unknown

export type GetHistory = Schema.Schema.Type<typeof GetHistorySchema>

export const GetPersonalRecommendationsBETASchema = Schema.Unknown

export type GetPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof GetPersonalRecommendationsBETASchema
>

export const GetRatingsSchema = Schema.Unknown

export type GetRatings = Schema.Schema.Type<typeof GetRatingsSchema>

export const GetTokenSchema = Schema.Unknown

export type GetToken = Schema.Schema.Type<typeof GetTokenSchema>

export const GetWatchedSchema = Schema.Unknown

export type GetWatched = Schema.Schema.Type<typeof GetWatchedSchema>

export const GetWatchlistSchema = Schema.Unknown

export type GetWatchlist = Schema.Schema.Type<typeof GetWatchlistSchema>

export const HiddenItemsSchema = Schema.Unknown

export type HiddenItems = Schema.Schema.Type<typeof HiddenItemsSchema>

export const HideMovieSchema = Schema.Unknown

export type HideMovie = Schema.Schema.Type<typeof HideMovieSchema>

export const HideShowSchema = Schema.Unknown

export type HideShow = Schema.Schema.Type<typeof HideShowSchema>

export const HistorySchema = Schema.Unknown

export type History = Schema.Schema.Type<typeof HistorySchema>

export const IDLookupSchema = Schema.Unknown

export type IDLookup = Schema.Schema.Type<typeof IDLookupSchema>

export const ItemSchema = Schema.Unknown

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const LastActivitiesSchema = Schema.Unknown

export type LastActivities = Schema.Schema.Type<typeof LastActivitiesSchema>

export const LastEpisodeSchema = Schema.Unknown

export type LastEpisode = Schema.Schema.Type<typeof LastEpisodeSchema>

export const LikeSchema = Schema.Unknown

export type Like = Schema.Schema.Type<typeof LikeSchema>

export const LikesSchema = Schema.Unknown

export type Likes = Schema.Schema.Type<typeof LikesSchema>

export const ListSchema = Schema.Unknown

export type List = Schema.Schema.Type<typeof ListSchema>

export const ListCommentsSchema = Schema.Unknown

export type ListComments = Schema.Schema.Type<typeof ListCommentsSchema>

export const ListItemsSchema = Schema.Unknown

export type ListItems = Schema.Schema.Type<typeof ListItemsSchema>

export const ListLikeSchema = Schema.Unknown

export type ListLike = Schema.Schema.Type<typeof ListLikeSchema>

export const ListLikesSchema = Schema.Unknown

export type ListLikes = Schema.Schema.Type<typeof ListLikesSchema>

export const ListsSchema = Schema.Unknown

export type Lists = Schema.Schema.Type<typeof ListsSchema>

export const MoviesSchema = Schema.Unknown

export type Movies = Schema.Schema.Type<typeof MoviesSchema>

export const MyDVDSchema = Schema.Unknown

export type MyDVD = Schema.Schema.Type<typeof MyDVDSchema>

export const MyMoviesSchema = Schema.Unknown

export type MyMovies = Schema.Schema.Type<typeof MyMoviesSchema>

export const MyNewShowsSchema = Schema.Unknown

export type MyNewShows = Schema.Schema.Type<typeof MyNewShowsSchema>

export const MySeasonPremieresSchema = Schema.Unknown

export type MySeasonPremieres = Schema.Schema.Type<typeof MySeasonPremieresSchema>

export const MyShowsSchema = Schema.Unknown

export type MyShows = Schema.Schema.Type<typeof MyShowsSchema>

export const NextEpisodeSchema = Schema.Unknown

export type NextEpisode = Schema.Schema.Type<typeof NextEpisodeSchema>

export const PauseSchema = Schema.Unknown

export type Pause = Schema.Schema.Type<typeof PauseSchema>

export const PeopleSchema = Schema.Unknown

export type People = Schema.Schema.Type<typeof PeopleSchema>

export const PersonalRecommendationsBETASchema = Schema.Unknown

export type PersonalRecommendationsBETA = Schema.Schema.Type<
  typeof PersonalRecommendationsBETASchema
>

export const PlaybackSchema = Schema.Unknown

export type Playback = Schema.Schema.Type<typeof PlaybackSchema>

export const PlayedSchema = Schema.Unknown

export type Played = Schema.Schema.Type<typeof PlayedSchema>

export const PopularSchema = Schema.Unknown

export type Popular = Schema.Schema.Type<typeof PopularSchema>

export const ProfileSchema = Schema.Unknown

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const RatingsSchema = Schema.Unknown

export type Ratings = Schema.Schema.Type<typeof RatingsSchema>

export const RecentSchema = Schema.Unknown

export type Recent = Schema.Schema.Type<typeof RecentSchema>

export const RecommendedSchema = Schema.Unknown

export type Recommended = Schema.Schema.Type<typeof RecommendedSchema>

export const RefreshTokenSchema = Schema.Unknown

export type RefreshToken = Schema.Schema.Type<typeof RefreshTokenSchema>

export const RelatedSchema = Schema.Unknown

export type Related = Schema.Schema.Type<typeof RelatedSchema>

export const ReleasesSchema = Schema.Unknown

export type Releases = Schema.Schema.Type<typeof ReleasesSchema>

export const RemoveHiddenItemsSchema = Schema.Unknown

export type RemoveHiddenItems = Schema.Schema.Type<typeof RemoveHiddenItemsSchema>

export const RemoveListItemsSchema = Schema.Unknown

export type RemoveListItems = Schema.Schema.Type<typeof RemoveListItemsSchema>

export const RemovePlaybackSchema = Schema.Unknown

export type RemovePlayback = Schema.Schema.Type<typeof RemovePlaybackSchema>

export const RemoveRatingsSchema = Schema.Unknown

export type RemoveRatings = Schema.Schema.Type<typeof RemoveRatingsSchema>

export const RemoveFromCollectionSchema = Schema.Unknown

export type RemoveFromCollection = Schema.Schema.Type<typeof RemoveFromCollectionSchema>

export const RemoveFromHistorySchema = Schema.Unknown

export type RemoveFromHistory = Schema.Schema.Type<typeof RemoveFromHistorySchema>

export const RemoveFromPersonalRecommendationsBETASchema = Schema.Unknown

export type RemoveFromPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof RemoveFromPersonalRecommendationsBETASchema
>

export const RemoveFromWatchlistSchema = Schema.Unknown

export type RemoveFromWatchlist = Schema.Schema.Type<typeof RemoveFromWatchlistSchema>

export const ReorderListItemsSchema = Schema.Unknown

export type ReorderListItems = Schema.Schema.Type<typeof ReorderListItemsSchema>

export const ReorderListsSchema = Schema.Unknown

export type ReorderLists = Schema.Schema.Type<typeof ReorderListsSchema>

export const ReorderPersonalRecommendationsBETASchema = Schema.Unknown

export type ReorderPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof ReorderPersonalRecommendationsBETASchema
>

export const ReorderWatchlistSchema = Schema.Unknown

export type ReorderWatchlist = Schema.Schema.Type<typeof ReorderWatchlistSchema>

export const RepliesSchema = Schema.Unknown

export type Replies = Schema.Schema.Type<typeof RepliesSchema>

export const ResetWatchedProgressSchema = Schema.Unknown

export type ResetWatchedProgress = Schema.Schema.Type<typeof ResetWatchedProgressSchema>

export const RevokeTokenSchema = Schema.Unknown

export type RevokeToken = Schema.Schema.Type<typeof RevokeTokenSchema>

export const SavedFiltersSchema = Schema.Unknown

export type SavedFilters = Schema.Schema.Type<typeof SavedFiltersSchema>

export const SeasonSchema = Schema.Unknown

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const SettingsSchema = Schema.Unknown

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const ShowsSchema = Schema.Unknown

export type Shows = Schema.Schema.Type<typeof ShowsSchema>

export const StartSchema = Schema.Unknown

export type Start = Schema.Schema.Type<typeof StartSchema>

export const StatsSchema = Schema.Unknown

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const StopSchema = Schema.Unknown

export type Stop = Schema.Schema.Type<typeof StopSchema>

export const StudiosSchema = Schema.Unknown

export type Studios = Schema.Schema.Type<typeof StudiosSchema>

export const SummarySchema = Schema.Unknown

export type Summary = Schema.Schema.Type<typeof SummarySchema>

export const TextQuerySchema = Schema.Unknown

export type TextQuery = Schema.Schema.Type<typeof TextQuerySchema>

export const TranslationsSchema = Schema.Unknown

export type Translations = Schema.Schema.Type<typeof TranslationsSchema>

export const TrendingSchema = Schema.Unknown

export type Trending = Schema.Schema.Type<typeof TrendingSchema>

export const UpdatedIDsSchema = Schema.Unknown

export type UpdatedIDs = Schema.Schema.Type<typeof UpdatedIDsSchema>

export const UpdatesSchema = Schema.Unknown

export type Updates = Schema.Schema.Type<typeof UpdatesSchema>

export const WatchedSchema = Schema.Unknown

export type Watched = Schema.Schema.Type<typeof WatchedSchema>

export const WatchedProgressSchema = Schema.Unknown

export type WatchedProgress = Schema.Schema.Type<typeof WatchedProgressSchema>

export const WatchingSchema = Schema.Unknown

export type Watching = Schema.Schema.Type<typeof WatchingSchema>

export const WatchlistSchema = Schema.Unknown

export type Watchlist = Schema.Schema.Type<typeof WatchlistSchema>

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        movies: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ids: Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
              }),
              title: Schema.optionalKey(Schema.String),
              year: Schema.optionalKey(Schema.Number),
            }),
          ),
        ),
        seasons: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ids: Schema.optionalKey(Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) })),
            }),
          ),
        ),
        shows: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ids: Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
              seasons: Schema.optionalKey(
                Schema.Array(Schema.Struct({ number: Schema.optionalKey(Schema.Number) })),
              ),
              title: Schema.String,
              year: Schema.Number,
            }),
          ),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            movies: [
              {
                ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                title: 'Batman Begins',
                year: 2005,
              },
              { ids: { imdb: 'tt0000111' } },
            ],
            seasons: [{ ids: { trakt: 1337 } }],
            shows: [
              {
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
                title: 'Breaking Bad',
                year: 2008,
              },
              {
                ids: {
                  imdb: 'tt1520211',
                  slug: 'the-walking-dead',
                  tmdb: 1402,
                  trakt: 2,
                  tvdb: 153021,
                },
                seasons: [{ number: 3 }],
                title: 'The Walking Dead',
                year: 2010,
              },
            ],
          },
        ],
      }),
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        episodes: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ids: Schema.optionalKey(
                Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
              ),
            }),
          ),
        ),
        movies: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ids: Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
              }),
              title: Schema.optionalKey(Schema.String),
              year: Schema.optionalKey(Schema.Number),
            }),
          ),
        ),
        seasons: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ids: Schema.optionalKey(
                Schema.Struct({
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
              ),
            }),
          ),
        ),
        shows: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ids: Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
              seasons: Schema.Array(
                Schema.Struct({
                  episodes: Schema.optionalKey(
                    Schema.Array(Schema.Struct({ number: Schema.Number })),
                  ),
                  number: Schema.Number,
                }),
              ),
              title: Schema.String,
              year: Schema.Number,
            }),
          ),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
            movies: [
              {
                ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                title: 'Batman Begins',
                year: 2005,
              },
              { ids: { imdb: 'tt0000111' } },
            ],
            seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
            shows: [
              {
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
                title: 'Breaking Bad',
                year: 2008,
              },
              {
                ids: {
                  imdb: 'tt1520211',
                  slug: 'the-walking-dead',
                  tmdb: 1402,
                  trakt: 2,
                  tvdb: 153021,
                },
                seasons: [{ number: 3 }],
                title: 'The Walking Dead',
                year: 2010,
              },
              {
                ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                title: 'Mad Men',
                year: 2007,
              },
            ],
          },
        ],
      }),
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
        jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
      }),
    },
  },
}

export const getCalendarsAllDvdStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsAllMoviesStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsAllShowsNewStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsAllShowsPremieresStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsAllShowsStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsMyDvdStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsMyMoviesStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsMyShowsNewStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsMyShowsPremieresStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCalendarsMyShowsStartDateDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCertificationsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCheckinHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_date: Schema.optionalKey(Schema.String),
      app_version: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(Schema.String),
      movie: Schema.optionalKey(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
          ),
          title: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number),
        }),
      ),
      sharing: Schema.optionalKey(
        Schema.Struct({
          tumblr: Schema.optionalKey(Schema.Boolean),
          twitter: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          app_date: '2014-09-22',
          app_version: '1.0',
          message: 'Guardians of the Galaxy FTW!',
          movie: {
            ids: {
              imdb: 'tt2015381',
              slug: 'guardians-of-the-galaxy-2014',
              tmdb: 118340,
              trakt: 28,
            },
            title: 'Guardians of the Galaxy',
            year: 2014,
          },
          sharing: { tumblr: false, twitter: true },
        },
      ],
    }),
  ),
})

export const deleteCheckinHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCommentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment: Schema.optionalKey(Schema.String),
      movie: Schema.optionalKey(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
          ),
          title: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number),
        }),
      ),
      sharing: Schema.optionalKey(
        Schema.Struct({
          medium: Schema.optionalKey(Schema.Boolean),
          tumblr: Schema.optionalKey(Schema.Boolean),
          twitter: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      spoiler: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [
        {
          comment: "Oh, I wasn't really listening.",
          movie: {
            ids: {
              imdb: 'tt2015381',
              slug: 'guardians-of-the-galaxy-2014',
              tmdb: 118340,
              trakt: 28,
            },
            title: 'Guardians of the Galaxy',
            year: 2014,
          },
          sharing: { medium: true, tumblr: false, twitter: true },
          spoiler: false,
        },
      ],
    }),
  ),
})

export const getCommentsRecentCommentTypeTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_type: Schema.Literals(['all', 'reviews', 'shouts']),
      type: Schema.Literals(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_replies: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCommentsTrendingCommentTypeTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_type: Schema.Literals(['all', 'reviews', 'shouts']),
      type: Schema.Literals(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_replies: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCommentsUpdatesCommentTypeTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_type: Schema.Literals(['all', 'reviews', 'shouts']),
      type: Schema.Literals(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_replies: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment: Schema.optionalKey(Schema.String),
      spoiler: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [
        {
          comment:
            "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
          spoiler: false,
        },
      ],
    }),
  ),
})

export const deleteCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCommentsIdItemHandler = defineHandler({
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCommentsIdLikeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteCommentsIdLikeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCommentsIdLikesHandler = defineHandler({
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCommentsIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCommentsIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment: Schema.optionalKey(Schema.String),
      spoiler: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [{ comment: "Couldn't agree more with your review!", spoiler: false }],
    }),
  ),
})

export const getCountriesTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGenresTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getLanguagesTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsPopularHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsTrendingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsIdHandler = defineHandler({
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsIdCommentsSortHandler = defineHandler({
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
      sort: Schema.Literals(['newest', 'oldest', 'likes', 'replies']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsIdItemsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['movie', 'show', 'season', 'episode', 'person']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsIdLikesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesAnticipatedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesBoxofficeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesCollectedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesPlayedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesPopularHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesRecommendedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesTrendingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesUpdatesIdStartDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesUpdatesStartDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesWatchedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdCommentsSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      sort: Schema.Literals(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdListsTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['all', 'personal', 'official', 'watchlists', 'recommendations']),
      sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdPeopleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdReleasesCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdStudiosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdTranslationsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, language: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMoviesIdWatchingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getNetworksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      response_type: Schema.String,
      client_id: Schema.String,
      redirect_uri: Schema.String,
      state: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const postOauthDeviceCodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ client_id: Schema.optionalKey(Schema.String) }).annotate({
      jsonSchemaExamples: [
        { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
      ],
    }),
  ),
})

export const postOauthDeviceTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
        {
          client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
          client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
          code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
        },
      ],
    }),
  ),
})

export const postOauthRevokeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      token: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
        {
          client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
          client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
          token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
        },
      ],
    }),
  ),
})

export const postOauthTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      grant_type: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
      refresh_token: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
        {
          client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
          client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
          grant_type: 'refresh_token',
          redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
          refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
        },
      ],
    }),
  ),
})

export const getPeopleUpdatesIdStartDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPeopleUpdatesStartDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPeopleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPeopleIdListsTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['all', 'personal', 'official']),
      sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPeopleIdMoviesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPeopleIdShowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRecommendationsMoviesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ignore_collected: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      ignore_watchlisted: Schema.optionalKey(Schema.Literals(['true', 'false'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteRecommendationsMoviesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRecommendationsShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ignore_collected: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      ignore_watchlisted: Schema.optionalKey(Schema.Literals(['true', 'false'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteRecommendationsShowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postScrobblePauseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_date: Schema.optionalKey(Schema.String),
      app_version: Schema.optionalKey(Schema.String),
      movie: Schema.optionalKey(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
          ),
          title: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number),
        }),
      ),
      progress: Schema.optionalKey(Schema.Number),
    }).annotate({
      jsonSchemaExamples: [
        {
          app_date: '2014-09-22',
          app_version: '1.0',
          movie: {
            ids: {
              imdb: 'tt2015381',
              slug: 'guardians-of-the-galaxy-2014',
              tmdb: 118340,
              trakt: 28,
            },
            title: 'Guardians of the Galaxy',
            year: 2014,
          },
          progress: 75,
        },
      ],
    }),
  ),
})

export const postScrobbleStartHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_date: Schema.optionalKey(Schema.String),
      app_version: Schema.optionalKey(Schema.String),
      movie: Schema.optionalKey(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
          ),
          title: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number),
        }),
      ),
      progress: Schema.optionalKey(Schema.Number),
    }).annotate({
      jsonSchemaExamples: [
        {
          app_date: '2014-09-22',
          app_version: '1.0',
          movie: {
            ids: {
              imdb: 'tt2015381',
              slug: 'guardians-of-the-galaxy-2014',
              tmdb: 118340,
              trakt: 28,
            },
            title: 'Guardians of the Galaxy',
            year: 2014,
          },
          progress: 1.25,
        },
      ],
    }),
  ),
})

export const postScrobbleStopHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_date: Schema.optionalKey(Schema.String),
      app_version: Schema.optionalKey(Schema.String),
      movie: Schema.optionalKey(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
          ),
          title: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number),
        }),
      ),
      progress: Schema.optionalKey(Schema.Number),
    }).annotate({
      jsonSchemaExamples: [
        {
          app_date: '2014-09-22',
          app_version: '1.0',
          movie: {
            ids: {
              imdb: 'tt2015381',
              slug: 'guardians-of-the-galaxy-2014',
              tmdb: 118340,
              trakt: 28,
            },
            title: 'Guardians of the Galaxy',
            year: 2014,
          },
          progress: 99.9,
        },
      ],
    }),
  ),
})

export const getSearchIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_type: Schema.Literals(['trakt', 'imdb', 'tmdb', 'tvdb']),
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['movie', 'show', 'episode', 'person', 'list'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSearchTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.Literals(['movie', 'show', 'episode', 'person', 'list']) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Literals([
      'title',
      'tagline',
      'overview',
      'people',
      'translations',
      'aliases',
      'name',
      'biography',
      'description',
    ]),
  ),
})

export const getShowsAnticipatedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsCollectedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsPlayedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsPopularHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsRecommendedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsTrendingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsUpdatesIdStartDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsUpdatesStartDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsWatchedPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdCertificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdCommentsSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      sort: Schema.Literals([
        'newest',
        'oldest',
        'likes',
        'replies',
        'highest',
        'lowest',
        'plays',
        'watched',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdLastEpisodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdListsTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['all', 'personal', 'official', 'watchlists', 'recommendations']),
      sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdNextEpisodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdPeopleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdProgressCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hidden: Schema.optionalKey(Schema.String),
      specials: Schema.optionalKey(Schema.String),
      count_specials: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Literals(['aired', 'collected'])),
})

export const getShowsIdProgressWatchedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hidden: Schema.optionalKey(Schema.String),
      specials: Schema.optionalKey(Schema.String),
      count_specials: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Literals(['aired', 'watched'])),
})

export const postShowsIdProgressWatchedResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteShowsIdProgressWatchedResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    Schema.Struct({ translations: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonCommentsSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      sort: Schema.Literals([
        'newest',
        'oldest',
        'likes',
        'replies',
        'highest',
        'lowest',
        'plays',
        'watched',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      sort: Schema.Literals(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      type: Schema.Literals(['all', 'personal', 'official', 'watchlists']),
      sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodePeopleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      language: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeWatchingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonListsTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      type: Schema.Literals(['all', 'personal', 'official', 'watchlists']),
      sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonPeopleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonTranslationsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      language: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdSeasonsSeasonWatchingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      season: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdStudiosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdTranslationsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, language: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShowsIdWatchingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSyncCollectionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            audio: Schema.optionalKey(Schema.String),
            audio_channels: Schema.optionalKey(Schema.String),
            collected_at: Schema.optionalKey(Schema.String),
            hdr: Schema.optionalKey(Schema.String),
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            media_type: Schema.optionalKey(Schema.String),
            resolution: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      audio: Schema.optionalKey(Schema.String),
                      audio_channels: Schema.optionalKey(Schema.String),
                      media_type: Schema.optionalKey(Schema.String),
                      number: Schema.Number,
                      resolution: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                number: Schema.Number,
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          movies: [
            {
              audio: 'dts_ma',
              audio_channels: '5.1',
              collected_at: '2014-09-01T09:10:11.000Z',
              hdr: 'dolby_vision',
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              media_type: 'digital',
              resolution: 'uhd_4k',
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [
                {
                  episodes: [
                    {
                      audio: 'dolby_digital_plus',
                      audio_channels: '5.1',
                      media_type: 'bluray',
                      number: 1,
                      resolution: 'hd_1080p',
                    },
                    { number: 2 },
                  ],
                  number: 1,
                },
              ],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const postSyncCollectionRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number })),
                ),
                number: Schema.Number,
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const getSyncCollectionTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSyncHistoryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
            watched_at: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            watched_at: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
            watched_at: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      number: Schema.Number,
                      watched_at: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                number: Schema.Number,
                watched_at: Schema.optionalKey(Schema.String),
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [
            {
              ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 },
              watched_at: '2014-09-01T09:10:11.000Z',
            },
          ],
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              watched_at: '2014-09-01T09:10:11.000Z',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [
            {
              ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 },
              watched_at: '2019-01-02T09:10:11.000Z',
            },
          ],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3, watched_at: '2014-09-01T09:10:11.000Z' }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [
                {
                  episodes: [{ number: 1, watched_at: '2014-09-01T09:10:11.000Z' }, { number: 2 }],
                  number: 1,
                },
              ],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const postSyncHistoryRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      ids: Schema.optionalKey(Schema.Array(Schema.Number)),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number })),
                ),
                number: Schema.Number,
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          ids: [4, 8, 15, 16, 23, 42],
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const getSyncHistoryTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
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
      start_at: Schema.optionalKey(Schema.String),
      end_at: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSyncLastActivitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteSyncPlaybackIdHandler = defineHandler({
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSyncPlaybackTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.Literals(['movies', 'episodes']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_at: Schema.optionalKey(Schema.String),
      end_at: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSyncRatingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
            rating: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            rated_at: Schema.optionalKey(Schema.String),
            rating: Schema.Number,
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
            rating: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            rating: Schema.optionalKey(Schema.Number),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number, rating: Schema.Number })),
                ),
                number: Schema.Number,
                rating: Schema.optionalKey(Schema.Number),
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [
            { ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 }, rating: 7 },
          ],
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              rated_at: '2014-09-01T09:10:11.000Z',
              rating: 5,
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' }, rating: 10 },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 }, rating: 10 }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              rating: 10,
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3, rating: 9 }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [
                {
                  episodes: [
                    { number: 1, rating: 8 },
                    { number: 2, rating: 8 },
                  ],
                  number: 1,
                },
              ],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const postSyncRatingsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number })),
                ),
                number: Schema.Number,
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const getSyncRatingsTypeRatingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes', 'all']),
      rating: Schema.Literals(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSyncRecommendationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            notes: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            notes: Schema.optionalKey(Schema.String),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              notes: "One of Chritian Bale's most iconic roles.",
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              notes: 'I AM THE DANGER!',
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              title: 'The Walking Dead',
              year: 2010,
            },
          ],
        },
      ],
    }),
  ),
})

export const postSyncRecommendationsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
          ],
        },
      ],
    }),
  ),
})

export const postSyncRecommendationsReorderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
      jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
    }),
  ),
})

export const getSyncRecommendationsTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['movies', 'shows']),
      sort: Schema.Literals(['rank', 'added', 'released', 'title']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSyncWatchedTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSyncWatchlistHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            notes: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            notes: Schema.optionalKey(Schema.String),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number })),
                ),
                number: Schema.Number,
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              notes: "One of Chritian Bale's most iconic roles.",
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              notes: 'I AM THE DANGER!',
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const postSyncWatchlistRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number })),
                ),
                number: Schema.Number,
              }),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
            {
              ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
              seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
              title: 'Mad Men',
              year: 2007,
            },
          ],
        },
      ],
    }),
  ),
})

export const postSyncWatchlistReorderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
      jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
    }),
  ),
})

export const getSyncWatchlistTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
      sort: Schema.Literals(['rank', 'added', 'released', 'title']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersHiddenSectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.Literals([
        'calendar',
        'progress_watched',
        'progress_watched_reset',
        'progress_collected',
        'recommendations',
        'comments',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['movie', 'show', 'season', 'user'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersHiddenSectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.Literals([
        'calendar',
        'progress_watched',
        'progress_collected',
        'recommendations',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) })),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.optionalKey(
              Schema.Array(Schema.Struct({ number: Schema.optionalKey(Schema.Number) })),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { trakt: 1337 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
          ],
        },
      ],
    }),
  ),
})

export const postUsersHiddenSectionRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.Literals([
        'calendar',
        'progress_watched',
        'progress_collected',
        'recommendations',
        'comments',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            title: Schema.optionalKey(Schema.String),
            year: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) })),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              slug: Schema.optionalKey(Schema.String),
              tmdb: Schema.optionalKey(Schema.Number),
              trakt: Schema.optionalKey(Schema.Number),
              tvdb: Schema.optionalKey(Schema.Number),
            }),
            seasons: Schema.optionalKey(
              Schema.Array(Schema.Struct({ number: Schema.optionalKey(Schema.Number) })),
            ),
            title: Schema.String,
            year: Schema.Number,
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          movies: [
            {
              ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
              title: 'Batman Begins',
              year: 2005,
            },
            { ids: { imdb: 'tt0000111' } },
          ],
          seasons: [{ ids: { trakt: 1337 } }],
          shows: [
            {
              ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
              title: 'Breaking Bad',
              year: 2008,
            },
            {
              ids: {
                imdb: 'tt1520211',
                slug: 'the-walking-dead',
                tmdb: 1402,
                trakt: 2,
                tvdb: 153021,
              },
              seasons: [{ number: 3 }],
              title: 'The Walking Dead',
              year: 2010,
            },
          ],
        },
      ],
    }),
  ),
})

export const getUsersRequestsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersRequestsFollowingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteUsersRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersSavedFiltersSectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ section: Schema.Literals(['movies', 'shows', 'calendars', 'search']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdCollectionTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, type: Schema.Literals(['movies', 'shows']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdCommentsCommentTypeTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      comment_type: Schema.Literals(['all', 'reviews', 'shouts']),
      type: Schema.Literals(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_replies: Schema.optionalKey(Schema.Literals(['true', 'false', 'only'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersIdFollowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteUsersIdFollowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdFollowingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdFriendsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdHistoryTypeItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
      item_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      start_at: Schema.optionalKey(Schema.String),
      end_at: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdLikesTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, type: Schema.Literals(['comments', 'lists']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersIdListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      allow_comments: Schema.optionalKey(Schema.Boolean),
      description: Schema.optionalKey(Schema.String),
      display_numbers: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      privacy: Schema.optionalKey(Schema.String),
      sort_by: Schema.optionalKey(Schema.String),
      sort_how: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
        {
          allow_comments: true,
          description:
            'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
          display_numbers: true,
          name: 'Star Wars in machete order',
          privacy: 'public',
          sort_by: 'rank',
          sort_how: 'asc',
        },
      ],
    }),
  ),
})

export const getUsersIdListsCollaborationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersIdListsReorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
      jsonSchemaExamples: [{ rank: [823, 224, 88768, 356456, 245, 2, 890] }],
    }),
  ),
})

export const getUsersIdListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putUsersIdListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      display_numbers: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      privacy: Schema.optionalKey(Schema.String),
      sort_by: Schema.optionalKey(Schema.String),
      sort_how: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
        {
          display_numbers: false,
          name: 'Star Wars in NEW machete order',
          privacy: 'private',
          sort_by: 'rank',
          sort_how: 'asc',
        },
      ],
    }),
  ),
})

export const deleteUsersIdListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdListsListIdCommentsSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      list_id: Schema.String,
      sort: Schema.Literals(['newest', 'oldest', 'likes', 'replies']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersIdListsListIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              trakt: Schema.optionalKey(Schema.Number),
            }),
            notes: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      people: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
              }),
            ),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) }),
            notes: Schema.optionalKey(Schema.String),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number })),
                ),
                number: Schema.Number,
              }),
            ),
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          movies: [{ ids: { trakt: 1 }, notes: 'Amazing movie!' }, { ids: { imdb: 'tt0000111' } }],
          people: [
            {
              ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 2 },
              name: 'Jeff Bridges',
            },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            { ids: { trakt: 1 } },
            {
              ids: { trakt: 1 },
              notes: "Best season of this show, don't bother watching the rest.",
              seasons: [{ number: 1 }],
            },
            {
              ids: { trakt: 1 },
              seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
            },
          ],
        },
      ],
    }),
  ),
})

export const postUsersIdListsListIdItemsRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      episodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      movies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({
              imdb: Schema.optionalKey(Schema.String),
              trakt: Schema.optionalKey(Schema.Number),
            }),
          }),
        ),
      ),
      people: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                imdb: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
              }),
            ),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      seasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Struct({
                tmdb: Schema.optionalKey(Schema.Number),
                trakt: Schema.optionalKey(Schema.Number),
                tvdb: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
      shows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ids: Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) }),
            seasons: Schema.Array(
              Schema.Struct({
                episodes: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.Number })),
                ),
                number: Schema.Number,
              }),
            ),
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
          movies: [{ ids: { trakt: 1 } }, { ids: { imdb: 'tt0000111' } }],
          people: [
            {
              ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 2 },
              name: 'Jeff Bridges',
            },
          ],
          seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
          shows: [
            { ids: { trakt: 1 } },
            { ids: { trakt: 1 }, seasons: [{ number: 1 }] },
            {
              ids: { trakt: 1 },
              seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
            },
          ],
        },
      ],
    }),
  ),
})

export const postUsersIdListsListIdItemsReorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
      jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
    }),
  ),
})

export const getUsersIdListsListIdItemsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      list_id: Schema.String,
      type: Schema.Literals(['movie', 'show', 'season', 'episode', 'person']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersIdListsListIdLikeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteUsersIdListsListIdLikeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdListsListIdLikesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdRatingsTypeRatingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes', 'all']),
      rating: Schema.Literals(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdRecommendationsTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['movies', 'shows']),
      sort: Schema.Literals(['rank', 'added', 'released', 'title']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdWatchedTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, type: Schema.Literals(['movies', 'shows']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdWatchingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdWatchlistTypeSortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
      sort: Schema.Literals(['rank', 'added', 'released', 'title']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'trakt-api-version': Schema.optionalKey(Schema.String),
      'trakt-api-key': Schema.optionalKey(Schema.String),
    }),
  ),
})
