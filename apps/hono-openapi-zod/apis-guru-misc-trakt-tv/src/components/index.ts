import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddHiddenItemsSchema = z.any().meta({ ref: 'Add_Hidden_Items' })

export type AddHiddenItems = z.infer<typeof AddHiddenItemsSchema>

export const AddListItemsSchema = z.any().meta({ ref: 'Add_List_Items' })

export type AddListItems = z.infer<typeof AddListItemsSchema>

export const AddRatingsSchema = z.any().meta({ ref: 'Add_Ratings' })

export type AddRatings = z.infer<typeof AddRatingsSchema>

export const AddToCollectionSchema = z.any().meta({ ref: 'Add_to_Collection' })

export type AddToCollection = z.infer<typeof AddToCollectionSchema>

export const AddToHistorySchema = z.any().meta({ ref: 'Add_to_History' })

export type AddToHistory = z.infer<typeof AddToHistorySchema>

export const AddToPersonalRecommendationsBETASchema = z
  .any()
  .meta({ ref: 'Add_to_Personal_Recommendations_-_BETA' })

export type AddToPersonalRecommendationsBETA = z.infer<
  typeof AddToPersonalRecommendationsBETASchema
>

export const AddToWatchlistSchema = z.any().meta({ ref: 'Add_to_Watchlist' })

export type AddToWatchlist = z.infer<typeof AddToWatchlistSchema>

export const AliasesSchema = z.any().meta({ ref: 'Aliases' })

export type Aliases = z.infer<typeof AliasesSchema>

export const AllDVDSchema = z.any().meta({ ref: 'All_DVD' })

export type AllDVD = z.infer<typeof AllDVDSchema>

export const AllMoviesSchema = z.any().meta({ ref: 'All_Movies' })

export type AllMovies = z.infer<typeof AllMoviesSchema>

export const AllNewShowsSchema = z.any().meta({ ref: 'All_New_Shows' })

export type AllNewShows = z.infer<typeof AllNewShowsSchema>

export const AllSeasonPremieresSchema = z.any().meta({ ref: 'All_Season_Premieres' })

export type AllSeasonPremieres = z.infer<typeof AllSeasonPremieresSchema>

export const AllShowsSchema = z.any().meta({ ref: 'All_Shows' })

export type AllShows = z.infer<typeof AllShowsSchema>

export const AnticipatedSchema = z.any().meta({ ref: 'Anticipated' })

export type Anticipated = z.infer<typeof AnticipatedSchema>

export const ApproveOrDenyFollowerRequestsSchema = z
  .any()
  .meta({ ref: 'Approve_or_Deny_Follower_Requests' })

export type ApproveOrDenyFollowerRequests = z.infer<typeof ApproveOrDenyFollowerRequestsSchema>

export const AuthorizeSchema = z.any().meta({ ref: 'Authorize' })

export type Authorize = z.infer<typeof AuthorizeSchema>

export const BoxOfficeSchema = z.any().meta({ ref: 'Box_Office' })

export type BoxOffice = z.infer<typeof BoxOfficeSchema>

export const CertificationsSchema = z.any().meta({ ref: 'Certifications' })

export type Certifications = z.infer<typeof CertificationsSchema>

export const CheckinSchema = z.any().meta({ ref: 'Checkin' })

export type Checkin = z.infer<typeof CheckinSchema>

export const CollaborationsSchema = z.any().meta({ ref: 'Collaborations' })

export type Collaborations = z.infer<typeof CollaborationsSchema>

export const CollectedSchema = z.any().meta({ ref: 'Collected' })

export type Collected = z.infer<typeof CollectedSchema>

export const CollectionSchema = z.any().meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionProgressSchema = z.any().meta({ ref: 'Collection_Progress' })

export type CollectionProgress = z.infer<typeof CollectionProgressSchema>

export const CommentSchema = z.any().meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const CommentsSchema = z.any().meta({ ref: 'Comments' })

export type Comments = z.infer<typeof CommentsSchema>

export const DeviceCodeSchema = z.any().meta({ ref: 'Device_Code' })

export type DeviceCode = z.infer<typeof DeviceCodeSchema>

export const FollowSchema = z.any().meta({ ref: 'Follow' })

export type Follow = z.infer<typeof FollowSchema>

export const FollowerRequestsSchema = z.any().meta({ ref: 'Follower_Requests' })

export type FollowerRequests = z.infer<typeof FollowerRequestsSchema>

export const FollowersSchema = z.any().meta({ ref: 'Followers' })

export type Followers = z.infer<typeof FollowersSchema>

export const FollowingSchema = z.any().meta({ ref: 'Following' })

export type Following = z.infer<typeof FollowingSchema>

export const FollowingRequestsSchema = z.any().meta({ ref: 'Following_Requests' })

export type FollowingRequests = z.infer<typeof FollowingRequestsSchema>

export const FriendsSchema = z.any().meta({ ref: 'Friends' })

export type Friends = z.infer<typeof FriendsSchema>

export const GetCollectionSchema = z.any().meta({ ref: 'Get_Collection' })

export type GetCollection = z.infer<typeof GetCollectionSchema>

export const GetHistorySchema = z.any().meta({ ref: 'Get_History' })

export type GetHistory = z.infer<typeof GetHistorySchema>

export const GetPersonalRecommendationsBETASchema = z
  .any()
  .meta({ ref: 'Get_Personal_Recommendations_-_BETA' })

export type GetPersonalRecommendationsBETA = z.infer<typeof GetPersonalRecommendationsBETASchema>

export const GetRatingsSchema = z.any().meta({ ref: 'Get_Ratings' })

export type GetRatings = z.infer<typeof GetRatingsSchema>

export const GetTokenSchema = z.any().meta({ ref: 'Get_Token' })

export type GetToken = z.infer<typeof GetTokenSchema>

export const GetWatchedSchema = z.any().meta({ ref: 'Get_Watched' })

export type GetWatched = z.infer<typeof GetWatchedSchema>

export const GetWatchlistSchema = z.any().meta({ ref: 'Get_Watchlist' })

export type GetWatchlist = z.infer<typeof GetWatchlistSchema>

export const HiddenItemsSchema = z.any().meta({ ref: 'Hidden_Items' })

export type HiddenItems = z.infer<typeof HiddenItemsSchema>

export const HideMovieSchema = z.any().meta({ ref: 'Hide_Movie' })

export type HideMovie = z.infer<typeof HideMovieSchema>

export const HideShowSchema = z.any().meta({ ref: 'Hide_Show' })

export type HideShow = z.infer<typeof HideShowSchema>

export const HistorySchema = z.any().meta({ ref: 'History' })

export type History = z.infer<typeof HistorySchema>

export const IDLookupSchema = z.any().meta({ ref: 'ID_Lookup' })

export type IDLookup = z.infer<typeof IDLookupSchema>

export const ItemSchema = z.any().meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const LastActivitiesSchema = z.any().meta({ ref: 'Last_Activities' })

export type LastActivities = z.infer<typeof LastActivitiesSchema>

export const LastEpisodeSchema = z.any().meta({ ref: 'Last_Episode' })

export type LastEpisode = z.infer<typeof LastEpisodeSchema>

export const LikeSchema = z.any().meta({ ref: 'Like' })

export type Like = z.infer<typeof LikeSchema>

export const LikesSchema = z.any().meta({ ref: 'Likes' })

export type Likes = z.infer<typeof LikesSchema>

export const ListSchema = z.any().meta({ ref: 'List' })

export type List = z.infer<typeof ListSchema>

export const ListCommentsSchema = z.any().meta({ ref: 'List_Comments' })

export type ListComments = z.infer<typeof ListCommentsSchema>

export const ListItemsSchema = z.any().meta({ ref: 'List_Items' })

export type ListItems = z.infer<typeof ListItemsSchema>

export const ListLikeSchema = z.any().meta({ ref: 'List_Like' })

export type ListLike = z.infer<typeof ListLikeSchema>

export const ListLikesSchema = z.any().meta({ ref: 'List_Likes' })

export type ListLikes = z.infer<typeof ListLikesSchema>

export const ListsSchema = z.any().meta({ ref: 'Lists' })

export type Lists = z.infer<typeof ListsSchema>

export const MoviesSchema = z.any().meta({ ref: 'Movies' })

export type Movies = z.infer<typeof MoviesSchema>

export const MyDVDSchema = z.any().meta({ ref: 'My_DVD' })

export type MyDVD = z.infer<typeof MyDVDSchema>

export const MyMoviesSchema = z.any().meta({ ref: 'My_Movies' })

export type MyMovies = z.infer<typeof MyMoviesSchema>

export const MyNewShowsSchema = z.any().meta({ ref: 'My_New_Shows' })

export type MyNewShows = z.infer<typeof MyNewShowsSchema>

export const MySeasonPremieresSchema = z.any().meta({ ref: 'My_Season_Premieres' })

export type MySeasonPremieres = z.infer<typeof MySeasonPremieresSchema>

export const MyShowsSchema = z.any().meta({ ref: 'My_Shows' })

export type MyShows = z.infer<typeof MyShowsSchema>

export const NextEpisodeSchema = z.any().meta({ ref: 'Next_Episode' })

export type NextEpisode = z.infer<typeof NextEpisodeSchema>

export const PauseSchema = z.any().meta({ ref: 'Pause' })

export type Pause = z.infer<typeof PauseSchema>

export const PeopleSchema = z.any().meta({ ref: 'People' })

export type People = z.infer<typeof PeopleSchema>

export const PersonalRecommendationsBETASchema = z
  .any()
  .meta({ ref: 'Personal_Recommendations_-_BETA' })

export type PersonalRecommendationsBETA = z.infer<typeof PersonalRecommendationsBETASchema>

export const PlaybackSchema = z.any().meta({ ref: 'Playback' })

export type Playback = z.infer<typeof PlaybackSchema>

export const PlayedSchema = z.any().meta({ ref: 'Played' })

export type Played = z.infer<typeof PlayedSchema>

export const PopularSchema = z.any().meta({ ref: 'Popular' })

export type Popular = z.infer<typeof PopularSchema>

export const ProfileSchema = z.any().meta({ ref: 'Profile' })

export type Profile = z.infer<typeof ProfileSchema>

export const RatingsSchema = z.any().meta({ ref: 'Ratings' })

export type Ratings = z.infer<typeof RatingsSchema>

export const RecentSchema = z.any().meta({ ref: 'Recent' })

export type Recent = z.infer<typeof RecentSchema>

export const RecommendedSchema = z.any().meta({ ref: 'Recommended' })

export type Recommended = z.infer<typeof RecommendedSchema>

export const RefreshTokenSchema = z.any().meta({ ref: 'Refresh_Token' })

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const RelatedSchema = z.any().meta({ ref: 'Related' })

export type Related = z.infer<typeof RelatedSchema>

export const ReleasesSchema = z.any().meta({ ref: 'Releases' })

export type Releases = z.infer<typeof ReleasesSchema>

export const RemoveHiddenItemsSchema = z.any().meta({ ref: 'Remove_Hidden_Items' })

export type RemoveHiddenItems = z.infer<typeof RemoveHiddenItemsSchema>

export const RemoveListItemsSchema = z.any().meta({ ref: 'Remove_List_Items' })

export type RemoveListItems = z.infer<typeof RemoveListItemsSchema>

export const RemovePlaybackSchema = z.any().meta({ ref: 'Remove_Playback' })

export type RemovePlayback = z.infer<typeof RemovePlaybackSchema>

export const RemoveRatingsSchema = z.any().meta({ ref: 'Remove_Ratings' })

export type RemoveRatings = z.infer<typeof RemoveRatingsSchema>

export const RemoveFromCollectionSchema = z.any().meta({ ref: 'Remove_from_Collection' })

export type RemoveFromCollection = z.infer<typeof RemoveFromCollectionSchema>

export const RemoveFromHistorySchema = z.any().meta({ ref: 'Remove_from_History' })

export type RemoveFromHistory = z.infer<typeof RemoveFromHistorySchema>

export const RemoveFromPersonalRecommendationsBETASchema = z
  .any()
  .meta({ ref: 'Remove_from_Personal_Recommendations_-_BETA' })

export type RemoveFromPersonalRecommendationsBETA = z.infer<
  typeof RemoveFromPersonalRecommendationsBETASchema
>

export const RemoveFromWatchlistSchema = z.any().meta({ ref: 'Remove_from_Watchlist' })

export type RemoveFromWatchlist = z.infer<typeof RemoveFromWatchlistSchema>

export const ReorderListItemsSchema = z.any().meta({ ref: 'Reorder_List_Items' })

export type ReorderListItems = z.infer<typeof ReorderListItemsSchema>

export const ReorderListsSchema = z.any().meta({ ref: 'Reorder_Lists' })

export type ReorderLists = z.infer<typeof ReorderListsSchema>

export const ReorderPersonalRecommendationsBETASchema = z
  .any()
  .meta({ ref: 'Reorder_Personal_Recommendations_-_BETA' })

export type ReorderPersonalRecommendationsBETA = z.infer<
  typeof ReorderPersonalRecommendationsBETASchema
>

export const ReorderWatchlistSchema = z.any().meta({ ref: 'Reorder_Watchlist' })

export type ReorderWatchlist = z.infer<typeof ReorderWatchlistSchema>

export const RepliesSchema = z.any().meta({ ref: 'Replies' })

export type Replies = z.infer<typeof RepliesSchema>

export const ResetWatchedProgressSchema = z.any().meta({ ref: 'Reset_Watched_Progress' })

export type ResetWatchedProgress = z.infer<typeof ResetWatchedProgressSchema>

export const RevokeTokenSchema = z.any().meta({ ref: 'Revoke_Token' })

export type RevokeToken = z.infer<typeof RevokeTokenSchema>

export const SavedFiltersSchema = z.any().meta({ ref: 'Saved_Filters' })

export type SavedFilters = z.infer<typeof SavedFiltersSchema>

export const SeasonSchema = z.any().meta({ ref: 'Season' })

export type Season = z.infer<typeof SeasonSchema>

export const SettingsSchema = z.any().meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const ShowsSchema = z.any().meta({ ref: 'Shows' })

export type Shows = z.infer<typeof ShowsSchema>

export const StartSchema = z.any().meta({ ref: 'Start' })

export type Start = z.infer<typeof StartSchema>

export const StatsSchema = z.any().meta({ ref: 'Stats' })

export type Stats = z.infer<typeof StatsSchema>

export const StopSchema = z.any().meta({ ref: 'Stop' })

export type Stop = z.infer<typeof StopSchema>

export const StudiosSchema = z.any().meta({ ref: 'Studios' })

export type Studios = z.infer<typeof StudiosSchema>

export const SummarySchema = z.any().meta({ ref: 'Summary' })

export type Summary = z.infer<typeof SummarySchema>

export const TextQuerySchema = z.any().meta({ ref: 'Text_Query' })

export type TextQuery = z.infer<typeof TextQuerySchema>

export const TranslationsSchema = z.any().meta({ ref: 'Translations' })

export type Translations = z.infer<typeof TranslationsSchema>

export const TrendingSchema = z.any().meta({ ref: 'Trending' })

export type Trending = z.infer<typeof TrendingSchema>

export const UpdatedIDsSchema = z.any().meta({ ref: 'Updated_IDs' })

export type UpdatedIDs = z.infer<typeof UpdatedIDsSchema>

export const UpdatesSchema = z.any().meta({ ref: 'Updates' })

export type Updates = z.infer<typeof UpdatesSchema>

export const WatchedSchema = z.any().meta({ ref: 'Watched' })

export type Watched = z.infer<typeof WatchedSchema>

export const WatchedProgressSchema = z.any().meta({ ref: 'Watched_Progress' })

export type WatchedProgress = z.infer<typeof WatchedProgressSchema>

export const WatchingSchema = z.any().meta({ ref: 'Watching' })

export type Watching = z.infer<typeof WatchingSchema>

export const WatchlistSchema = z.any().meta({ ref: 'Watchlist' })

export type Watchlist = z.infer<typeof WatchlistSchema>

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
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
                  seasons: z
                    .array(z.object({ number: z.number().exactOptional() }))
                    .exactOptional(),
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
      ),
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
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
      ),
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({ rank: z.array(z.number()).exactOptional() })
          .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
      ),
    },
  },
}
