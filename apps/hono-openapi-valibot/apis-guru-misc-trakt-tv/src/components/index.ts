import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AddHiddenItemsSchema = v.pipe(v.any(), v.metadata({ ref: 'Add_Hidden_Items' }))

export type AddHiddenItems = v.InferOutput<typeof AddHiddenItemsSchema>

export const AddListItemsSchema = v.pipe(v.any(), v.metadata({ ref: 'Add_List_Items' }))

export type AddListItems = v.InferOutput<typeof AddListItemsSchema>

export const AddRatingsSchema = v.pipe(v.any(), v.metadata({ ref: 'Add_Ratings' }))

export type AddRatings = v.InferOutput<typeof AddRatingsSchema>

export const AddToCollectionSchema = v.pipe(v.any(), v.metadata({ ref: 'Add_to_Collection' }))

export type AddToCollection = v.InferOutput<typeof AddToCollectionSchema>

export const AddToHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'Add_to_History' }))

export type AddToHistory = v.InferOutput<typeof AddToHistorySchema>

export const AddToPersonalRecommendationsBETASchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Add_to_Personal_Recommendations_-_BETA' }),
)

export type AddToPersonalRecommendationsBETA = v.InferOutput<
  typeof AddToPersonalRecommendationsBETASchema
>

export const AddToWatchlistSchema = v.pipe(v.any(), v.metadata({ ref: 'Add_to_Watchlist' }))

export type AddToWatchlist = v.InferOutput<typeof AddToWatchlistSchema>

export const AliasesSchema = v.pipe(v.any(), v.metadata({ ref: 'Aliases' }))

export type Aliases = v.InferOutput<typeof AliasesSchema>

export const AllDVDSchema = v.pipe(v.any(), v.metadata({ ref: 'All_DVD' }))

export type AllDVD = v.InferOutput<typeof AllDVDSchema>

export const AllMoviesSchema = v.pipe(v.any(), v.metadata({ ref: 'All_Movies' }))

export type AllMovies = v.InferOutput<typeof AllMoviesSchema>

export const AllNewShowsSchema = v.pipe(v.any(), v.metadata({ ref: 'All_New_Shows' }))

export type AllNewShows = v.InferOutput<typeof AllNewShowsSchema>

export const AllSeasonPremieresSchema = v.pipe(v.any(), v.metadata({ ref: 'All_Season_Premieres' }))

export type AllSeasonPremieres = v.InferOutput<typeof AllSeasonPremieresSchema>

export const AllShowsSchema = v.pipe(v.any(), v.metadata({ ref: 'All_Shows' }))

export type AllShows = v.InferOutput<typeof AllShowsSchema>

export const AnticipatedSchema = v.pipe(v.any(), v.metadata({ ref: 'Anticipated' }))

export type Anticipated = v.InferOutput<typeof AnticipatedSchema>

export const ApproveOrDenyFollowerRequestsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Approve_or_Deny_Follower_Requests' }),
)

export type ApproveOrDenyFollowerRequests = v.InferOutput<
  typeof ApproveOrDenyFollowerRequestsSchema
>

export const AuthorizeSchema = v.pipe(v.any(), v.metadata({ ref: 'Authorize' }))

export type Authorize = v.InferOutput<typeof AuthorizeSchema>

export const BoxOfficeSchema = v.pipe(v.any(), v.metadata({ ref: 'Box_Office' }))

export type BoxOffice = v.InferOutput<typeof BoxOfficeSchema>

export const CertificationsSchema = v.pipe(v.any(), v.metadata({ ref: 'Certifications' }))

export type Certifications = v.InferOutput<typeof CertificationsSchema>

export const CheckinSchema = v.pipe(v.any(), v.metadata({ ref: 'Checkin' }))

export type Checkin = v.InferOutput<typeof CheckinSchema>

export const CollaborationsSchema = v.pipe(v.any(), v.metadata({ ref: 'Collaborations' }))

export type Collaborations = v.InferOutput<typeof CollaborationsSchema>

export const CollectedSchema = v.pipe(v.any(), v.metadata({ ref: 'Collected' }))

export type Collected = v.InferOutput<typeof CollectedSchema>

export const CollectionSchema = v.pipe(v.any(), v.metadata({ ref: 'Collection' }))

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionProgressSchema = v.pipe(v.any(), v.metadata({ ref: 'Collection_Progress' }))

export type CollectionProgress = v.InferOutput<typeof CollectionProgressSchema>

export const CommentSchema = v.pipe(v.any(), v.metadata({ ref: 'Comment' }))

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentsSchema = v.pipe(v.any(), v.metadata({ ref: 'Comments' }))

export type Comments = v.InferOutput<typeof CommentsSchema>

export const DeviceCodeSchema = v.pipe(v.any(), v.metadata({ ref: 'Device_Code' }))

export type DeviceCode = v.InferOutput<typeof DeviceCodeSchema>

export const FollowSchema = v.pipe(v.any(), v.metadata({ ref: 'Follow' }))

export type Follow = v.InferOutput<typeof FollowSchema>

export const FollowerRequestsSchema = v.pipe(v.any(), v.metadata({ ref: 'Follower_Requests' }))

export type FollowerRequests = v.InferOutput<typeof FollowerRequestsSchema>

export const FollowersSchema = v.pipe(v.any(), v.metadata({ ref: 'Followers' }))

export type Followers = v.InferOutput<typeof FollowersSchema>

export const FollowingSchema = v.pipe(v.any(), v.metadata({ ref: 'Following' }))

export type Following = v.InferOutput<typeof FollowingSchema>

export const FollowingRequestsSchema = v.pipe(v.any(), v.metadata({ ref: 'Following_Requests' }))

export type FollowingRequests = v.InferOutput<typeof FollowingRequestsSchema>

export const FriendsSchema = v.pipe(v.any(), v.metadata({ ref: 'Friends' }))

export type Friends = v.InferOutput<typeof FriendsSchema>

export const GetCollectionSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Collection' }))

export type GetCollection = v.InferOutput<typeof GetCollectionSchema>

export const GetHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'Get_History' }))

export type GetHistory = v.InferOutput<typeof GetHistorySchema>

export const GetPersonalRecommendationsBETASchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Get_Personal_Recommendations_-_BETA' }),
)

export type GetPersonalRecommendationsBETA = v.InferOutput<
  typeof GetPersonalRecommendationsBETASchema
>

export const GetRatingsSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Ratings' }))

export type GetRatings = v.InferOutput<typeof GetRatingsSchema>

export const GetTokenSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Token' }))

export type GetToken = v.InferOutput<typeof GetTokenSchema>

export const GetWatchedSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Watched' }))

export type GetWatched = v.InferOutput<typeof GetWatchedSchema>

export const GetWatchlistSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Watchlist' }))

export type GetWatchlist = v.InferOutput<typeof GetWatchlistSchema>

export const HiddenItemsSchema = v.pipe(v.any(), v.metadata({ ref: 'Hidden_Items' }))

export type HiddenItems = v.InferOutput<typeof HiddenItemsSchema>

export const HideMovieSchema = v.pipe(v.any(), v.metadata({ ref: 'Hide_Movie' }))

export type HideMovie = v.InferOutput<typeof HideMovieSchema>

export const HideShowSchema = v.pipe(v.any(), v.metadata({ ref: 'Hide_Show' }))

export type HideShow = v.InferOutput<typeof HideShowSchema>

export const HistorySchema = v.pipe(v.any(), v.metadata({ ref: 'History' }))

export type History = v.InferOutput<typeof HistorySchema>

export const IDLookupSchema = v.pipe(v.any(), v.metadata({ ref: 'ID_Lookup' }))

export type IDLookup = v.InferOutput<typeof IDLookupSchema>

export const ItemSchema = v.pipe(v.any(), v.metadata({ ref: 'Item' }))

export type Item = v.InferOutput<typeof ItemSchema>

export const LastActivitiesSchema = v.pipe(v.any(), v.metadata({ ref: 'Last_Activities' }))

export type LastActivities = v.InferOutput<typeof LastActivitiesSchema>

export const LastEpisodeSchema = v.pipe(v.any(), v.metadata({ ref: 'Last_Episode' }))

export type LastEpisode = v.InferOutput<typeof LastEpisodeSchema>

export const LikeSchema = v.pipe(v.any(), v.metadata({ ref: 'Like' }))

export type Like = v.InferOutput<typeof LikeSchema>

export const LikesSchema = v.pipe(v.any(), v.metadata({ ref: 'Likes' }))

export type Likes = v.InferOutput<typeof LikesSchema>

export const ListSchema = v.pipe(v.any(), v.metadata({ ref: 'List' }))

export type List = v.InferOutput<typeof ListSchema>

export const ListCommentsSchema = v.pipe(v.any(), v.metadata({ ref: 'List_Comments' }))

export type ListComments = v.InferOutput<typeof ListCommentsSchema>

export const ListItemsSchema = v.pipe(v.any(), v.metadata({ ref: 'List_Items' }))

export type ListItems = v.InferOutput<typeof ListItemsSchema>

export const ListLikeSchema = v.pipe(v.any(), v.metadata({ ref: 'List_Like' }))

export type ListLike = v.InferOutput<typeof ListLikeSchema>

export const ListLikesSchema = v.pipe(v.any(), v.metadata({ ref: 'List_Likes' }))

export type ListLikes = v.InferOutput<typeof ListLikesSchema>

export const ListsSchema = v.pipe(v.any(), v.metadata({ ref: 'Lists' }))

export type Lists = v.InferOutput<typeof ListsSchema>

export const MoviesSchema = v.pipe(v.any(), v.metadata({ ref: 'Movies' }))

export type Movies = v.InferOutput<typeof MoviesSchema>

export const MyDVDSchema = v.pipe(v.any(), v.metadata({ ref: 'My_DVD' }))

export type MyDVD = v.InferOutput<typeof MyDVDSchema>

export const MyMoviesSchema = v.pipe(v.any(), v.metadata({ ref: 'My_Movies' }))

export type MyMovies = v.InferOutput<typeof MyMoviesSchema>

export const MyNewShowsSchema = v.pipe(v.any(), v.metadata({ ref: 'My_New_Shows' }))

export type MyNewShows = v.InferOutput<typeof MyNewShowsSchema>

export const MySeasonPremieresSchema = v.pipe(v.any(), v.metadata({ ref: 'My_Season_Premieres' }))

export type MySeasonPremieres = v.InferOutput<typeof MySeasonPremieresSchema>

export const MyShowsSchema = v.pipe(v.any(), v.metadata({ ref: 'My_Shows' }))

export type MyShows = v.InferOutput<typeof MyShowsSchema>

export const NextEpisodeSchema = v.pipe(v.any(), v.metadata({ ref: 'Next_Episode' }))

export type NextEpisode = v.InferOutput<typeof NextEpisodeSchema>

export const PauseSchema = v.pipe(v.any(), v.metadata({ ref: 'Pause' }))

export type Pause = v.InferOutput<typeof PauseSchema>

export const PeopleSchema = v.pipe(v.any(), v.metadata({ ref: 'People' }))

export type People = v.InferOutput<typeof PeopleSchema>

export const PersonalRecommendationsBETASchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Personal_Recommendations_-_BETA' }),
)

export type PersonalRecommendationsBETA = v.InferOutput<typeof PersonalRecommendationsBETASchema>

export const PlaybackSchema = v.pipe(v.any(), v.metadata({ ref: 'Playback' }))

export type Playback = v.InferOutput<typeof PlaybackSchema>

export const PlayedSchema = v.pipe(v.any(), v.metadata({ ref: 'Played' }))

export type Played = v.InferOutput<typeof PlayedSchema>

export const PopularSchema = v.pipe(v.any(), v.metadata({ ref: 'Popular' }))

export type Popular = v.InferOutput<typeof PopularSchema>

export const ProfileSchema = v.pipe(v.any(), v.metadata({ ref: 'Profile' }))

export type Profile = v.InferOutput<typeof ProfileSchema>

export const RatingsSchema = v.pipe(v.any(), v.metadata({ ref: 'Ratings' }))

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const RecentSchema = v.pipe(v.any(), v.metadata({ ref: 'Recent' }))

export type Recent = v.InferOutput<typeof RecentSchema>

export const RecommendedSchema = v.pipe(v.any(), v.metadata({ ref: 'Recommended' }))

export type Recommended = v.InferOutput<typeof RecommendedSchema>

export const RefreshTokenSchema = v.pipe(v.any(), v.metadata({ ref: 'Refresh_Token' }))

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const RelatedSchema = v.pipe(v.any(), v.metadata({ ref: 'Related' }))

export type Related = v.InferOutput<typeof RelatedSchema>

export const ReleasesSchema = v.pipe(v.any(), v.metadata({ ref: 'Releases' }))

export type Releases = v.InferOutput<typeof ReleasesSchema>

export const RemoveHiddenItemsSchema = v.pipe(v.any(), v.metadata({ ref: 'Remove_Hidden_Items' }))

export type RemoveHiddenItems = v.InferOutput<typeof RemoveHiddenItemsSchema>

export const RemoveListItemsSchema = v.pipe(v.any(), v.metadata({ ref: 'Remove_List_Items' }))

export type RemoveListItems = v.InferOutput<typeof RemoveListItemsSchema>

export const RemovePlaybackSchema = v.pipe(v.any(), v.metadata({ ref: 'Remove_Playback' }))

export type RemovePlayback = v.InferOutput<typeof RemovePlaybackSchema>

export const RemoveRatingsSchema = v.pipe(v.any(), v.metadata({ ref: 'Remove_Ratings' }))

export type RemoveRatings = v.InferOutput<typeof RemoveRatingsSchema>

export const RemoveFromCollectionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Remove_from_Collection' }),
)

export type RemoveFromCollection = v.InferOutput<typeof RemoveFromCollectionSchema>

export const RemoveFromHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'Remove_from_History' }))

export type RemoveFromHistory = v.InferOutput<typeof RemoveFromHistorySchema>

export const RemoveFromPersonalRecommendationsBETASchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Remove_from_Personal_Recommendations_-_BETA' }),
)

export type RemoveFromPersonalRecommendationsBETA = v.InferOutput<
  typeof RemoveFromPersonalRecommendationsBETASchema
>

export const RemoveFromWatchlistSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Remove_from_Watchlist' }),
)

export type RemoveFromWatchlist = v.InferOutput<typeof RemoveFromWatchlistSchema>

export const ReorderListItemsSchema = v.pipe(v.any(), v.metadata({ ref: 'Reorder_List_Items' }))

export type ReorderListItems = v.InferOutput<typeof ReorderListItemsSchema>

export const ReorderListsSchema = v.pipe(v.any(), v.metadata({ ref: 'Reorder_Lists' }))

export type ReorderLists = v.InferOutput<typeof ReorderListsSchema>

export const ReorderPersonalRecommendationsBETASchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Reorder_Personal_Recommendations_-_BETA' }),
)

export type ReorderPersonalRecommendationsBETA = v.InferOutput<
  typeof ReorderPersonalRecommendationsBETASchema
>

export const ReorderWatchlistSchema = v.pipe(v.any(), v.metadata({ ref: 'Reorder_Watchlist' }))

export type ReorderWatchlist = v.InferOutput<typeof ReorderWatchlistSchema>

export const RepliesSchema = v.pipe(v.any(), v.metadata({ ref: 'Replies' }))

export type Replies = v.InferOutput<typeof RepliesSchema>

export const ResetWatchedProgressSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Reset_Watched_Progress' }),
)

export type ResetWatchedProgress = v.InferOutput<typeof ResetWatchedProgressSchema>

export const RevokeTokenSchema = v.pipe(v.any(), v.metadata({ ref: 'Revoke_Token' }))

export type RevokeToken = v.InferOutput<typeof RevokeTokenSchema>

export const SavedFiltersSchema = v.pipe(v.any(), v.metadata({ ref: 'Saved_Filters' }))

export type SavedFilters = v.InferOutput<typeof SavedFiltersSchema>

export const SeasonSchema = v.pipe(v.any(), v.metadata({ ref: 'Season' }))

export type Season = v.InferOutput<typeof SeasonSchema>

export const SettingsSchema = v.pipe(v.any(), v.metadata({ ref: 'Settings' }))

export type Settings = v.InferOutput<typeof SettingsSchema>

export const ShowsSchema = v.pipe(v.any(), v.metadata({ ref: 'Shows' }))

export type Shows = v.InferOutput<typeof ShowsSchema>

export const StartSchema = v.pipe(v.any(), v.metadata({ ref: 'Start' }))

export type Start = v.InferOutput<typeof StartSchema>

export const StatsSchema = v.pipe(v.any(), v.metadata({ ref: 'Stats' }))

export type Stats = v.InferOutput<typeof StatsSchema>

export const StopSchema = v.pipe(v.any(), v.metadata({ ref: 'Stop' }))

export type Stop = v.InferOutput<typeof StopSchema>

export const StudiosSchema = v.pipe(v.any(), v.metadata({ ref: 'Studios' }))

export type Studios = v.InferOutput<typeof StudiosSchema>

export const SummarySchema = v.pipe(v.any(), v.metadata({ ref: 'Summary' }))

export type Summary = v.InferOutput<typeof SummarySchema>

export const TextQuerySchema = v.pipe(v.any(), v.metadata({ ref: 'Text_Query' }))

export type TextQuery = v.InferOutput<typeof TextQuerySchema>

export const TranslationsSchema = v.pipe(v.any(), v.metadata({ ref: 'Translations' }))

export type Translations = v.InferOutput<typeof TranslationsSchema>

export const TrendingSchema = v.pipe(v.any(), v.metadata({ ref: 'Trending' }))

export type Trending = v.InferOutput<typeof TrendingSchema>

export const UpdatedIDsSchema = v.pipe(v.any(), v.metadata({ ref: 'Updated_IDs' }))

export type UpdatedIDs = v.InferOutput<typeof UpdatedIDsSchema>

export const UpdatesSchema = v.pipe(v.any(), v.metadata({ ref: 'Updates' }))

export type Updates = v.InferOutput<typeof UpdatesSchema>

export const WatchedSchema = v.pipe(v.any(), v.metadata({ ref: 'Watched' }))

export type Watched = v.InferOutput<typeof WatchedSchema>

export const WatchedProgressSchema = v.pipe(v.any(), v.metadata({ ref: 'Watched_Progress' }))

export type WatchedProgress = v.InferOutput<typeof WatchedProgressSchema>

export const WatchingSchema = v.pipe(v.any(), v.metadata({ ref: 'Watching' }))

export type Watching = v.InferOutput<typeof WatchingSchema>

export const WatchlistSchema = v.pipe(v.any(), v.metadata({ ref: 'Watchlist' }))

export type Watchlist = v.InferOutput<typeof WatchlistSchema>

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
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
      ),
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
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
      ),
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(v.object({ rank: v.array(v.number()) })),
          v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
        ),
      ),
    },
  },
}
