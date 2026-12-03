import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddHiddenItemsSchema = z.any()

export type AddHiddenItems = z.infer<typeof AddHiddenItemsSchema>

export const AddListItemsSchema = z.any()

export type AddListItems = z.infer<typeof AddListItemsSchema>

export const AddRatingsSchema = z.any()

export type AddRatings = z.infer<typeof AddRatingsSchema>

export const AddToCollectionSchema = z.any()

export type AddToCollection = z.infer<typeof AddToCollectionSchema>

export const AddToHistorySchema = z.any()

export type AddToHistory = z.infer<typeof AddToHistorySchema>

export const AddToPersonalRecommendationsBETASchema = z.any()

export type AddToPersonalRecommendationsBETA = z.infer<
  typeof AddToPersonalRecommendationsBETASchema
>

export const AddToWatchlistSchema = z.any()

export type AddToWatchlist = z.infer<typeof AddToWatchlistSchema>

export const AliasesSchema = z.any()

export type Aliases = z.infer<typeof AliasesSchema>

export const AllDVDSchema = z.any()

export type AllDVD = z.infer<typeof AllDVDSchema>

export const AllMoviesSchema = z.any()

export type AllMovies = z.infer<typeof AllMoviesSchema>

export const AllNewShowsSchema = z.any()

export type AllNewShows = z.infer<typeof AllNewShowsSchema>

export const AllSeasonPremieresSchema = z.any()

export type AllSeasonPremieres = z.infer<typeof AllSeasonPremieresSchema>

export const AllShowsSchema = z.any()

export type AllShows = z.infer<typeof AllShowsSchema>

export const AnticipatedSchema = z.any()

export type Anticipated = z.infer<typeof AnticipatedSchema>

export const ApproveOrDenyFollowerRequestsSchema = z.any()

export type ApproveOrDenyFollowerRequests = z.infer<typeof ApproveOrDenyFollowerRequestsSchema>

export const AuthorizeSchema = z.any()

export type Authorize = z.infer<typeof AuthorizeSchema>

export const BoxOfficeSchema = z.any()

export type BoxOffice = z.infer<typeof BoxOfficeSchema>

export const CertificationsSchema = z.any()

export type Certifications = z.infer<typeof CertificationsSchema>

export const CheckinSchema = z.any()

export type Checkin = z.infer<typeof CheckinSchema>

export const CollaborationsSchema = z.any()

export type Collaborations = z.infer<typeof CollaborationsSchema>

export const CollectedSchema = z.any()

export type Collected = z.infer<typeof CollectedSchema>

export const CollectionSchema = z.any()

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionProgressSchema = z.any()

export type CollectionProgress = z.infer<typeof CollectionProgressSchema>

export const CommentSchema = z.any()

export type Comment = z.infer<typeof CommentSchema>

export const CommentsSchema = z.any()

export type Comments = z.infer<typeof CommentsSchema>

export const DeviceCodeSchema = z.any()

export type DeviceCode = z.infer<typeof DeviceCodeSchema>

export const FollowSchema = z.any()

export type Follow = z.infer<typeof FollowSchema>

export const FollowerRequestsSchema = z.any()

export type FollowerRequests = z.infer<typeof FollowerRequestsSchema>

export const FollowersSchema = z.any()

export type Followers = z.infer<typeof FollowersSchema>

export const FollowingSchema = z.any()

export type Following = z.infer<typeof FollowingSchema>

export const FollowingRequestsSchema = z.any()

export type FollowingRequests = z.infer<typeof FollowingRequestsSchema>

export const FriendsSchema = z.any()

export type Friends = z.infer<typeof FriendsSchema>

export const GetCollectionSchema = z.any()

export type GetCollection = z.infer<typeof GetCollectionSchema>

export const GetHistorySchema = z.any()

export type GetHistory = z.infer<typeof GetHistorySchema>

export const GetPersonalRecommendationsBETASchema = z.any()

export type GetPersonalRecommendationsBETA = z.infer<typeof GetPersonalRecommendationsBETASchema>

export const GetRatingsSchema = z.any()

export type GetRatings = z.infer<typeof GetRatingsSchema>

export const GetTokenSchema = z.any()

export type GetToken = z.infer<typeof GetTokenSchema>

export const GetWatchedSchema = z.any()

export type GetWatched = z.infer<typeof GetWatchedSchema>

export const GetWatchlistSchema = z.any()

export type GetWatchlist = z.infer<typeof GetWatchlistSchema>

export const HiddenItemsSchema = z.any()

export type HiddenItems = z.infer<typeof HiddenItemsSchema>

export const HideMovieSchema = z.any()

export type HideMovie = z.infer<typeof HideMovieSchema>

export const HideShowSchema = z.any()

export type HideShow = z.infer<typeof HideShowSchema>

export const HistorySchema = z.any()

export type History = z.infer<typeof HistorySchema>

export const IDLookupSchema = z.any()

export type IDLookup = z.infer<typeof IDLookupSchema>

export const ItemSchema = z.any()

export type Item = z.infer<typeof ItemSchema>

export const LastActivitiesSchema = z.any()

export type LastActivities = z.infer<typeof LastActivitiesSchema>

export const LastEpisodeSchema = z.any()

export type LastEpisode = z.infer<typeof LastEpisodeSchema>

export const LikeSchema = z.any()

export type Like = z.infer<typeof LikeSchema>

export const LikesSchema = z.any()

export type Likes = z.infer<typeof LikesSchema>

export const ListSchema = z.any()

export type List = z.infer<typeof ListSchema>

export const ListCommentsSchema = z.any()

export type ListComments = z.infer<typeof ListCommentsSchema>

export const ListItemsSchema = z.any()

export type ListItems = z.infer<typeof ListItemsSchema>

export const ListLikeSchema = z.any()

export type ListLike = z.infer<typeof ListLikeSchema>

export const ListLikesSchema = z.any()

export type ListLikes = z.infer<typeof ListLikesSchema>

export const ListsSchema = z.any()

export type Lists = z.infer<typeof ListsSchema>

export const MoviesSchema = z.any()

export type Movies = z.infer<typeof MoviesSchema>

export const MyDVDSchema = z.any()

export type MyDVD = z.infer<typeof MyDVDSchema>

export const MyMoviesSchema = z.any()

export type MyMovies = z.infer<typeof MyMoviesSchema>

export const MyNewShowsSchema = z.any()

export type MyNewShows = z.infer<typeof MyNewShowsSchema>

export const MySeasonPremieresSchema = z.any()

export type MySeasonPremieres = z.infer<typeof MySeasonPremieresSchema>

export const MyShowsSchema = z.any()

export type MyShows = z.infer<typeof MyShowsSchema>

export const NextEpisodeSchema = z.any()

export type NextEpisode = z.infer<typeof NextEpisodeSchema>

export const PauseSchema = z.any()

export type Pause = z.infer<typeof PauseSchema>

export const PeopleSchema = z.any()

export type People = z.infer<typeof PeopleSchema>

export const PersonalRecommendationsBETASchema = z.any()

export type PersonalRecommendationsBETA = z.infer<typeof PersonalRecommendationsBETASchema>

export const PlaybackSchema = z.any()

export type Playback = z.infer<typeof PlaybackSchema>

export const PlayedSchema = z.any()

export type Played = z.infer<typeof PlayedSchema>

export const PopularSchema = z.any()

export type Popular = z.infer<typeof PopularSchema>

export const ProfileSchema = z.any()

export type Profile = z.infer<typeof ProfileSchema>

export const RatingsSchema = z.any()

export type Ratings = z.infer<typeof RatingsSchema>

export const RecentSchema = z.any()

export type Recent = z.infer<typeof RecentSchema>

export const RecommendedSchema = z.any()

export type Recommended = z.infer<typeof RecommendedSchema>

export const RefreshTokenSchema = z.any()

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const RelatedSchema = z.any()

export type Related = z.infer<typeof RelatedSchema>

export const ReleasesSchema = z.any()

export type Releases = z.infer<typeof ReleasesSchema>

export const RemoveHiddenItemsSchema = z.any()

export type RemoveHiddenItems = z.infer<typeof RemoveHiddenItemsSchema>

export const RemoveListItemsSchema = z.any()

export type RemoveListItems = z.infer<typeof RemoveListItemsSchema>

export const RemovePlaybackSchema = z.any()

export type RemovePlayback = z.infer<typeof RemovePlaybackSchema>

export const RemoveRatingsSchema = z.any()

export type RemoveRatings = z.infer<typeof RemoveRatingsSchema>

export const RemoveFromCollectionSchema = z.any()

export type RemoveFromCollection = z.infer<typeof RemoveFromCollectionSchema>

export const RemoveFromHistorySchema = z.any()

export type RemoveFromHistory = z.infer<typeof RemoveFromHistorySchema>

export const RemoveFromPersonalRecommendationsBETASchema = z.any()

export type RemoveFromPersonalRecommendationsBETA = z.infer<
  typeof RemoveFromPersonalRecommendationsBETASchema
>

export const RemoveFromWatchlistSchema = z.any()

export type RemoveFromWatchlist = z.infer<typeof RemoveFromWatchlistSchema>

export const ReorderListItemsSchema = z.any()

export type ReorderListItems = z.infer<typeof ReorderListItemsSchema>

export const ReorderListsSchema = z.any()

export type ReorderLists = z.infer<typeof ReorderListsSchema>

export const ReorderPersonalRecommendationsBETASchema = z.any()

export type ReorderPersonalRecommendationsBETA = z.infer<
  typeof ReorderPersonalRecommendationsBETASchema
>

export const ReorderWatchlistSchema = z.any()

export type ReorderWatchlist = z.infer<typeof ReorderWatchlistSchema>

export const RepliesSchema = z.any()

export type Replies = z.infer<typeof RepliesSchema>

export const ResetWatchedProgressSchema = z.any()

export type ResetWatchedProgress = z.infer<typeof ResetWatchedProgressSchema>

export const RevokeTokenSchema = z.any()

export type RevokeToken = z.infer<typeof RevokeTokenSchema>

export const SavedFiltersSchema = z.any()

export type SavedFilters = z.infer<typeof SavedFiltersSchema>

export const SeasonSchema = z.any()

export type Season = z.infer<typeof SeasonSchema>

export const SettingsSchema = z.any()

export type Settings = z.infer<typeof SettingsSchema>

export const ShowsSchema = z.any()

export type Shows = z.infer<typeof ShowsSchema>

export const StartSchema = z.any()

export type Start = z.infer<typeof StartSchema>

export const StatsSchema = z.any()

export type Stats = z.infer<typeof StatsSchema>

export const StopSchema = z.any()

export type Stop = z.infer<typeof StopSchema>

export const StudiosSchema = z.any()

export type Studios = z.infer<typeof StudiosSchema>

export const SummarySchema = z.any()

export type Summary = z.infer<typeof SummarySchema>

export const TextQuerySchema = z.any()

export type TextQuery = z.infer<typeof TextQuerySchema>

export const TranslationsSchema = z.any()

export type Translations = z.infer<typeof TranslationsSchema>

export const TrendingSchema = z.any()

export type Trending = z.infer<typeof TrendingSchema>

export const UpdatedIDsSchema = z.any()

export type UpdatedIDs = z.infer<typeof UpdatedIDsSchema>

export const UpdatesSchema = z.any()

export type Updates = z.infer<typeof UpdatesSchema>

export const WatchedSchema = z.any()

export type Watched = z.infer<typeof WatchedSchema>

export const WatchedProgressSchema = z.any()

export type WatchedProgress = z.infer<typeof WatchedProgressSchema>

export const WatchingSchema = z.any()

export type Watching = z.infer<typeof WatchingSchema>

export const WatchlistSchema = z.any()

export type Watchlist = z.infer<typeof WatchlistSchema>

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
          seasons: z
            .array(
              z.object({ ids: z.object({ trakt: z.number().exactOptional() }).exactOptional() }),
            )
            .exactOptional(),
          shows: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(z.object({ number: z.number().exactOptional() })).exactOptional(),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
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
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          episodes: z
            .array(
              z.object({
                ids: z
                  .object({
                    imdb: z.string().exactOptional(),
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                    tvdb: z.number().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
          seasons: z
            .array(
              z.object({
                ids: z
                  .object({
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                    tvdb: z.number().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          shows: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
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
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({ rank: z.array(z.number()).exactOptional() })
        .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
    },
  },
}

export const getCalendarsAllDvdStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsAllMoviesStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsAllShowsNewStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsAllShowsPremieresStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsAllShowsStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsMyDvdStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsMyMoviesStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsMyShowsNewStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsMyShowsPremieresStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCalendarsMyShowsStartDateDaysHandler = defineHandler({
  param: z.object({
    start_date: z.string(),
    days: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCertificationsTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postCheckinHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      app_date: z.string().exactOptional(),
      app_version: z.string().exactOptional(),
      message: z.string().exactOptional(),
      movie: z
        .object({
          ids: z
            .object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            })
            .exactOptional(),
          title: z.string().exactOptional(),
          year: z.number().exactOptional(),
        })
        .exactOptional(),
      sharing: z
        .object({ tumblr: z.boolean().exactOptional(), twitter: z.boolean().exactOptional() })
        .exactOptional(),
    })
    .meta({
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
})

export const deleteCheckinHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postCommentsHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      comment: z.string().exactOptional(),
      movie: z
        .object({
          ids: z
            .object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            })
            .exactOptional(),
          title: z.string().exactOptional(),
          year: z.number().exactOptional(),
        })
        .exactOptional(),
      sharing: z
        .object({
          medium: z.boolean().exactOptional(),
          tumblr: z.boolean().exactOptional(),
          twitter: z.boolean().exactOptional(),
        })
        .exactOptional(),
      spoiler: z.boolean().exactOptional(),
    })
    .meta({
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
})

export const getCommentsRecentCommentTypeTypeHandler = defineHandler({
  param: z.object({
    comment_type: z.enum(['all', 'reviews', 'shouts']),
    type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: z.object({ include_replies: z.string().exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCommentsTrendingCommentTypeTypeHandler = defineHandler({
  param: z.object({
    comment_type: z.enum(['all', 'reviews', 'shouts']),
    type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: z.object({ include_replies: z.string().exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCommentsUpdatesCommentTypeTypeHandler = defineHandler({
  param: z.object({
    comment_type: z.enum(['all', 'reviews', 'shouts']),
    type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: z.object({ include_replies: z.string().exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCommentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const putCommentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({ comment: z.string().exactOptional(), spoiler: z.boolean().exactOptional() })
    .meta({
      examples: [
        {
          comment:
            "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
          spoiler: false,
        },
      ],
    }),
})

export const deleteCommentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCommentsIdItemHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postCommentsIdLikeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteCommentsIdLikeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCommentsIdLikesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getCommentsIdRepliesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postCommentsIdRepliesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({ comment: z.string().exactOptional(), spoiler: z.boolean().exactOptional() })
    .meta({ examples: [{ comment: "Couldn't agree more with your review!", spoiler: false }] }),
})

export const getCountriesTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getGenresTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getLanguagesTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getListsPopularHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getListsTrendingHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getListsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getListsIdCommentsSortHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    sort: z.enum(['newest', 'oldest', 'likes', 'replies']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getListsIdItemsTypeHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['movie', 'show', 'season', 'episode', 'person']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getListsIdLikesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesAnticipatedHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesBoxofficeHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesCollectedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesPlayedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesPopularHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesRecommendedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesTrendingHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesUpdatesIdStartDateHandler = defineHandler({
  param: z.object({ start_date: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesUpdatesStartDateHandler = defineHandler({
  param: z.object({ start_date: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesWatchedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdAliasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdCommentsSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdListsTypeSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['all', 'personal', 'official', 'watchlists', 'recommendations']),
    sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdPeopleHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdRatingsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdRelatedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdReleasesCountryHandler = defineHandler({
  param: z.object({ id: z.string(), country: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdStatsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdStudiosHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdTranslationsLanguageHandler = defineHandler({
  param: z.object({ id: z.string(), language: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getMoviesIdWatchingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getNetworksHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: z.object({
    response_type: z.string(),
    client_id: z.string(),
    redirect_uri: z.string(),
    state: z.string().exactOptional(),
  }),
  json: z.string(),
})

export const postOauthDeviceCodeHandler = defineHandler({
  json: z
    .object({ client_id: z.string().exactOptional() })
    .meta({
      examples: [{ client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' }],
    }),
})

export const postOauthDeviceTokenHandler = defineHandler({
  json: z
    .object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      code: z.string().exactOptional(),
    })
    .meta({
      examples: [
        {
          client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
          client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
          code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
        },
      ],
    }),
})

export const postOauthRevokeHandler = defineHandler({
  json: z
    .object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      token: z.string().exactOptional(),
    })
    .meta({
      examples: [
        {
          client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
          client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
          token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
        },
      ],
    }),
})

export const postOauthTokenHandler = defineHandler({
  json: z
    .object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      grant_type: z.string().exactOptional(),
      redirect_uri: z.string().exactOptional(),
      refresh_token: z.string().exactOptional(),
    })
    .meta({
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
})

export const getPeopleUpdatesIdStartDateHandler = defineHandler({
  param: z.object({ start_date: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getPeopleUpdatesStartDateHandler = defineHandler({
  param: z.object({ start_date: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getPeopleIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getPeopleIdListsTypeSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['all', 'personal', 'official']),
    sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getPeopleIdMoviesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getPeopleIdShowsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getRecommendationsMoviesHandler = defineHandler({
  query: z.object({
    ignore_collected: z.enum(['true', 'false']).exactOptional(),
    ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteRecommendationsMoviesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getRecommendationsShowsHandler = defineHandler({
  query: z.object({
    ignore_collected: z.enum(['true', 'false']).exactOptional(),
    ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteRecommendationsShowsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postScrobblePauseHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      app_date: z.string().exactOptional(),
      app_version: z.string().exactOptional(),
      movie: z
        .object({
          ids: z
            .object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            })
            .exactOptional(),
          title: z.string().exactOptional(),
          year: z.number().exactOptional(),
        })
        .exactOptional(),
      progress: z.number().exactOptional(),
    })
    .meta({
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
})

export const postScrobbleStartHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      app_date: z.string().exactOptional(),
      app_version: z.string().exactOptional(),
      movie: z
        .object({
          ids: z
            .object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            })
            .exactOptional(),
          title: z.string().exactOptional(),
          year: z.number().exactOptional(),
        })
        .exactOptional(),
      progress: z.number().exactOptional(),
    })
    .meta({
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
})

export const postScrobbleStopHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      app_date: z.string().exactOptional(),
      app_version: z.string().exactOptional(),
      movie: z
        .object({
          ids: z
            .object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            })
            .exactOptional(),
          title: z.string().exactOptional(),
          year: z.number().exactOptional(),
        })
        .exactOptional(),
      progress: z.number().exactOptional(),
    })
    .meta({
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
})

export const getSearchIdTypeIdHandler = defineHandler({
  param: z.object({ id_type: z.enum(['trakt', 'imdb', 'tmdb', 'tvdb']), id: z.string() }),
  query: z.object({ type: z.enum(['movie', 'show', 'episode', 'person', 'list']).exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getSearchTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movie', 'show', 'episode', 'person', 'list']) }),
  query: z.object({ query: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z.enum([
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
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsCollectedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsPlayedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsPopularHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsRecommendedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsTrendingHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsUpdatesIdStartDateHandler = defineHandler({
  param: z.object({ start_date: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsUpdatesStartDateHandler = defineHandler({
  param: z.object({ start_date: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsWatchedPeriodHandler = defineHandler({
  param: z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdAliasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdCertificationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdCommentsSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays', 'watched']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdLastEpisodeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdListsTypeSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['all', 'personal', 'official', 'watchlists', 'recommendations']),
    sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdNextEpisodeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdPeopleHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdProgressCollectionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    hidden: z.string().exactOptional(),
    specials: z.string().exactOptional(),
    count_specials: z.string().exactOptional(),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z.enum(['aired', 'collected']),
})

export const getShowsIdProgressWatchedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    hidden: z.string().exactOptional(),
    specials: z.string().exactOptional(),
    count_specials: z.string().exactOptional(),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z.enum(['aired', 'watched']),
})

export const postShowsIdProgressWatchedResetHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteShowsIdProgressWatchedResetHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdRatingsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdRelatedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ translations: z.string().exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonCommentsSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays', 'watched']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    type: z.enum(['all', 'personal', 'official', 'watchlists']),
    sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodePeopleHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeRatingsHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeStatsHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    language: z.string(),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeWatchingHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    episode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonListsTypeSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    type: z.enum(['all', 'personal', 'official', 'watchlists']),
    sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonPeopleHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonRatingsHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonStatsHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonTranslationsLanguageHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    language: z.string(),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdSeasonsSeasonWatchingHandler = defineHandler({
  param: z.object({
    id: z.string(),
    season: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdStatsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdStudiosHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdTranslationsLanguageHandler = defineHandler({
  param: z.object({ id: z.string(), language: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getShowsIdWatchingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postSyncCollectionHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            audio: z.string().exactOptional(),
            audio_channels: z.string().exactOptional(),
            collected_at: z.string().exactOptional(),
            hdr: z.string().exactOptional(),
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            media_type: z.string().exactOptional(),
            resolution: z.string().exactOptional(),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(
              z.object({
                episodes: z
                  .array(
                    z.object({
                      audio: z.string().exactOptional(),
                      audio_channels: z.string().exactOptional(),
                      media_type: z.string().exactOptional(),
                      number: z.number(),
                      resolution: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                number: z.number(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postSyncCollectionRemoveHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(
              z.object({
                episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                number: z.number(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const getSyncCollectionTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postSyncHistoryHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
            watched_at: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            watched_at: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
            watched_at: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(
              z.object({
                episodes: z
                  .array(z.object({ number: z.number(), watched_at: z.string().exactOptional() }))
                  .exactOptional(),
                number: z.number(),
                watched_at: z.string().exactOptional(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postSyncHistoryRemoveHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      ids: z.array(z.number()).exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(
              z.object({
                episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                number: z.number(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const getSyncHistoryTypeIdHandler = defineHandler({
  param: z.object({
    type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ start_at: z.string().exactOptional(), end_at: z.string().exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getSyncLastActivitiesHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteSyncPlaybackIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getSyncPlaybackTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movies', 'episodes']) }),
  query: z.object({ start_at: z.string().exactOptional(), end_at: z.string().exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postSyncRatingsHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
            rating: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            rated_at: z.string().exactOptional(),
            rating: z.number(),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
            rating: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            rating: z.number().exactOptional(),
            seasons: z.array(
              z.object({
                episodes: z
                  .array(z.object({ number: z.number(), rating: z.number() }))
                  .exactOptional(),
                number: z.number(),
                rating: z.number().exactOptional(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postSyncRatingsRemoveHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(
              z.object({
                episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                number: z.number(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const getSyncRatingsTypeRatingHandler = defineHandler({
  param: z.object({
    type: z.enum(['movies', 'shows', 'seasons', 'episodes', 'all']),
    rating: z.union([
      z.literal('1'),
      z.literal('2'),
      z.literal('3'),
      z.literal('4'),
      z.literal('5'),
      z.literal('6'),
      z.literal('7'),
      z.literal('8'),
      z.literal('9'),
      z.literal('10'),
    ]),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postSyncRecommendationsHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            notes: z.string().exactOptional(),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            notes: z.string().exactOptional(),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postSyncRecommendationsRemoveHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postSyncRecommendationsReorderHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({ rank: z.array(z.number()).exactOptional() })
    .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
})

export const getSyncRecommendationsTypeSortHandler = defineHandler({
  param: z.object({
    type: z.enum(['movies', 'shows']),
    sort: z.enum(['rank', 'added', 'released', 'title']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getSyncWatchedTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postSyncWatchlistHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            notes: z.string().exactOptional(),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            notes: z.string().exactOptional(),
            seasons: z.array(
              z.object({
                episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                number: z.number(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postSyncWatchlistRemoveHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(
              z.object({
                episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                number: z.number(),
              }),
            ),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postSyncWatchlistReorderHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({ rank: z.array(z.number()).exactOptional() })
    .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
})

export const getSyncWatchlistTypeSortHandler = defineHandler({
  param: z.object({
    type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
    sort: z.enum(['rank', 'added', 'released', 'title']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersHiddenSectionHandler = defineHandler({
  param: z.object({
    section: z.enum([
      'calendar',
      'progress_watched',
      'progress_watched_reset',
      'progress_collected',
      'recommendations',
      'comments',
    ]),
  }),
  query: z.object({ type: z.enum(['movie', 'show', 'season', 'user']).exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postUsersHiddenSectionHandler = defineHandler({
  param: z.object({
    section: z.enum(['calendar', 'progress_watched', 'progress_collected', 'recommendations']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(z.object({ ids: z.object({ trakt: z.number().exactOptional() }).exactOptional() }))
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(z.object({ number: z.number().exactOptional() })).exactOptional(),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postUsersHiddenSectionRemoveHandler = defineHandler({
  param: z.object({
    section: z.enum([
      'calendar',
      'progress_watched',
      'progress_collected',
      'recommendations',
      'comments',
    ]),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      movies: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
            }),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(z.object({ ids: z.object({ trakt: z.number().exactOptional() }).exactOptional() }))
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({
              imdb: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              tmdb: z.number().exactOptional(),
              trakt: z.number().exactOptional(),
              tvdb: z.number().exactOptional(),
            }),
            seasons: z.array(z.object({ number: z.number().exactOptional() })).exactOptional(),
            title: z.string(),
            year: z.number(),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const getUsersRequestsHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersRequestsFollowingHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postUsersRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteUsersRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersSavedFiltersSectionHandler = defineHandler({
  param: z.object({ section: z.enum(['movies', 'shows', 'calendars', 'search']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersSettingsHandler = defineHandler({
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdCollectionTypeHandler = defineHandler({
  param: z.object({ id: z.string(), type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdCommentsCommentTypeTypeHandler = defineHandler({
  param: z.object({
    id: z.string(),
    comment_type: z.enum(['all', 'reviews', 'shouts']),
    type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
  }),
  query: z.object({ include_replies: z.enum(['true', 'false', 'only']).exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postUsersIdFollowHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteUsersIdFollowHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdFollowersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdFollowingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdFriendsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdHistoryTypeItemIdHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
    item_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ start_at: z.string().exactOptional(), end_at: z.string().exactOptional() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdLikesTypeHandler = defineHandler({
  param: z.object({ id: z.string(), type: z.enum(['comments', 'lists']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdListsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postUsersIdListsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      allow_comments: z.boolean().exactOptional(),
      description: z.string().exactOptional(),
      display_numbers: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      privacy: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_how: z.string().exactOptional(),
    })
    .meta({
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
})

export const getUsersIdListsCollaborationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postUsersIdListsReorderHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({ rank: z.array(z.number()).exactOptional() })
    .meta({ examples: [{ rank: [823, 224, 88768, 356456, 245, 2, 890] }] }),
})

export const getUsersIdListsListIdHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const putUsersIdListsListIdHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      display_numbers: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      privacy: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_how: z.string().exactOptional(),
    })
    .meta({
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
})

export const deleteUsersIdListsListIdHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdListsListIdCommentsSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    list_id: z.string(),
    sort: z.enum(['newest', 'oldest', 'likes', 'replies']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postUsersIdListsListIdItemsHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({ imdb: z.string().exactOptional(), trakt: z.number().exactOptional() }),
            notes: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      people: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
              })
              .exactOptional(),
            name: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({ trakt: z.number().exactOptional() }),
            notes: z.string().exactOptional(),
            seasons: z.array(
              z.object({
                episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                number: z.number(),
              }),
            ),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postUsersIdListsListIdItemsRemoveHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({
      episodes: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      movies: z
        .array(
          z.object({
            ids: z.object({ imdb: z.string().exactOptional(), trakt: z.number().exactOptional() }),
          }),
        )
        .exactOptional(),
      people: z
        .array(
          z.object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
              })
              .exactOptional(),
            name: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      seasons: z
        .array(
          z.object({
            ids: z
              .object({
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      shows: z
        .array(
          z.object({
            ids: z.object({ trakt: z.number().exactOptional() }),
            seasons: z.array(
              z.object({
                episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                number: z.number(),
              }),
            ),
          }),
        )
        .exactOptional(),
    })
    .meta({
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
})

export const postUsersIdListsListIdItemsReorderHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
  json: z
    .object({ rank: z.array(z.number()).exactOptional() })
    .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
})

export const getUsersIdListsListIdItemsTypeHandler = defineHandler({
  param: z.object({
    id: z.string(),
    list_id: z.string(),
    type: z.enum(['movie', 'show', 'season', 'episode', 'person']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const postUsersIdListsListIdLikeHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const deleteUsersIdListsListIdLikeHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdListsListIdLikesHandler = defineHandler({
  param: z.object({ id: z.string(), list_id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdRatingsTypeRatingHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['movies', 'shows', 'seasons', 'episodes', 'all']),
    rating: z.union([
      z.literal('1'),
      z.literal('2'),
      z.literal('3'),
      z.literal('4'),
      z.literal('5'),
      z.literal('6'),
      z.literal('7'),
      z.literal('8'),
      z.literal('9'),
      z.literal('10'),
    ]),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdRecommendationsTypeSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['movies', 'shows']),
    sort: z.enum(['rank', 'added', 'released', 'title']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdStatsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdWatchedTypeHandler = defineHandler({
  param: z.object({ id: z.string(), type: z.enum(['movies', 'shows']) }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdWatchingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})

export const getUsersIdWatchlistTypeSortHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
    sort: z.enum(['rank', 'added', 'released', 'title']),
  }),
  header: z.object({
    'trakt-api-version': z.string().exactOptional(),
    'trakt-api-key': z.string().exactOptional(),
  }),
})
