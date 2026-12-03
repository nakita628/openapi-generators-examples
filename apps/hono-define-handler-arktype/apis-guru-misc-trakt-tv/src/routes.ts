import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddHiddenItemsSchema = type('unknown')

export type AddHiddenItems = typeof AddHiddenItemsSchema.infer

export const AddListItemsSchema = type('unknown')

export type AddListItems = typeof AddListItemsSchema.infer

export const AddRatingsSchema = type('unknown')

export type AddRatings = typeof AddRatingsSchema.infer

export const AddToCollectionSchema = type('unknown')

export type AddToCollection = typeof AddToCollectionSchema.infer

export const AddToHistorySchema = type('unknown')

export type AddToHistory = typeof AddToHistorySchema.infer

export const AddToPersonalRecommendationsBETASchema = type('unknown')

export type AddToPersonalRecommendationsBETA = typeof AddToPersonalRecommendationsBETASchema.infer

export const AddToWatchlistSchema = type('unknown')

export type AddToWatchlist = typeof AddToWatchlistSchema.infer

export const AliasesSchema = type('unknown')

export type Aliases = typeof AliasesSchema.infer

export const AllDVDSchema = type('unknown')

export type AllDVD = typeof AllDVDSchema.infer

export const AllMoviesSchema = type('unknown')

export type AllMovies = typeof AllMoviesSchema.infer

export const AllNewShowsSchema = type('unknown')

export type AllNewShows = typeof AllNewShowsSchema.infer

export const AllSeasonPremieresSchema = type('unknown')

export type AllSeasonPremieres = typeof AllSeasonPremieresSchema.infer

export const AllShowsSchema = type('unknown')

export type AllShows = typeof AllShowsSchema.infer

export const AnticipatedSchema = type('unknown')

export type Anticipated = typeof AnticipatedSchema.infer

export const ApproveOrDenyFollowerRequestsSchema = type('unknown')

export type ApproveOrDenyFollowerRequests = typeof ApproveOrDenyFollowerRequestsSchema.infer

export const AuthorizeSchema = type('unknown')

export type Authorize = typeof AuthorizeSchema.infer

export const BoxOfficeSchema = type('unknown')

export type BoxOffice = typeof BoxOfficeSchema.infer

export const CertificationsSchema = type('unknown')

export type Certifications = typeof CertificationsSchema.infer

export const CheckinSchema = type('unknown')

export type Checkin = typeof CheckinSchema.infer

export const CollaborationsSchema = type('unknown')

export type Collaborations = typeof CollaborationsSchema.infer

export const CollectedSchema = type('unknown')

export type Collected = typeof CollectedSchema.infer

export const CollectionSchema = type('unknown')

export type Collection = typeof CollectionSchema.infer

export const CollectionProgressSchema = type('unknown')

export type CollectionProgress = typeof CollectionProgressSchema.infer

export const CommentSchema = type('unknown')

export type Comment = typeof CommentSchema.infer

export const CommentsSchema = type('unknown')

export type Comments = typeof CommentsSchema.infer

export const DeviceCodeSchema = type('unknown')

export type DeviceCode = typeof DeviceCodeSchema.infer

export const FollowSchema = type('unknown')

export type Follow = typeof FollowSchema.infer

export const FollowerRequestsSchema = type('unknown')

export type FollowerRequests = typeof FollowerRequestsSchema.infer

export const FollowersSchema = type('unknown')

export type Followers = typeof FollowersSchema.infer

export const FollowingSchema = type('unknown')

export type Following = typeof FollowingSchema.infer

export const FollowingRequestsSchema = type('unknown')

export type FollowingRequests = typeof FollowingRequestsSchema.infer

export const FriendsSchema = type('unknown')

export type Friends = typeof FriendsSchema.infer

export const GetCollectionSchema = type('unknown')

export type GetCollection = typeof GetCollectionSchema.infer

export const GetHistorySchema = type('unknown')

export type GetHistory = typeof GetHistorySchema.infer

export const GetPersonalRecommendationsBETASchema = type('unknown')

export type GetPersonalRecommendationsBETA = typeof GetPersonalRecommendationsBETASchema.infer

export const GetRatingsSchema = type('unknown')

export type GetRatings = typeof GetRatingsSchema.infer

export const GetTokenSchema = type('unknown')

export type GetToken = typeof GetTokenSchema.infer

export const GetWatchedSchema = type('unknown')

export type GetWatched = typeof GetWatchedSchema.infer

export const GetWatchlistSchema = type('unknown')

export type GetWatchlist = typeof GetWatchlistSchema.infer

export const HiddenItemsSchema = type('unknown')

export type HiddenItems = typeof HiddenItemsSchema.infer

export const HideMovieSchema = type('unknown')

export type HideMovie = typeof HideMovieSchema.infer

export const HideShowSchema = type('unknown')

export type HideShow = typeof HideShowSchema.infer

export const HistorySchema = type('unknown')

export type History = typeof HistorySchema.infer

export const IDLookupSchema = type('unknown')

export type IDLookup = typeof IDLookupSchema.infer

export const ItemSchema = type('unknown')

export type Item = typeof ItemSchema.infer

export const LastActivitiesSchema = type('unknown')

export type LastActivities = typeof LastActivitiesSchema.infer

export const LastEpisodeSchema = type('unknown')

export type LastEpisode = typeof LastEpisodeSchema.infer

export const LikeSchema = type('unknown')

export type Like = typeof LikeSchema.infer

export const LikesSchema = type('unknown')

export type Likes = typeof LikesSchema.infer

export const ListSchema = type('unknown')

export type List = typeof ListSchema.infer

export const ListCommentsSchema = type('unknown')

export type ListComments = typeof ListCommentsSchema.infer

export const ListItemsSchema = type('unknown')

export type ListItems = typeof ListItemsSchema.infer

export const ListLikeSchema = type('unknown')

export type ListLike = typeof ListLikeSchema.infer

export const ListLikesSchema = type('unknown')

export type ListLikes = typeof ListLikesSchema.infer

export const ListsSchema = type('unknown')

export type Lists = typeof ListsSchema.infer

export const MoviesSchema = type('unknown')

export type Movies = typeof MoviesSchema.infer

export const MyDVDSchema = type('unknown')

export type MyDVD = typeof MyDVDSchema.infer

export const MyMoviesSchema = type('unknown')

export type MyMovies = typeof MyMoviesSchema.infer

export const MyNewShowsSchema = type('unknown')

export type MyNewShows = typeof MyNewShowsSchema.infer

export const MySeasonPremieresSchema = type('unknown')

export type MySeasonPremieres = typeof MySeasonPremieresSchema.infer

export const MyShowsSchema = type('unknown')

export type MyShows = typeof MyShowsSchema.infer

export const NextEpisodeSchema = type('unknown')

export type NextEpisode = typeof NextEpisodeSchema.infer

export const PauseSchema = type('unknown')

export type Pause = typeof PauseSchema.infer

export const PeopleSchema = type('unknown')

export type People = typeof PeopleSchema.infer

export const PersonalRecommendationsBETASchema = type('unknown')

export type PersonalRecommendationsBETA = typeof PersonalRecommendationsBETASchema.infer

export const PlaybackSchema = type('unknown')

export type Playback = typeof PlaybackSchema.infer

export const PlayedSchema = type('unknown')

export type Played = typeof PlayedSchema.infer

export const PopularSchema = type('unknown')

export type Popular = typeof PopularSchema.infer

export const ProfileSchema = type('unknown')

export type Profile = typeof ProfileSchema.infer

export const RatingsSchema = type('unknown')

export type Ratings = typeof RatingsSchema.infer

export const RecentSchema = type('unknown')

export type Recent = typeof RecentSchema.infer

export const RecommendedSchema = type('unknown')

export type Recommended = typeof RecommendedSchema.infer

export const RefreshTokenSchema = type('unknown')

export type RefreshToken = typeof RefreshTokenSchema.infer

export const RelatedSchema = type('unknown')

export type Related = typeof RelatedSchema.infer

export const ReleasesSchema = type('unknown')

export type Releases = typeof ReleasesSchema.infer

export const RemoveHiddenItemsSchema = type('unknown')

export type RemoveHiddenItems = typeof RemoveHiddenItemsSchema.infer

export const RemoveListItemsSchema = type('unknown')

export type RemoveListItems = typeof RemoveListItemsSchema.infer

export const RemovePlaybackSchema = type('unknown')

export type RemovePlayback = typeof RemovePlaybackSchema.infer

export const RemoveRatingsSchema = type('unknown')

export type RemoveRatings = typeof RemoveRatingsSchema.infer

export const RemoveFromCollectionSchema = type('unknown')

export type RemoveFromCollection = typeof RemoveFromCollectionSchema.infer

export const RemoveFromHistorySchema = type('unknown')

export type RemoveFromHistory = typeof RemoveFromHistorySchema.infer

export const RemoveFromPersonalRecommendationsBETASchema = type('unknown')

export type RemoveFromPersonalRecommendationsBETA =
  typeof RemoveFromPersonalRecommendationsBETASchema.infer

export const RemoveFromWatchlistSchema = type('unknown')

export type RemoveFromWatchlist = typeof RemoveFromWatchlistSchema.infer

export const ReorderListItemsSchema = type('unknown')

export type ReorderListItems = typeof ReorderListItemsSchema.infer

export const ReorderListsSchema = type('unknown')

export type ReorderLists = typeof ReorderListsSchema.infer

export const ReorderPersonalRecommendationsBETASchema = type('unknown')

export type ReorderPersonalRecommendationsBETA =
  typeof ReorderPersonalRecommendationsBETASchema.infer

export const ReorderWatchlistSchema = type('unknown')

export type ReorderWatchlist = typeof ReorderWatchlistSchema.infer

export const RepliesSchema = type('unknown')

export type Replies = typeof RepliesSchema.infer

export const ResetWatchedProgressSchema = type('unknown')

export type ResetWatchedProgress = typeof ResetWatchedProgressSchema.infer

export const RevokeTokenSchema = type('unknown')

export type RevokeToken = typeof RevokeTokenSchema.infer

export const SavedFiltersSchema = type('unknown')

export type SavedFilters = typeof SavedFiltersSchema.infer

export const SeasonSchema = type('unknown')

export type Season = typeof SeasonSchema.infer

export const SettingsSchema = type('unknown')

export type Settings = typeof SettingsSchema.infer

export const ShowsSchema = type('unknown')

export type Shows = typeof ShowsSchema.infer

export const StartSchema = type('unknown')

export type Start = typeof StartSchema.infer

export const StatsSchema = type('unknown')

export type Stats = typeof StatsSchema.infer

export const StopSchema = type('unknown')

export type Stop = typeof StopSchema.infer

export const StudiosSchema = type('unknown')

export type Studios = typeof StudiosSchema.infer

export const SummarySchema = type('unknown')

export type Summary = typeof SummarySchema.infer

export const TextQuerySchema = type('unknown')

export type TextQuery = typeof TextQuerySchema.infer

export const TranslationsSchema = type('unknown')

export type Translations = typeof TranslationsSchema.infer

export const TrendingSchema = type('unknown')

export type Trending = typeof TrendingSchema.infer

export const UpdatedIDsSchema = type('unknown')

export type UpdatedIDs = typeof UpdatedIDsSchema.infer

export const UpdatesSchema = type('unknown')

export type Updates = typeof UpdatesSchema.infer

export const WatchedSchema = type('unknown')

export type Watched = typeof WatchedSchema.infer

export const WatchedProgressSchema = type('unknown')

export type WatchedProgress = typeof WatchedProgressSchema.infer

export const WatchingSchema = type('unknown')

export type Watching = typeof WatchingSchema.infer

export const WatchlistSchema = type('unknown')

export type Watchlist = typeof WatchlistSchema.infer

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(type({ 'ids?': type({ 'trakt?': 'number' }) })).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'seasons?': type(type({ 'number?': 'number' })).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: { 'application/json': { schema: type({ 'rank?': 'number[]' }) } },
}

export const getCalendarsAllDvdStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsAllMoviesStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsAllShowsNewStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsAllShowsPremieresStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsAllShowsStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsMyDvdStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsMyMoviesStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsMyShowsNewStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsMyShowsPremieresStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCalendarsMyShowsStartDateDaysHandler = defineHandler({
  param: {
    '~standard': type({
      start_date: 'string',
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCertificationsTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postCheckinHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'app_date?': 'string',
      'app_version?': 'string',
      'message?': 'string',
      'movie?': type({
        'ids?': type({
          'imdb?': 'string',
          'slug?': 'string',
          'tmdb?': 'number',
          'trakt?': 'number',
        }),
        'title?': 'string',
        'year?': 'number',
      }),
      'sharing?': type({ 'tumblr?': 'boolean', 'twitter?': 'boolean' }),
    })['~standard'],
  },
})

export const deleteCheckinHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postCommentsHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'comment?': 'string',
      'movie?': type({
        'ids?': type({
          'imdb?': 'string',
          'slug?': 'string',
          'tmdb?': 'number',
          'trakt?': 'number',
        }),
        'title?': 'string',
        'year?': 'number',
      }),
      'sharing?': type({ 'medium?': 'boolean', 'tumblr?': 'boolean', 'twitter?': 'boolean' }),
      'spoiler?': 'boolean',
    })['~standard'],
  },
})

export const getCommentsRecentCommentTypeTypeHandler = defineHandler({
  param: {
    '~standard': type({
      comment_type: "'all' | 'reviews' | 'shouts'",
      type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
    })['~standard'],
  },
  query: { '~standard': type({ 'include_replies?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCommentsTrendingCommentTypeTypeHandler = defineHandler({
  param: {
    '~standard': type({
      comment_type: "'all' | 'reviews' | 'shouts'",
      type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
    })['~standard'],
  },
  query: { '~standard': type({ 'include_replies?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCommentsUpdatesCommentTypeTypeHandler = defineHandler({
  param: {
    '~standard': type({
      comment_type: "'all' | 'reviews' | 'shouts'",
      type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
    })['~standard'],
  },
  query: { '~standard': type({ 'include_replies?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCommentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const putCommentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'comment?': 'string', 'spoiler?': 'boolean' })['~standard'] },
})

export const deleteCommentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCommentsIdItemHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postCommentsIdLikeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteCommentsIdLikeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCommentsIdLikesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getCommentsIdRepliesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postCommentsIdRepliesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'comment?': 'string', 'spoiler?': 'boolean' })['~standard'] },
})

export const getCountriesTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getGenresTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getLanguagesTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getListsPopularHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getListsTrendingHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getListsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getListsIdCommentsSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      sort: "'newest' | 'oldest' | 'likes' | 'replies'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getListsIdItemsTypeHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', type: "'movie' | 'show' | 'season' | 'episode' | 'person'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getListsIdLikesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesAnticipatedHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesBoxofficeHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesCollectedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesPlayedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesPopularHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesRecommendedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesTrendingHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesUpdatesIdStartDateHandler = defineHandler({
  param: { '~standard': type({ start_date: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesUpdatesStartDateHandler = defineHandler({
  param: { '~standard': type({ start_date: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesWatchedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdAliasesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdCommentsSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdListsTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'all' | 'personal' | 'official' | 'watchlists' | 'recommendations'",
      sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdPeopleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdRatingsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdRelatedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdReleasesCountryHandler = defineHandler({
  param: { '~standard': type({ id: 'string', country: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdStatsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdStudiosHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdTranslationsLanguageHandler = defineHandler({
  param: { '~standard': type({ id: 'string', language: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getMoviesIdWatchingHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getNetworksHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getOauthAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      response_type: 'string',
      client_id: 'string',
      redirect_uri: 'string',
      'state?': 'string',
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
})

export const postOauthDeviceCodeHandler = defineHandler({
  json: { '~standard': type({ 'client_id?': 'string' })['~standard'] },
})

export const postOauthDeviceTokenHandler = defineHandler({
  json: {
    '~standard': type({ 'client_id?': 'string', 'client_secret?': 'string', 'code?': 'string' })[
      '~standard'
    ],
  },
})

export const postOauthRevokeHandler = defineHandler({
  json: {
    '~standard': type({ 'client_id?': 'string', 'client_secret?': 'string', 'token?': 'string' })[
      '~standard'
    ],
  },
})

export const postOauthTokenHandler = defineHandler({
  json: {
    '~standard': type({
      'client_id?': 'string',
      'client_secret?': 'string',
      'grant_type?': 'string',
      'redirect_uri?': 'string',
      'refresh_token?': 'string',
    })['~standard'],
  },
})

export const getPeopleUpdatesIdStartDateHandler = defineHandler({
  param: { '~standard': type({ start_date: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getPeopleUpdatesStartDateHandler = defineHandler({
  param: { '~standard': type({ start_date: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getPeopleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getPeopleIdListsTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'all' | 'personal' | 'official'",
      sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getPeopleIdMoviesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getPeopleIdShowsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getRecommendationsMoviesHandler = defineHandler({
  query: {
    '~standard': type({
      'ignore_collected?': "'true' | 'false'",
      'ignore_watchlisted?': "'true' | 'false'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteRecommendationsMoviesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getRecommendationsShowsHandler = defineHandler({
  query: {
    '~standard': type({
      'ignore_collected?': "'true' | 'false'",
      'ignore_watchlisted?': "'true' | 'false'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteRecommendationsShowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postScrobblePauseHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'app_date?': 'string',
      'app_version?': 'string',
      'movie?': type({
        'ids?': type({
          'imdb?': 'string',
          'slug?': 'string',
          'tmdb?': 'number',
          'trakt?': 'number',
        }),
        'title?': 'string',
        'year?': 'number',
      }),
      'progress?': 'number',
    })['~standard'],
  },
})

export const postScrobbleStartHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'app_date?': 'string',
      'app_version?': 'string',
      'movie?': type({
        'ids?': type({
          'imdb?': 'string',
          'slug?': 'string',
          'tmdb?': 'number',
          'trakt?': 'number',
        }),
        'title?': 'string',
        'year?': 'number',
      }),
      'progress?': 'number',
    })['~standard'],
  },
})

export const postScrobbleStopHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'app_date?': 'string',
      'app_version?': 'string',
      'movie?': type({
        'ids?': type({
          'imdb?': 'string',
          'slug?': 'string',
          'tmdb?': 'number',
          'trakt?': 'number',
        }),
        'title?': 'string',
        'year?': 'number',
      }),
      'progress?': 'number',
    })['~standard'],
  },
})

export const getSearchIdTypeIdHandler = defineHandler({
  param: {
    '~standard': type({ id_type: "'trakt' | 'imdb' | 'tmdb' | 'tvdb'", id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({ 'type?': "'movie' | 'show' | 'episode' | 'person' | 'list'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getSearchTypeHandler = defineHandler({
  param: {
    '~standard': type({ type: "'movie' | 'show' | 'episode' | 'person' | 'list'" })['~standard'],
  },
  query: { '~standard': type({ query: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type(
      "'title' | 'tagline' | 'overview' | 'people' | 'translations' | 'aliases' | 'name' | 'biography' | 'description'",
    )['~standard'],
  },
})

export const getShowsAnticipatedHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsCollectedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsPlayedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsPopularHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsRecommendedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsTrendingHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsUpdatesIdStartDateHandler = defineHandler({
  param: { '~standard': type({ start_date: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsUpdatesStartDateHandler = defineHandler({
  param: { '~standard': type({ start_date: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsWatchedPeriodHandler = defineHandler({
  param: {
    '~standard': type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdAliasesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdCertificationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdCommentsSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays' | 'watched'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdLastEpisodeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdListsTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'all' | 'personal' | 'official' | 'watchlists' | 'recommendations'",
      sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdNextEpisodeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdPeopleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdProgressCollectionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'hidden?': 'string', 'specials?': 'string', 'count_specials?': 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type("'aired' | 'collected'")['~standard'] },
})

export const getShowsIdProgressWatchedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'hidden?': 'string', 'specials?': 'string', 'count_specials?': 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type("'aired' | 'watched'")['~standard'] },
})

export const postShowsIdProgressWatchedResetHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteShowsIdProgressWatchedResetHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdRatingsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdRelatedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'translations?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonCommentsSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays' | 'watched'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      type: "'all' | 'personal' | 'official' | 'watchlists'",
      sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodePeopleHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeStatsHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      language: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonEpisodesEpisodeWatchingHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonListsTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      type: "'all' | 'personal' | 'official' | 'watchlists'",
      sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonPeopleHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonStatsHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonTranslationsLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      language: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdSeasonsSeasonWatchingHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      season: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdStatsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdStudiosHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdTranslationsLanguageHandler = defineHandler({
  param: { '~standard': type({ id: 'string', language: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getShowsIdWatchingHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postSyncCollectionHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'movies?': type(
        type({
          'audio?': 'string',
          'audio_channels?': 'string',
          'collected_at?': 'string',
          'hdr?': 'string',
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'media_type?': 'string',
          'resolution?': 'string',
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          seasons: type(
            type({
              'episodes?': type(
                type({
                  'audio?': 'string',
                  'audio_channels?': 'string',
                  'media_type?': 'string',
                  number: 'number',
                  'resolution?': 'string',
                }),
              ).array(),
              number: 'number',
            }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncCollectionRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          seasons: type(
            type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getSyncCollectionTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postSyncHistoryHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'watched_at?': 'string',
        }),
      ).array(),
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'watched_at?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({
          'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }),
          'watched_at?': 'string',
        }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          seasons: type(
            type({
              'episodes?': type(type({ number: 'number', 'watched_at?': 'string' })).array(),
              number: 'number',
              'watched_at?': 'string',
            }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncHistoryRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'ids?': 'number[]',
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          seasons: type(
            type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getSyncHistoryTypeIdHandler = defineHandler({
  param: {
    '~standard': type({
      type: "'movies' | 'shows' | 'seasons' | 'episodes'",
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'start_at?': 'string', 'end_at?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getSyncLastActivitiesHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteSyncPlaybackIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getSyncPlaybackTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'movies' | 'episodes'" })['~standard'] },
  query: { '~standard': type({ 'start_at?': 'string', 'end_at?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postSyncRatingsHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'rating?': 'number',
        }),
      ).array(),
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'rated_at?': 'string',
          rating: 'number',
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({
          'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }),
          'rating?': 'number',
        }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'rating?': 'number',
          seasons: type(
            type({
              'episodes?': type(type({ number: 'number', rating: 'number' })).array(),
              number: 'number',
              'rating?': 'number',
            }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncRatingsRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          seasons: type(
            type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getSyncRatingsTypeRatingHandler = defineHandler({
  param: {
    '~standard': type({
      type: "'movies' | 'shows' | 'seasons' | 'episodes' | 'all'",
      rating: "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postSyncRecommendationsHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'notes?': 'string',
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'notes?': 'string',
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncRecommendationsRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'shows?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncRecommendationsReorderHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'rank?': 'number[]' })['~standard'] },
})

export const getSyncRecommendationsTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      type: "'movies' | 'shows'",
      sort: "'rank' | 'added' | 'released' | 'title'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getSyncWatchedTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postSyncWatchlistHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'notes?': 'string',
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'notes?': 'string',
          seasons: type(
            type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncWatchlistRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          seasons: type(
            type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
          ).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncWatchlistReorderHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'rank?': 'number[]' })['~standard'] },
})

export const getSyncWatchlistTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      type: "'movies' | 'shows' | 'seasons' | 'episodes'",
      sort: "'rank' | 'added' | 'released' | 'title'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersHiddenSectionHandler = defineHandler({
  param: {
    '~standard': type({
      section:
        "'calendar' | 'progress_watched' | 'progress_watched_reset' | 'progress_collected' | 'recommendations' | 'comments'",
    })['~standard'],
  },
  query: { '~standard': type({ 'type?': "'movie' | 'show' | 'season' | 'user'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postUsersHiddenSectionHandler = defineHandler({
  param: {
    '~standard': type({
      section: "'calendar' | 'progress_watched' | 'progress_collected' | 'recommendations'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(type({ 'ids?': type({ 'trakt?': 'number' }) })).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'seasons?': type(type({ 'number?': 'number' })).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postUsersHiddenSectionRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      section:
        "'calendar' | 'progress_watched' | 'progress_collected' | 'recommendations' | 'comments'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'movies?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
      ).array(),
      'seasons?': type(type({ 'ids?': type({ 'trakt?': 'number' }) })).array(),
      'shows?': type(
        type({
          ids: type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
          'seasons?': type(type({ 'number?': 'number' })).array(),
          title: 'string',
          year: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getUsersRequestsHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersRequestsFollowingHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postUsersRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteUsersRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersSavedFiltersSectionHandler = defineHandler({
  param: {
    '~standard': type({ section: "'movies' | 'shows' | 'calendars' | 'search'" })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersSettingsHandler = defineHandler({
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdCollectionTypeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdCommentsCommentTypeTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      comment_type: "'all' | 'reviews' | 'shouts'",
      type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
    })['~standard'],
  },
  query: { '~standard': type({ 'include_replies?': "'true' | 'false' | 'only'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postUsersIdFollowHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteUsersIdFollowHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdFollowersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdFollowingHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdFriendsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdHistoryTypeItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'movies' | 'shows' | 'seasons' | 'episodes'",
      item_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'start_at?': 'string', 'end_at?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdLikesTypeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', type: "'comments' | 'lists'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdListsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postUsersIdListsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'allow_comments?': 'boolean',
      'description?': 'string',
      'display_numbers?': 'boolean',
      'name?': 'string',
      'privacy?': 'string',
      'sort_by?': 'string',
      'sort_how?': 'string',
    })['~standard'],
  },
})

export const getUsersIdListsCollaborationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postUsersIdListsReorderHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'rank?': 'number[]' })['~standard'] },
})

export const getUsersIdListsListIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const putUsersIdListsListIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'display_numbers?': 'boolean',
      'name?': 'string',
      'privacy?': 'string',
      'sort_by?': 'string',
      'sort_how?': 'string',
    })['~standard'],
  },
})

export const deleteUsersIdListsListIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdListsListIdCommentsSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      list_id: 'string',
      sort: "'newest' | 'oldest' | 'likes' | 'replies'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postUsersIdListsListIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'movies?': type(
        type({ ids: type({ 'imdb?': 'string', 'trakt?': 'number' }), 'notes?': 'string' }),
      ).array(),
      'people?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'name?': 'string',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({ 'trakt?': 'number' }),
          'notes?': 'string',
          seasons: type(
            type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postUsersIdListsListIdItemsRemoveHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'episodes?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
            'tvdb?': 'number',
          }),
        }),
      ).array(),
      'movies?': type(type({ ids: type({ 'imdb?': 'string', 'trakt?': 'number' }) })).array(),
      'people?': type(
        type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'name?': 'string',
        }),
      ).array(),
      'seasons?': type(
        type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
      ).array(),
      'shows?': type(
        type({
          ids: type({ 'trakt?': 'number' }),
          seasons: type(
            type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postUsersIdListsListIdItemsReorderHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'rank?': 'number[]' })['~standard'] },
})

export const getUsersIdListsListIdItemsTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      list_id: 'string',
      type: "'movie' | 'show' | 'season' | 'episode' | 'person'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const postUsersIdListsListIdLikeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const deleteUsersIdListsListIdLikeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdListsListIdLikesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', list_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdRatingsTypeRatingHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'movies' | 'shows' | 'seasons' | 'episodes' | 'all'",
      rating: "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdRecommendationsTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'movies' | 'shows'",
      sort: "'rank' | 'added' | 'released' | 'title'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdStatsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdWatchedTypeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', type: "'movies' | 'shows'" })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdWatchingHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})

export const getUsersIdWatchlistTypeSortHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'movies' | 'shows' | 'seasons' | 'episodes'",
      sort: "'rank' | 'added' | 'released' | 'title'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })['~standard'],
  },
})
