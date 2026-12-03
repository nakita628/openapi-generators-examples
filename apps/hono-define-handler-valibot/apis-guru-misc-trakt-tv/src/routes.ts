import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddHiddenItemsSchema = v.any()

export type AddHiddenItems = v.InferOutput<typeof AddHiddenItemsSchema>

export const AddListItemsSchema = v.any()

export type AddListItems = v.InferOutput<typeof AddListItemsSchema>

export const AddRatingsSchema = v.any()

export type AddRatings = v.InferOutput<typeof AddRatingsSchema>

export const AddToCollectionSchema = v.any()

export type AddToCollection = v.InferOutput<typeof AddToCollectionSchema>

export const AddToHistorySchema = v.any()

export type AddToHistory = v.InferOutput<typeof AddToHistorySchema>

export const AddToPersonalRecommendationsBETASchema = v.any()

export type AddToPersonalRecommendationsBETA = v.InferOutput<
  typeof AddToPersonalRecommendationsBETASchema
>

export const AddToWatchlistSchema = v.any()

export type AddToWatchlist = v.InferOutput<typeof AddToWatchlistSchema>

export const AliasesSchema = v.any()

export type Aliases = v.InferOutput<typeof AliasesSchema>

export const AllDVDSchema = v.any()

export type AllDVD = v.InferOutput<typeof AllDVDSchema>

export const AllMoviesSchema = v.any()

export type AllMovies = v.InferOutput<typeof AllMoviesSchema>

export const AllNewShowsSchema = v.any()

export type AllNewShows = v.InferOutput<typeof AllNewShowsSchema>

export const AllSeasonPremieresSchema = v.any()

export type AllSeasonPremieres = v.InferOutput<typeof AllSeasonPremieresSchema>

export const AllShowsSchema = v.any()

export type AllShows = v.InferOutput<typeof AllShowsSchema>

export const AnticipatedSchema = v.any()

export type Anticipated = v.InferOutput<typeof AnticipatedSchema>

export const ApproveOrDenyFollowerRequestsSchema = v.any()

export type ApproveOrDenyFollowerRequests = v.InferOutput<
  typeof ApproveOrDenyFollowerRequestsSchema
>

export const AuthorizeSchema = v.any()

export type Authorize = v.InferOutput<typeof AuthorizeSchema>

export const BoxOfficeSchema = v.any()

export type BoxOffice = v.InferOutput<typeof BoxOfficeSchema>

export const CertificationsSchema = v.any()

export type Certifications = v.InferOutput<typeof CertificationsSchema>

export const CheckinSchema = v.any()

export type Checkin = v.InferOutput<typeof CheckinSchema>

export const CollaborationsSchema = v.any()

export type Collaborations = v.InferOutput<typeof CollaborationsSchema>

export const CollectedSchema = v.any()

export type Collected = v.InferOutput<typeof CollectedSchema>

export const CollectionSchema = v.any()

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionProgressSchema = v.any()

export type CollectionProgress = v.InferOutput<typeof CollectionProgressSchema>

export const CommentSchema = v.any()

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentsSchema = v.any()

export type Comments = v.InferOutput<typeof CommentsSchema>

export const DeviceCodeSchema = v.any()

export type DeviceCode = v.InferOutput<typeof DeviceCodeSchema>

export const FollowSchema = v.any()

export type Follow = v.InferOutput<typeof FollowSchema>

export const FollowerRequestsSchema = v.any()

export type FollowerRequests = v.InferOutput<typeof FollowerRequestsSchema>

export const FollowersSchema = v.any()

export type Followers = v.InferOutput<typeof FollowersSchema>

export const FollowingSchema = v.any()

export type Following = v.InferOutput<typeof FollowingSchema>

export const FollowingRequestsSchema = v.any()

export type FollowingRequests = v.InferOutput<typeof FollowingRequestsSchema>

export const FriendsSchema = v.any()

export type Friends = v.InferOutput<typeof FriendsSchema>

export const GetCollectionSchema = v.any()

export type GetCollection = v.InferOutput<typeof GetCollectionSchema>

export const GetHistorySchema = v.any()

export type GetHistory = v.InferOutput<typeof GetHistorySchema>

export const GetPersonalRecommendationsBETASchema = v.any()

export type GetPersonalRecommendationsBETA = v.InferOutput<
  typeof GetPersonalRecommendationsBETASchema
>

export const GetRatingsSchema = v.any()

export type GetRatings = v.InferOutput<typeof GetRatingsSchema>

export const GetTokenSchema = v.any()

export type GetToken = v.InferOutput<typeof GetTokenSchema>

export const GetWatchedSchema = v.any()

export type GetWatched = v.InferOutput<typeof GetWatchedSchema>

export const GetWatchlistSchema = v.any()

export type GetWatchlist = v.InferOutput<typeof GetWatchlistSchema>

export const HiddenItemsSchema = v.any()

export type HiddenItems = v.InferOutput<typeof HiddenItemsSchema>

export const HideMovieSchema = v.any()

export type HideMovie = v.InferOutput<typeof HideMovieSchema>

export const HideShowSchema = v.any()

export type HideShow = v.InferOutput<typeof HideShowSchema>

export const HistorySchema = v.any()

export type History = v.InferOutput<typeof HistorySchema>

export const IDLookupSchema = v.any()

export type IDLookup = v.InferOutput<typeof IDLookupSchema>

export const ItemSchema = v.any()

export type Item = v.InferOutput<typeof ItemSchema>

export const LastActivitiesSchema = v.any()

export type LastActivities = v.InferOutput<typeof LastActivitiesSchema>

export const LastEpisodeSchema = v.any()

export type LastEpisode = v.InferOutput<typeof LastEpisodeSchema>

export const LikeSchema = v.any()

export type Like = v.InferOutput<typeof LikeSchema>

export const LikesSchema = v.any()

export type Likes = v.InferOutput<typeof LikesSchema>

export const ListSchema = v.any()

export type List = v.InferOutput<typeof ListSchema>

export const ListCommentsSchema = v.any()

export type ListComments = v.InferOutput<typeof ListCommentsSchema>

export const ListItemsSchema = v.any()

export type ListItems = v.InferOutput<typeof ListItemsSchema>

export const ListLikeSchema = v.any()

export type ListLike = v.InferOutput<typeof ListLikeSchema>

export const ListLikesSchema = v.any()

export type ListLikes = v.InferOutput<typeof ListLikesSchema>

export const ListsSchema = v.any()

export type Lists = v.InferOutput<typeof ListsSchema>

export const MoviesSchema = v.any()

export type Movies = v.InferOutput<typeof MoviesSchema>

export const MyDVDSchema = v.any()

export type MyDVD = v.InferOutput<typeof MyDVDSchema>

export const MyMoviesSchema = v.any()

export type MyMovies = v.InferOutput<typeof MyMoviesSchema>

export const MyNewShowsSchema = v.any()

export type MyNewShows = v.InferOutput<typeof MyNewShowsSchema>

export const MySeasonPremieresSchema = v.any()

export type MySeasonPremieres = v.InferOutput<typeof MySeasonPremieresSchema>

export const MyShowsSchema = v.any()

export type MyShows = v.InferOutput<typeof MyShowsSchema>

export const NextEpisodeSchema = v.any()

export type NextEpisode = v.InferOutput<typeof NextEpisodeSchema>

export const PauseSchema = v.any()

export type Pause = v.InferOutput<typeof PauseSchema>

export const PeopleSchema = v.any()

export type People = v.InferOutput<typeof PeopleSchema>

export const PersonalRecommendationsBETASchema = v.any()

export type PersonalRecommendationsBETA = v.InferOutput<typeof PersonalRecommendationsBETASchema>

export const PlaybackSchema = v.any()

export type Playback = v.InferOutput<typeof PlaybackSchema>

export const PlayedSchema = v.any()

export type Played = v.InferOutput<typeof PlayedSchema>

export const PopularSchema = v.any()

export type Popular = v.InferOutput<typeof PopularSchema>

export const ProfileSchema = v.any()

export type Profile = v.InferOutput<typeof ProfileSchema>

export const RatingsSchema = v.any()

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const RecentSchema = v.any()

export type Recent = v.InferOutput<typeof RecentSchema>

export const RecommendedSchema = v.any()

export type Recommended = v.InferOutput<typeof RecommendedSchema>

export const RefreshTokenSchema = v.any()

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const RelatedSchema = v.any()

export type Related = v.InferOutput<typeof RelatedSchema>

export const ReleasesSchema = v.any()

export type Releases = v.InferOutput<typeof ReleasesSchema>

export const RemoveHiddenItemsSchema = v.any()

export type RemoveHiddenItems = v.InferOutput<typeof RemoveHiddenItemsSchema>

export const RemoveListItemsSchema = v.any()

export type RemoveListItems = v.InferOutput<typeof RemoveListItemsSchema>

export const RemovePlaybackSchema = v.any()

export type RemovePlayback = v.InferOutput<typeof RemovePlaybackSchema>

export const RemoveRatingsSchema = v.any()

export type RemoveRatings = v.InferOutput<typeof RemoveRatingsSchema>

export const RemoveFromCollectionSchema = v.any()

export type RemoveFromCollection = v.InferOutput<typeof RemoveFromCollectionSchema>

export const RemoveFromHistorySchema = v.any()

export type RemoveFromHistory = v.InferOutput<typeof RemoveFromHistorySchema>

export const RemoveFromPersonalRecommendationsBETASchema = v.any()

export type RemoveFromPersonalRecommendationsBETA = v.InferOutput<
  typeof RemoveFromPersonalRecommendationsBETASchema
>

export const RemoveFromWatchlistSchema = v.any()

export type RemoveFromWatchlist = v.InferOutput<typeof RemoveFromWatchlistSchema>

export const ReorderListItemsSchema = v.any()

export type ReorderListItems = v.InferOutput<typeof ReorderListItemsSchema>

export const ReorderListsSchema = v.any()

export type ReorderLists = v.InferOutput<typeof ReorderListsSchema>

export const ReorderPersonalRecommendationsBETASchema = v.any()

export type ReorderPersonalRecommendationsBETA = v.InferOutput<
  typeof ReorderPersonalRecommendationsBETASchema
>

export const ReorderWatchlistSchema = v.any()

export type ReorderWatchlist = v.InferOutput<typeof ReorderWatchlistSchema>

export const RepliesSchema = v.any()

export type Replies = v.InferOutput<typeof RepliesSchema>

export const ResetWatchedProgressSchema = v.any()

export type ResetWatchedProgress = v.InferOutput<typeof ResetWatchedProgressSchema>

export const RevokeTokenSchema = v.any()

export type RevokeToken = v.InferOutput<typeof RevokeTokenSchema>

export const SavedFiltersSchema = v.any()

export type SavedFilters = v.InferOutput<typeof SavedFiltersSchema>

export const SeasonSchema = v.any()

export type Season = v.InferOutput<typeof SeasonSchema>

export const SettingsSchema = v.any()

export type Settings = v.InferOutput<typeof SettingsSchema>

export const ShowsSchema = v.any()

export type Shows = v.InferOutput<typeof ShowsSchema>

export const StartSchema = v.any()

export type Start = v.InferOutput<typeof StartSchema>

export const StatsSchema = v.any()

export type Stats = v.InferOutput<typeof StatsSchema>

export const StopSchema = v.any()

export type Stop = v.InferOutput<typeof StopSchema>

export const StudiosSchema = v.any()

export type Studios = v.InferOutput<typeof StudiosSchema>

export const SummarySchema = v.any()

export type Summary = v.InferOutput<typeof SummarySchema>

export const TextQuerySchema = v.any()

export type TextQuery = v.InferOutput<typeof TextQuerySchema>

export const TranslationsSchema = v.any()

export type Translations = v.InferOutput<typeof TranslationsSchema>

export const TrendingSchema = v.any()

export type Trending = v.InferOutput<typeof TrendingSchema>

export const UpdatedIDsSchema = v.any()

export type UpdatedIDs = v.InferOutput<typeof UpdatedIDsSchema>

export const UpdatesSchema = v.any()

export type Updates = v.InferOutput<typeof UpdatesSchema>

export const WatchedSchema = v.any()

export type Watched = v.InferOutput<typeof WatchedSchema>

export const WatchedProgressSchema = v.any()

export type WatchedProgress = v.InferOutput<typeof WatchedProgressSchema>

export const WatchingSchema = v.any()

export type Watching = v.InferOutput<typeof WatchingSchema>

export const WatchlistSchema = v.any()

export type Watchlist = v.InferOutput<typeof WatchlistSchema>

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.partial(
          v.object({
            movies: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(v.object({ ids: v.partial(v.object({ trakt: v.number() })) })),
            ),
            shows: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.optional(v.array(v.partial(v.object({ number: v.number() })))),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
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
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({
                      imdb: v.string(),
                      tmdb: v.number(),
                      trakt: v.number(),
                      tvdb: v.number(),
                    }),
                  ),
                }),
              ),
            ),
            movies: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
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
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.partial(v.object({ rank: v.array(v.number()) })),
        v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
      ),
    },
  },
}

export const getCalendarsAllDvdStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsAllMoviesStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsAllShowsNewStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsAllShowsPremieresStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsAllShowsStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsMyDvdStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsMyMoviesStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsMyShowsNewStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsMyShowsPremieresStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCalendarsMyShowsStartDateDaysHandler = defineHandler({
  param: v.object({
    start_date: v.string(),
    days: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCertificationsTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postCheckinHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        app_date: v.string(),
        app_version: v.string(),
        message: v.string(),
        movie: v.partial(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
        sharing: v.partial(v.object({ tumblr: v.boolean(), twitter: v.boolean() })),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postCommentsHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        comment: v.string(),
        movie: v.partial(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
        sharing: v.partial(
          v.object({ medium: v.boolean(), tumblr: v.boolean(), twitter: v.boolean() }),
        ),
        spoiler: v.boolean(),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    comment_type: v.picklist(['all', 'reviews', 'shouts']),
    type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: v.partial(v.object({ include_replies: v.string() })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCommentsTrendingCommentTypeTypeHandler = defineHandler({
  param: v.object({
    comment_type: v.picklist(['all', 'reviews', 'shouts']),
    type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: v.partial(v.object({ include_replies: v.string() })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCommentsUpdatesCommentTypeTypeHandler = defineHandler({
  param: v.object({
    comment_type: v.picklist(['all', 'reviews', 'shouts']),
    type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: v.partial(v.object({ include_replies: v.string() })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCommentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const putCommentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(v.object({ comment: v.string(), spoiler: v.boolean() })),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCommentsIdItemHandler = defineHandler({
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postCommentsIdLikeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteCommentsIdLikeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCommentsIdLikesHandler = defineHandler({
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getCommentsIdRepliesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postCommentsIdRepliesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(v.object({ comment: v.string(), spoiler: v.boolean() })),
    v.metadata({
      examples: [{ comment: "Couldn't agree more with your review!", spoiler: false }],
    }),
  ),
})

export const getCountriesTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getGenresTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getLanguagesTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getListsPopularHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getListsTrendingHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getListsIdHandler = defineHandler({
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getListsIdCommentsSortHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    sort: v.picklist(['newest', 'oldest', 'likes', 'replies']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getListsIdItemsTypeHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['movie', 'show', 'season', 'episode', 'person']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getListsIdLikesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesAnticipatedHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesBoxofficeHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesCollectedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesPlayedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesPopularHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesRecommendedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesTrendingHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesUpdatesIdStartDateHandler = defineHandler({
  param: v.object({ start_date: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesUpdatesStartDateHandler = defineHandler({
  param: v.object({ start_date: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesWatchedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdAliasesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdCommentsSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    sort: v.picklist(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdListsTypeSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['all', 'personal', 'official', 'watchlists', 'recommendations']),
    sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdPeopleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdRatingsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdRelatedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdReleasesCountryHandler = defineHandler({
  param: v.object({ id: v.string(), country: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdStatsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdStudiosHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdTranslationsLanguageHandler = defineHandler({
  param: v.object({ id: v.string(), language: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getMoviesIdWatchingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getNetworksHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: v.object({
    response_type: v.string(),
    client_id: v.string(),
    redirect_uri: v.string(),
    state: v.optional(v.string()),
  }),
  json: v.string(),
})

export const postOauthDeviceCodeHandler = defineHandler({
  json: v.pipe(
    v.partial(v.object({ client_id: v.string() })),
    v.metadata({
      examples: [{ client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' }],
    }),
  ),
})

export const postOauthDeviceTokenHandler = defineHandler({
  json: v.pipe(
    v.partial(v.object({ client_id: v.string(), client_secret: v.string(), code: v.string() })),
    v.metadata({
      examples: [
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
  json: v.pipe(
    v.partial(v.object({ client_id: v.string(), client_secret: v.string(), token: v.string() })),
    v.metadata({
      examples: [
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
  json: v.pipe(
    v.partial(
      v.object({
        client_id: v.string(),
        client_secret: v.string(),
        grant_type: v.string(),
        redirect_uri: v.string(),
        refresh_token: v.string(),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ start_date: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getPeopleUpdatesStartDateHandler = defineHandler({
  param: v.object({ start_date: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getPeopleIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getPeopleIdListsTypeSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['all', 'personal', 'official']),
    sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getPeopleIdMoviesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getPeopleIdShowsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getRecommendationsMoviesHandler = defineHandler({
  query: v.partial(
    v.object({
      ignore_collected: v.picklist(['true', 'false']),
      ignore_watchlisted: v.picklist(['true', 'false']),
    }),
  ),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteRecommendationsMoviesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getRecommendationsShowsHandler = defineHandler({
  query: v.partial(
    v.object({
      ignore_collected: v.picklist(['true', 'false']),
      ignore_watchlisted: v.picklist(['true', 'false']),
    }),
  ),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteRecommendationsShowsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postScrobblePauseHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        app_date: v.string(),
        app_version: v.string(),
        movie: v.partial(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
        progress: v.number(),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        app_date: v.string(),
        app_version: v.string(),
        movie: v.partial(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
        progress: v.number(),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        app_date: v.string(),
        app_version: v.string(),
        movie: v.partial(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
        progress: v.number(),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id_type: v.picklist(['trakt', 'imdb', 'tmdb', 'tvdb']), id: v.string() }),
  query: v.partial(v.object({ type: v.picklist(['movie', 'show', 'episode', 'person', 'list']) })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getSearchTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['movie', 'show', 'episode', 'person', 'list']) }),
  query: v.object({ query: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.picklist([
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
})

export const getShowsAnticipatedHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsCollectedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsPlayedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsPopularHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsRecommendedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsTrendingHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsUpdatesIdStartDateHandler = defineHandler({
  param: v.object({ start_date: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsUpdatesStartDateHandler = defineHandler({
  param: v.object({ start_date: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsWatchedPeriodHandler = defineHandler({
  param: v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdAliasesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdCertificationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdCommentsSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    sort: v.picklist([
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdLastEpisodeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdListsTypeSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['all', 'personal', 'official', 'watchlists', 'recommendations']),
    sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdNextEpisodeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdPeopleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdProgressCollectionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ hidden: v.string(), specials: v.string(), count_specials: v.string() }),
  ),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.picklist(['aired', 'collected']),
})

export const getShowsIdProgressWatchedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ hidden: v.string(), specials: v.string(), count_specials: v.string() }),
  ),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.picklist(['aired', 'watched']),
})

export const postShowsIdProgressWatchedResetHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteShowsIdProgressWatchedResetHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdRatingsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdRelatedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ translations: v.string() })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonCommentsSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    sort: v.picklist([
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    sort: v.picklist(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    type: v.picklist(['all', 'personal', 'official', 'watchlists']),
    sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodePeopleHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeRatingsHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeStatsHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    language: v.string(),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeWatchingHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    episode: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonListsTypeSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    type: v.picklist(['all', 'personal', 'official', 'watchlists']),
    sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonPeopleHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonRatingsHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonStatsHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonTranslationsLanguageHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    language: v.string(),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdSeasonsSeasonWatchingHandler = defineHandler({
  param: v.object({
    id: v.string(),
    season: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdStatsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdStudiosHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdTranslationsLanguageHandler = defineHandler({
  param: v.object({ id: v.string(), language: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getShowsIdWatchingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postSyncCollectionHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            audio: v.optional(v.string()),
            audio_channels: v.optional(v.string()),
            collected_at: v.optional(v.string()),
            hdr: v.optional(v.string()),
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            media_type: v.optional(v.string()),
            resolution: v.optional(v.string()),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.array(
              v.object({
                episodes: v.optional(
                  v.array(
                    v.object({
                      audio: v.optional(v.string()),
                      audio_channels: v.optional(v.string()),
                      media_type: v.optional(v.string()),
                      number: v.number(),
                      resolution: v.optional(v.string()),
                    }),
                  ),
                ),
                number: v.number(),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number() }))),
                number: v.number(),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postSyncHistoryHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
              watched_at: v.string(),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            watched_at: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
              watched_at: v.string(),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.array(
              v.object({
                episodes: v.optional(
                  v.array(v.object({ number: v.number(), watched_at: v.optional(v.string()) })),
                ),
                number: v.number(),
                watched_at: v.optional(v.string()),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        ids: v.array(v.number()),
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number() }))),
                number: v.number(),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ start_at: v.string(), end_at: v.string() })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getSyncLastActivitiesHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteSyncPlaybackIdHandler = defineHandler({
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getSyncPlaybackTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['movies', 'episodes']) }),
  query: v.partial(v.object({ start_at: v.string(), end_at: v.string() })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postSyncRatingsHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
              rating: v.number(),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            rated_at: v.optional(v.string()),
            rating: v.number(),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
              rating: v.number(),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            rating: v.optional(v.number()),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number(), rating: v.number() }))),
                number: v.number(),
                rating: v.optional(v.number()),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number() }))),
                number: v.number(),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    type: v.picklist(['movies', 'shows', 'seasons', 'episodes', 'all']),
    rating: v.union([
      v.literal('1'),
      v.literal('2'),
      v.literal('3'),
      v.literal('4'),
      v.literal('5'),
      v.literal('6'),
      v.literal('7'),
      v.literal('8'),
      v.literal('9'),
      v.literal('10'),
    ]),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postSyncRecommendationsHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            notes: v.optional(v.string()),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            notes: v.optional(v.string()),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        shows: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  slug: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
              title: v.string(),
              year: v.number(),
            }),
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(v.object({ rank: v.array(v.number()) })),
    v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
  ),
})

export const getSyncRecommendationsTypeSortHandler = defineHandler({
  param: v.object({
    type: v.picklist(['movies', 'shows']),
    sort: v.picklist(['rank', 'added', 'released', 'title']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getSyncWatchedTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postSyncWatchlistHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            notes: v.optional(v.string()),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            notes: v.optional(v.string()),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number() }))),
                number: v.number(),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number() }))),
                number: v.number(),
              }),
            ),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(v.object({ rank: v.array(v.number()) })),
    v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
  ),
})

export const getSyncWatchlistTypeSortHandler = defineHandler({
  param: v.object({
    type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
    sort: v.picklist(['rank', 'added', 'released', 'title']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersHiddenSectionHandler = defineHandler({
  param: v.object({
    section: v.picklist([
      'calendar',
      'progress_watched',
      'progress_watched_reset',
      'progress_collected',
      'recommendations',
      'comments',
    ]),
  }),
  query: v.partial(v.object({ type: v.picklist(['movie', 'show', 'season', 'user']) })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postUsersHiddenSectionHandler = defineHandler({
  param: v.object({
    section: v.picklist(['calendar', 'progress_watched', 'progress_collected', 'recommendations']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(v.partial(v.object({ ids: v.partial(v.object({ trakt: v.number() })) }))),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.optional(v.array(v.partial(v.object({ number: v.number() })))),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    section: v.picklist([
      'calendar',
      'progress_watched',
      'progress_collected',
      'recommendations',
      'comments',
    ]),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        movies: v.array(
          v.object({
            ids: v.partial(
              v.object({ imdb: v.string(), slug: v.string(), tmdb: v.number(), trakt: v.number() }),
            ),
            title: v.optional(v.string()),
            year: v.optional(v.number()),
          }),
        ),
        seasons: v.array(v.partial(v.object({ ids: v.partial(v.object({ trakt: v.number() })) }))),
        shows: v.array(
          v.object({
            ids: v.partial(
              v.object({
                imdb: v.string(),
                slug: v.string(),
                tmdb: v.number(),
                trakt: v.number(),
                tvdb: v.number(),
              }),
            ),
            seasons: v.optional(v.array(v.partial(v.object({ number: v.number() })))),
            title: v.string(),
            year: v.number(),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersRequestsFollowingHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postUsersRequestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteUsersRequestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersSavedFiltersSectionHandler = defineHandler({
  param: v.object({ section: v.picklist(['movies', 'shows', 'calendars', 'search']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersSettingsHandler = defineHandler({
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdCollectionTypeHandler = defineHandler({
  param: v.object({ id: v.string(), type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdCommentsCommentTypeTypeHandler = defineHandler({
  param: v.object({
    id: v.string(),
    comment_type: v.picklist(['all', 'reviews', 'shouts']),
    type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: v.partial(v.object({ include_replies: v.picklist(['true', 'false', 'only']) })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postUsersIdFollowHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteUsersIdFollowHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdFollowersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdFollowingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdFriendsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdHistoryTypeItemIdHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
    item_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ start_at: v.string(), end_at: v.string() })),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdLikesTypeHandler = defineHandler({
  param: v.object({ id: v.string(), type: v.picklist(['comments', 'lists']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdListsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postUsersIdListsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        allow_comments: v.boolean(),
        description: v.string(),
        display_numbers: v.boolean(),
        name: v.string(),
        privacy: v.string(),
        sort_by: v.string(),
        sort_how: v.string(),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postUsersIdListsReorderHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(v.object({ rank: v.array(v.number()) })),
    v.metadata({ examples: [{ rank: [823, 224, 88768, 356456, 245, 2, 890] }] }),
  ),
})

export const getUsersIdListsListIdHandler = defineHandler({
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const putUsersIdListsListIdHandler = defineHandler({
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        display_numbers: v.boolean(),
        name: v.string(),
        privacy: v.string(),
        sort_by: v.string(),
        sort_how: v.string(),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdListsListIdCommentsSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    list_id: v.string(),
    sort: v.picklist(['newest', 'oldest', 'likes', 'replies']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postUsersIdListsListIdItemsHandler = defineHandler({
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        movies: v.array(
          v.object({
            ids: v.partial(v.object({ imdb: v.string(), trakt: v.number() })),
            notes: v.optional(v.string()),
          }),
        ),
        people: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  slug: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                }),
              ),
              name: v.string(),
            }),
          ),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(v.object({ trakt: v.number() })),
            notes: v.optional(v.string()),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number() }))),
                number: v.number(),
              }),
            ),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(
      v.object({
        episodes: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
            }),
          ),
        ),
        movies: v.array(
          v.object({ ids: v.partial(v.object({ imdb: v.string(), trakt: v.number() })) }),
        ),
        people: v.array(
          v.partial(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  slug: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                }),
              ),
              name: v.string(),
            }),
          ),
        ),
        seasons: v.array(
          v.partial(
            v.object({
              ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
            }),
          ),
        ),
        shows: v.array(
          v.object({
            ids: v.partial(v.object({ trakt: v.number() })),
            seasons: v.array(
              v.object({
                episodes: v.optional(v.array(v.object({ number: v.number() }))),
                number: v.number(),
              }),
            ),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  json: v.pipe(
    v.partial(v.object({ rank: v.array(v.number()) })),
    v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
  ),
})

export const getUsersIdListsListIdItemsTypeHandler = defineHandler({
  param: v.object({
    id: v.string(),
    list_id: v.string(),
    type: v.picklist(['movie', 'show', 'season', 'episode', 'person']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const postUsersIdListsListIdLikeHandler = defineHandler({
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const deleteUsersIdListsListIdLikeHandler = defineHandler({
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdListsListIdLikesHandler = defineHandler({
  param: v.object({ id: v.string(), list_id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdRatingsTypeRatingHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['movies', 'shows', 'seasons', 'episodes', 'all']),
    rating: v.union([
      v.literal('1'),
      v.literal('2'),
      v.literal('3'),
      v.literal('4'),
      v.literal('5'),
      v.literal('6'),
      v.literal('7'),
      v.literal('8'),
      v.literal('9'),
      v.literal('10'),
    ]),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdRecommendationsTypeSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['movies', 'shows']),
    sort: v.picklist(['rank', 'added', 'released', 'title']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdStatsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdWatchedTypeHandler = defineHandler({
  param: v.object({ id: v.string(), type: v.picklist(['movies', 'shows']) }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdWatchingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})

export const getUsersIdWatchlistTypeSortHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
    sort: v.picklist(['rank', 'added', 'released', 'title']),
  }),
  header: v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
})
