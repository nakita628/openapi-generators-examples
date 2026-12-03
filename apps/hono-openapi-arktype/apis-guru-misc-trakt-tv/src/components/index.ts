import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddHiddenItemsSchema = type('unknown').configure({ ref: 'Add_Hidden_Items' })

export type AddHiddenItems = typeof AddHiddenItemsSchema.infer

export const AddListItemsSchema = type('unknown').configure({ ref: 'Add_List_Items' })

export type AddListItems = typeof AddListItemsSchema.infer

export const AddRatingsSchema = type('unknown').configure({ ref: 'Add_Ratings' })

export type AddRatings = typeof AddRatingsSchema.infer

export const AddToCollectionSchema = type('unknown').configure({ ref: 'Add_to_Collection' })

export type AddToCollection = typeof AddToCollectionSchema.infer

export const AddToHistorySchema = type('unknown').configure({ ref: 'Add_to_History' })

export type AddToHistory = typeof AddToHistorySchema.infer

export const AddToPersonalRecommendationsBETASchema = type('unknown').configure({
  ref: 'Add_to_Personal_Recommendations_-_BETA',
})

export type AddToPersonalRecommendationsBETA = typeof AddToPersonalRecommendationsBETASchema.infer

export const AddToWatchlistSchema = type('unknown').configure({ ref: 'Add_to_Watchlist' })

export type AddToWatchlist = typeof AddToWatchlistSchema.infer

export const AliasesSchema = type('unknown').configure({ ref: 'Aliases' })

export type Aliases = typeof AliasesSchema.infer

export const AllDVDSchema = type('unknown').configure({ ref: 'All_DVD' })

export type AllDVD = typeof AllDVDSchema.infer

export const AllMoviesSchema = type('unknown').configure({ ref: 'All_Movies' })

export type AllMovies = typeof AllMoviesSchema.infer

export const AllNewShowsSchema = type('unknown').configure({ ref: 'All_New_Shows' })

export type AllNewShows = typeof AllNewShowsSchema.infer

export const AllSeasonPremieresSchema = type('unknown').configure({ ref: 'All_Season_Premieres' })

export type AllSeasonPremieres = typeof AllSeasonPremieresSchema.infer

export const AllShowsSchema = type('unknown').configure({ ref: 'All_Shows' })

export type AllShows = typeof AllShowsSchema.infer

export const AnticipatedSchema = type('unknown').configure({ ref: 'Anticipated' })

export type Anticipated = typeof AnticipatedSchema.infer

export const ApproveOrDenyFollowerRequestsSchema = type('unknown').configure({
  ref: 'Approve_or_Deny_Follower_Requests',
})

export type ApproveOrDenyFollowerRequests = typeof ApproveOrDenyFollowerRequestsSchema.infer

export const AuthorizeSchema = type('unknown').configure({ ref: 'Authorize' })

export type Authorize = typeof AuthorizeSchema.infer

export const BoxOfficeSchema = type('unknown').configure({ ref: 'Box_Office' })

export type BoxOffice = typeof BoxOfficeSchema.infer

export const CertificationsSchema = type('unknown').configure({ ref: 'Certifications' })

export type Certifications = typeof CertificationsSchema.infer

export const CheckinSchema = type('unknown').configure({ ref: 'Checkin' })

export type Checkin = typeof CheckinSchema.infer

export const CollaborationsSchema = type('unknown').configure({ ref: 'Collaborations' })

export type Collaborations = typeof CollaborationsSchema.infer

export const CollectedSchema = type('unknown').configure({ ref: 'Collected' })

export type Collected = typeof CollectedSchema.infer

export const CollectionSchema = type('unknown').configure({ ref: 'Collection' })

export type Collection = typeof CollectionSchema.infer

export const CollectionProgressSchema = type('unknown').configure({ ref: 'Collection_Progress' })

export type CollectionProgress = typeof CollectionProgressSchema.infer

export const CommentSchema = type('unknown').configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const CommentsSchema = type('unknown').configure({ ref: 'Comments' })

export type Comments = typeof CommentsSchema.infer

export const DeviceCodeSchema = type('unknown').configure({ ref: 'Device_Code' })

export type DeviceCode = typeof DeviceCodeSchema.infer

export const FollowSchema = type('unknown').configure({ ref: 'Follow' })

export type Follow = typeof FollowSchema.infer

export const FollowerRequestsSchema = type('unknown').configure({ ref: 'Follower_Requests' })

export type FollowerRequests = typeof FollowerRequestsSchema.infer

export const FollowersSchema = type('unknown').configure({ ref: 'Followers' })

export type Followers = typeof FollowersSchema.infer

export const FollowingSchema = type('unknown').configure({ ref: 'Following' })

export type Following = typeof FollowingSchema.infer

export const FollowingRequestsSchema = type('unknown').configure({ ref: 'Following_Requests' })

export type FollowingRequests = typeof FollowingRequestsSchema.infer

export const FriendsSchema = type('unknown').configure({ ref: 'Friends' })

export type Friends = typeof FriendsSchema.infer

export const GetCollectionSchema = type('unknown').configure({ ref: 'Get_Collection' })

export type GetCollection = typeof GetCollectionSchema.infer

export const GetHistorySchema = type('unknown').configure({ ref: 'Get_History' })

export type GetHistory = typeof GetHistorySchema.infer

export const GetPersonalRecommendationsBETASchema = type('unknown').configure({
  ref: 'Get_Personal_Recommendations_-_BETA',
})

export type GetPersonalRecommendationsBETA = typeof GetPersonalRecommendationsBETASchema.infer

export const GetRatingsSchema = type('unknown').configure({ ref: 'Get_Ratings' })

export type GetRatings = typeof GetRatingsSchema.infer

export const GetTokenSchema = type('unknown').configure({ ref: 'Get_Token' })

export type GetToken = typeof GetTokenSchema.infer

export const GetWatchedSchema = type('unknown').configure({ ref: 'Get_Watched' })

export type GetWatched = typeof GetWatchedSchema.infer

export const GetWatchlistSchema = type('unknown').configure({ ref: 'Get_Watchlist' })

export type GetWatchlist = typeof GetWatchlistSchema.infer

export const HiddenItemsSchema = type('unknown').configure({ ref: 'Hidden_Items' })

export type HiddenItems = typeof HiddenItemsSchema.infer

export const HideMovieSchema = type('unknown').configure({ ref: 'Hide_Movie' })

export type HideMovie = typeof HideMovieSchema.infer

export const HideShowSchema = type('unknown').configure({ ref: 'Hide_Show' })

export type HideShow = typeof HideShowSchema.infer

export const HistorySchema = type('unknown').configure({ ref: 'History' })

export type History = typeof HistorySchema.infer

export const IDLookupSchema = type('unknown').configure({ ref: 'ID_Lookup' })

export type IDLookup = typeof IDLookupSchema.infer

export const ItemSchema = type('unknown').configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const LastActivitiesSchema = type('unknown').configure({ ref: 'Last_Activities' })

export type LastActivities = typeof LastActivitiesSchema.infer

export const LastEpisodeSchema = type('unknown').configure({ ref: 'Last_Episode' })

export type LastEpisode = typeof LastEpisodeSchema.infer

export const LikeSchema = type('unknown').configure({ ref: 'Like' })

export type Like = typeof LikeSchema.infer

export const LikesSchema = type('unknown').configure({ ref: 'Likes' })

export type Likes = typeof LikesSchema.infer

export const ListSchema = type('unknown').configure({ ref: 'List' })

export type List = typeof ListSchema.infer

export const ListCommentsSchema = type('unknown').configure({ ref: 'List_Comments' })

export type ListComments = typeof ListCommentsSchema.infer

export const ListItemsSchema = type('unknown').configure({ ref: 'List_Items' })

export type ListItems = typeof ListItemsSchema.infer

export const ListLikeSchema = type('unknown').configure({ ref: 'List_Like' })

export type ListLike = typeof ListLikeSchema.infer

export const ListLikesSchema = type('unknown').configure({ ref: 'List_Likes' })

export type ListLikes = typeof ListLikesSchema.infer

export const ListsSchema = type('unknown').configure({ ref: 'Lists' })

export type Lists = typeof ListsSchema.infer

export const MoviesSchema = type('unknown').configure({ ref: 'Movies' })

export type Movies = typeof MoviesSchema.infer

export const MyDVDSchema = type('unknown').configure({ ref: 'My_DVD' })

export type MyDVD = typeof MyDVDSchema.infer

export const MyMoviesSchema = type('unknown').configure({ ref: 'My_Movies' })

export type MyMovies = typeof MyMoviesSchema.infer

export const MyNewShowsSchema = type('unknown').configure({ ref: 'My_New_Shows' })

export type MyNewShows = typeof MyNewShowsSchema.infer

export const MySeasonPremieresSchema = type('unknown').configure({ ref: 'My_Season_Premieres' })

export type MySeasonPremieres = typeof MySeasonPremieresSchema.infer

export const MyShowsSchema = type('unknown').configure({ ref: 'My_Shows' })

export type MyShows = typeof MyShowsSchema.infer

export const NextEpisodeSchema = type('unknown').configure({ ref: 'Next_Episode' })

export type NextEpisode = typeof NextEpisodeSchema.infer

export const PauseSchema = type('unknown').configure({ ref: 'Pause' })

export type Pause = typeof PauseSchema.infer

export const PeopleSchema = type('unknown').configure({ ref: 'People' })

export type People = typeof PeopleSchema.infer

export const PersonalRecommendationsBETASchema = type('unknown').configure({
  ref: 'Personal_Recommendations_-_BETA',
})

export type PersonalRecommendationsBETA = typeof PersonalRecommendationsBETASchema.infer

export const PlaybackSchema = type('unknown').configure({ ref: 'Playback' })

export type Playback = typeof PlaybackSchema.infer

export const PlayedSchema = type('unknown').configure({ ref: 'Played' })

export type Played = typeof PlayedSchema.infer

export const PopularSchema = type('unknown').configure({ ref: 'Popular' })

export type Popular = typeof PopularSchema.infer

export const ProfileSchema = type('unknown').configure({ ref: 'Profile' })

export type Profile = typeof ProfileSchema.infer

export const RatingsSchema = type('unknown').configure({ ref: 'Ratings' })

export type Ratings = typeof RatingsSchema.infer

export const RecentSchema = type('unknown').configure({ ref: 'Recent' })

export type Recent = typeof RecentSchema.infer

export const RecommendedSchema = type('unknown').configure({ ref: 'Recommended' })

export type Recommended = typeof RecommendedSchema.infer

export const RefreshTokenSchema = type('unknown').configure({ ref: 'Refresh_Token' })

export type RefreshToken = typeof RefreshTokenSchema.infer

export const RelatedSchema = type('unknown').configure({ ref: 'Related' })

export type Related = typeof RelatedSchema.infer

export const ReleasesSchema = type('unknown').configure({ ref: 'Releases' })

export type Releases = typeof ReleasesSchema.infer

export const RemoveHiddenItemsSchema = type('unknown').configure({ ref: 'Remove_Hidden_Items' })

export type RemoveHiddenItems = typeof RemoveHiddenItemsSchema.infer

export const RemoveListItemsSchema = type('unknown').configure({ ref: 'Remove_List_Items' })

export type RemoveListItems = typeof RemoveListItemsSchema.infer

export const RemovePlaybackSchema = type('unknown').configure({ ref: 'Remove_Playback' })

export type RemovePlayback = typeof RemovePlaybackSchema.infer

export const RemoveRatingsSchema = type('unknown').configure({ ref: 'Remove_Ratings' })

export type RemoveRatings = typeof RemoveRatingsSchema.infer

export const RemoveFromCollectionSchema = type('unknown').configure({
  ref: 'Remove_from_Collection',
})

export type RemoveFromCollection = typeof RemoveFromCollectionSchema.infer

export const RemoveFromHistorySchema = type('unknown').configure({ ref: 'Remove_from_History' })

export type RemoveFromHistory = typeof RemoveFromHistorySchema.infer

export const RemoveFromPersonalRecommendationsBETASchema = type('unknown').configure({
  ref: 'Remove_from_Personal_Recommendations_-_BETA',
})

export type RemoveFromPersonalRecommendationsBETA =
  typeof RemoveFromPersonalRecommendationsBETASchema.infer

export const RemoveFromWatchlistSchema = type('unknown').configure({ ref: 'Remove_from_Watchlist' })

export type RemoveFromWatchlist = typeof RemoveFromWatchlistSchema.infer

export const ReorderListItemsSchema = type('unknown').configure({ ref: 'Reorder_List_Items' })

export type ReorderListItems = typeof ReorderListItemsSchema.infer

export const ReorderListsSchema = type('unknown').configure({ ref: 'Reorder_Lists' })

export type ReorderLists = typeof ReorderListsSchema.infer

export const ReorderPersonalRecommendationsBETASchema = type('unknown').configure({
  ref: 'Reorder_Personal_Recommendations_-_BETA',
})

export type ReorderPersonalRecommendationsBETA =
  typeof ReorderPersonalRecommendationsBETASchema.infer

export const ReorderWatchlistSchema = type('unknown').configure({ ref: 'Reorder_Watchlist' })

export type ReorderWatchlist = typeof ReorderWatchlistSchema.infer

export const RepliesSchema = type('unknown').configure({ ref: 'Replies' })

export type Replies = typeof RepliesSchema.infer

export const ResetWatchedProgressSchema = type('unknown').configure({
  ref: 'Reset_Watched_Progress',
})

export type ResetWatchedProgress = typeof ResetWatchedProgressSchema.infer

export const RevokeTokenSchema = type('unknown').configure({ ref: 'Revoke_Token' })

export type RevokeToken = typeof RevokeTokenSchema.infer

export const SavedFiltersSchema = type('unknown').configure({ ref: 'Saved_Filters' })

export type SavedFilters = typeof SavedFiltersSchema.infer

export const SeasonSchema = type('unknown').configure({ ref: 'Season' })

export type Season = typeof SeasonSchema.infer

export const SettingsSchema = type('unknown').configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const ShowsSchema = type('unknown').configure({ ref: 'Shows' })

export type Shows = typeof ShowsSchema.infer

export const StartSchema = type('unknown').configure({ ref: 'Start' })

export type Start = typeof StartSchema.infer

export const StatsSchema = type('unknown').configure({ ref: 'Stats' })

export type Stats = typeof StatsSchema.infer

export const StopSchema = type('unknown').configure({ ref: 'Stop' })

export type Stop = typeof StopSchema.infer

export const StudiosSchema = type('unknown').configure({ ref: 'Studios' })

export type Studios = typeof StudiosSchema.infer

export const SummarySchema = type('unknown').configure({ ref: 'Summary' })

export type Summary = typeof SummarySchema.infer

export const TextQuerySchema = type('unknown').configure({ ref: 'Text_Query' })

export type TextQuery = typeof TextQuerySchema.infer

export const TranslationsSchema = type('unknown').configure({ ref: 'Translations' })

export type Translations = typeof TranslationsSchema.infer

export const TrendingSchema = type('unknown').configure({ ref: 'Trending' })

export type Trending = typeof TrendingSchema.infer

export const UpdatedIDsSchema = type('unknown').configure({ ref: 'Updated_IDs' })

export type UpdatedIDs = typeof UpdatedIDsSchema.infer

export const UpdatesSchema = type('unknown').configure({ ref: 'Updates' })

export type Updates = typeof UpdatesSchema.infer

export const WatchedSchema = type('unknown').configure({ ref: 'Watched' })

export type Watched = typeof WatchedSchema.infer

export const WatchedProgressSchema = type('unknown').configure({ ref: 'Watched_Progress' })

export type WatchedProgress = typeof WatchedProgressSchema.infer

export const WatchingSchema = type('unknown').configure({ ref: 'Watching' })

export type Watching = typeof WatchingSchema.infer

export const WatchlistSchema = type('unknown').configure({ ref: 'Watchlist' })

export type Watchlist = typeof WatchlistSchema.infer

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: { 'application/json': { schema: resolver(type({ 'rank?': 'number[]' })) } },
}
