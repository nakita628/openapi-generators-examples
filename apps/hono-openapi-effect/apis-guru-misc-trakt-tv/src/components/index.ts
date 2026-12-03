import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AddHiddenItemsSchema = Schema.Unknown.annotate({ identifier: 'Add_Hidden_Items' })

export type AddHiddenItems = Schema.Schema.Type<typeof AddHiddenItemsSchema>

export const AddListItemsSchema = Schema.Unknown.annotate({ identifier: 'Add_List_Items' })

export type AddListItems = Schema.Schema.Type<typeof AddListItemsSchema>

export const AddRatingsSchema = Schema.Unknown.annotate({ identifier: 'Add_Ratings' })

export type AddRatings = Schema.Schema.Type<typeof AddRatingsSchema>

export const AddToCollectionSchema = Schema.Unknown.annotate({ identifier: 'Add_to_Collection' })

export type AddToCollection = Schema.Schema.Type<typeof AddToCollectionSchema>

export const AddToHistorySchema = Schema.Unknown.annotate({ identifier: 'Add_to_History' })

export type AddToHistory = Schema.Schema.Type<typeof AddToHistorySchema>

export const AddToPersonalRecommendationsBETASchema = Schema.Unknown.annotate({
  identifier: 'Add_to_Personal_Recommendations_-_BETA',
})

export type AddToPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof AddToPersonalRecommendationsBETASchema
>

export const AddToWatchlistSchema = Schema.Unknown.annotate({ identifier: 'Add_to_Watchlist' })

export type AddToWatchlist = Schema.Schema.Type<typeof AddToWatchlistSchema>

export const AliasesSchema = Schema.Unknown.annotate({ identifier: 'Aliases' })

export type Aliases = Schema.Schema.Type<typeof AliasesSchema>

export const AllDVDSchema = Schema.Unknown.annotate({ identifier: 'All_DVD' })

export type AllDVD = Schema.Schema.Type<typeof AllDVDSchema>

export const AllMoviesSchema = Schema.Unknown.annotate({ identifier: 'All_Movies' })

export type AllMovies = Schema.Schema.Type<typeof AllMoviesSchema>

export const AllNewShowsSchema = Schema.Unknown.annotate({ identifier: 'All_New_Shows' })

export type AllNewShows = Schema.Schema.Type<typeof AllNewShowsSchema>

export const AllSeasonPremieresSchema = Schema.Unknown.annotate({
  identifier: 'All_Season_Premieres',
})

export type AllSeasonPremieres = Schema.Schema.Type<typeof AllSeasonPremieresSchema>

export const AllShowsSchema = Schema.Unknown.annotate({ identifier: 'All_Shows' })

export type AllShows = Schema.Schema.Type<typeof AllShowsSchema>

export const AnticipatedSchema = Schema.Unknown.annotate({ identifier: 'Anticipated' })

export type Anticipated = Schema.Schema.Type<typeof AnticipatedSchema>

export const ApproveOrDenyFollowerRequestsSchema = Schema.Unknown.annotate({
  identifier: 'Approve_or_Deny_Follower_Requests',
})

export type ApproveOrDenyFollowerRequests = Schema.Schema.Type<
  typeof ApproveOrDenyFollowerRequestsSchema
>

export const AuthorizeSchema = Schema.Unknown.annotate({ identifier: 'Authorize' })

export type Authorize = Schema.Schema.Type<typeof AuthorizeSchema>

export const BoxOfficeSchema = Schema.Unknown.annotate({ identifier: 'Box_Office' })

export type BoxOffice = Schema.Schema.Type<typeof BoxOfficeSchema>

export const CertificationsSchema = Schema.Unknown.annotate({ identifier: 'Certifications' })

export type Certifications = Schema.Schema.Type<typeof CertificationsSchema>

export const CheckinSchema = Schema.Unknown.annotate({ identifier: 'Checkin' })

export type Checkin = Schema.Schema.Type<typeof CheckinSchema>

export const CollaborationsSchema = Schema.Unknown.annotate({ identifier: 'Collaborations' })

export type Collaborations = Schema.Schema.Type<typeof CollaborationsSchema>

export const CollectedSchema = Schema.Unknown.annotate({ identifier: 'Collected' })

export type Collected = Schema.Schema.Type<typeof CollectedSchema>

export const CollectionSchema = Schema.Unknown.annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionProgressSchema = Schema.Unknown.annotate({
  identifier: 'Collection_Progress',
})

export type CollectionProgress = Schema.Schema.Type<typeof CollectionProgressSchema>

export const CommentSchema = Schema.Unknown.annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentsSchema = Schema.Unknown.annotate({ identifier: 'Comments' })

export type Comments = Schema.Schema.Type<typeof CommentsSchema>

export const DeviceCodeSchema = Schema.Unknown.annotate({ identifier: 'Device_Code' })

export type DeviceCode = Schema.Schema.Type<typeof DeviceCodeSchema>

export const FollowSchema = Schema.Unknown.annotate({ identifier: 'Follow' })

export type Follow = Schema.Schema.Type<typeof FollowSchema>

export const FollowerRequestsSchema = Schema.Unknown.annotate({ identifier: 'Follower_Requests' })

export type FollowerRequests = Schema.Schema.Type<typeof FollowerRequestsSchema>

export const FollowersSchema = Schema.Unknown.annotate({ identifier: 'Followers' })

export type Followers = Schema.Schema.Type<typeof FollowersSchema>

export const FollowingSchema = Schema.Unknown.annotate({ identifier: 'Following' })

export type Following = Schema.Schema.Type<typeof FollowingSchema>

export const FollowingRequestsSchema = Schema.Unknown.annotate({ identifier: 'Following_Requests' })

export type FollowingRequests = Schema.Schema.Type<typeof FollowingRequestsSchema>

export const FriendsSchema = Schema.Unknown.annotate({ identifier: 'Friends' })

export type Friends = Schema.Schema.Type<typeof FriendsSchema>

export const GetCollectionSchema = Schema.Unknown.annotate({ identifier: 'Get_Collection' })

export type GetCollection = Schema.Schema.Type<typeof GetCollectionSchema>

export const GetHistorySchema = Schema.Unknown.annotate({ identifier: 'Get_History' })

export type GetHistory = Schema.Schema.Type<typeof GetHistorySchema>

export const GetPersonalRecommendationsBETASchema = Schema.Unknown.annotate({
  identifier: 'Get_Personal_Recommendations_-_BETA',
})

export type GetPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof GetPersonalRecommendationsBETASchema
>

export const GetRatingsSchema = Schema.Unknown.annotate({ identifier: 'Get_Ratings' })

export type GetRatings = Schema.Schema.Type<typeof GetRatingsSchema>

export const GetTokenSchema = Schema.Unknown.annotate({ identifier: 'Get_Token' })

export type GetToken = Schema.Schema.Type<typeof GetTokenSchema>

export const GetWatchedSchema = Schema.Unknown.annotate({ identifier: 'Get_Watched' })

export type GetWatched = Schema.Schema.Type<typeof GetWatchedSchema>

export const GetWatchlistSchema = Schema.Unknown.annotate({ identifier: 'Get_Watchlist' })

export type GetWatchlist = Schema.Schema.Type<typeof GetWatchlistSchema>

export const HiddenItemsSchema = Schema.Unknown.annotate({ identifier: 'Hidden_Items' })

export type HiddenItems = Schema.Schema.Type<typeof HiddenItemsSchema>

export const HideMovieSchema = Schema.Unknown.annotate({ identifier: 'Hide_Movie' })

export type HideMovie = Schema.Schema.Type<typeof HideMovieSchema>

export const HideShowSchema = Schema.Unknown.annotate({ identifier: 'Hide_Show' })

export type HideShow = Schema.Schema.Type<typeof HideShowSchema>

export const HistorySchema = Schema.Unknown.annotate({ identifier: 'History' })

export type History = Schema.Schema.Type<typeof HistorySchema>

export const IDLookupSchema = Schema.Unknown.annotate({ identifier: 'ID_Lookup' })

export type IDLookup = Schema.Schema.Type<typeof IDLookupSchema>

export const ItemSchema = Schema.Unknown.annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const LastActivitiesSchema = Schema.Unknown.annotate({ identifier: 'Last_Activities' })

export type LastActivities = Schema.Schema.Type<typeof LastActivitiesSchema>

export const LastEpisodeSchema = Schema.Unknown.annotate({ identifier: 'Last_Episode' })

export type LastEpisode = Schema.Schema.Type<typeof LastEpisodeSchema>

export const LikeSchema = Schema.Unknown.annotate({ identifier: 'Like' })

export type Like = Schema.Schema.Type<typeof LikeSchema>

export const LikesSchema = Schema.Unknown.annotate({ identifier: 'Likes' })

export type Likes = Schema.Schema.Type<typeof LikesSchema>

export const ListSchema = Schema.Unknown.annotate({ identifier: 'List' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const ListCommentsSchema = Schema.Unknown.annotate({ identifier: 'List_Comments' })

export type ListComments = Schema.Schema.Type<typeof ListCommentsSchema>

export const ListItemsSchema = Schema.Unknown.annotate({ identifier: 'List_Items' })

export type ListItems = Schema.Schema.Type<typeof ListItemsSchema>

export const ListLikeSchema = Schema.Unknown.annotate({ identifier: 'List_Like' })

export type ListLike = Schema.Schema.Type<typeof ListLikeSchema>

export const ListLikesSchema = Schema.Unknown.annotate({ identifier: 'List_Likes' })

export type ListLikes = Schema.Schema.Type<typeof ListLikesSchema>

export const ListsSchema = Schema.Unknown.annotate({ identifier: 'Lists' })

export type Lists = Schema.Schema.Type<typeof ListsSchema>

export const MoviesSchema = Schema.Unknown.annotate({ identifier: 'Movies' })

export type Movies = Schema.Schema.Type<typeof MoviesSchema>

export const MyDVDSchema = Schema.Unknown.annotate({ identifier: 'My_DVD' })

export type MyDVD = Schema.Schema.Type<typeof MyDVDSchema>

export const MyMoviesSchema = Schema.Unknown.annotate({ identifier: 'My_Movies' })

export type MyMovies = Schema.Schema.Type<typeof MyMoviesSchema>

export const MyNewShowsSchema = Schema.Unknown.annotate({ identifier: 'My_New_Shows' })

export type MyNewShows = Schema.Schema.Type<typeof MyNewShowsSchema>

export const MySeasonPremieresSchema = Schema.Unknown.annotate({
  identifier: 'My_Season_Premieres',
})

export type MySeasonPremieres = Schema.Schema.Type<typeof MySeasonPremieresSchema>

export const MyShowsSchema = Schema.Unknown.annotate({ identifier: 'My_Shows' })

export type MyShows = Schema.Schema.Type<typeof MyShowsSchema>

export const NextEpisodeSchema = Schema.Unknown.annotate({ identifier: 'Next_Episode' })

export type NextEpisode = Schema.Schema.Type<typeof NextEpisodeSchema>

export const PauseSchema = Schema.Unknown.annotate({ identifier: 'Pause' })

export type Pause = Schema.Schema.Type<typeof PauseSchema>

export const PeopleSchema = Schema.Unknown.annotate({ identifier: 'People' })

export type People = Schema.Schema.Type<typeof PeopleSchema>

export const PersonalRecommendationsBETASchema = Schema.Unknown.annotate({
  identifier: 'Personal_Recommendations_-_BETA',
})

export type PersonalRecommendationsBETA = Schema.Schema.Type<
  typeof PersonalRecommendationsBETASchema
>

export const PlaybackSchema = Schema.Unknown.annotate({ identifier: 'Playback' })

export type Playback = Schema.Schema.Type<typeof PlaybackSchema>

export const PlayedSchema = Schema.Unknown.annotate({ identifier: 'Played' })

export type Played = Schema.Schema.Type<typeof PlayedSchema>

export const PopularSchema = Schema.Unknown.annotate({ identifier: 'Popular' })

export type Popular = Schema.Schema.Type<typeof PopularSchema>

export const ProfileSchema = Schema.Unknown.annotate({ identifier: 'Profile' })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const RatingsSchema = Schema.Unknown.annotate({ identifier: 'Ratings' })

export type Ratings = Schema.Schema.Type<typeof RatingsSchema>

export const RecentSchema = Schema.Unknown.annotate({ identifier: 'Recent' })

export type Recent = Schema.Schema.Type<typeof RecentSchema>

export const RecommendedSchema = Schema.Unknown.annotate({ identifier: 'Recommended' })

export type Recommended = Schema.Schema.Type<typeof RecommendedSchema>

export const RefreshTokenSchema = Schema.Unknown.annotate({ identifier: 'Refresh_Token' })

export type RefreshToken = Schema.Schema.Type<typeof RefreshTokenSchema>

export const RelatedSchema = Schema.Unknown.annotate({ identifier: 'Related' })

export type Related = Schema.Schema.Type<typeof RelatedSchema>

export const ReleasesSchema = Schema.Unknown.annotate({ identifier: 'Releases' })

export type Releases = Schema.Schema.Type<typeof ReleasesSchema>

export const RemoveHiddenItemsSchema = Schema.Unknown.annotate({
  identifier: 'Remove_Hidden_Items',
})

export type RemoveHiddenItems = Schema.Schema.Type<typeof RemoveHiddenItemsSchema>

export const RemoveListItemsSchema = Schema.Unknown.annotate({ identifier: 'Remove_List_Items' })

export type RemoveListItems = Schema.Schema.Type<typeof RemoveListItemsSchema>

export const RemovePlaybackSchema = Schema.Unknown.annotate({ identifier: 'Remove_Playback' })

export type RemovePlayback = Schema.Schema.Type<typeof RemovePlaybackSchema>

export const RemoveRatingsSchema = Schema.Unknown.annotate({ identifier: 'Remove_Ratings' })

export type RemoveRatings = Schema.Schema.Type<typeof RemoveRatingsSchema>

export const RemoveFromCollectionSchema = Schema.Unknown.annotate({
  identifier: 'Remove_from_Collection',
})

export type RemoveFromCollection = Schema.Schema.Type<typeof RemoveFromCollectionSchema>

export const RemoveFromHistorySchema = Schema.Unknown.annotate({
  identifier: 'Remove_from_History',
})

export type RemoveFromHistory = Schema.Schema.Type<typeof RemoveFromHistorySchema>

export const RemoveFromPersonalRecommendationsBETASchema = Schema.Unknown.annotate({
  identifier: 'Remove_from_Personal_Recommendations_-_BETA',
})

export type RemoveFromPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof RemoveFromPersonalRecommendationsBETASchema
>

export const RemoveFromWatchlistSchema = Schema.Unknown.annotate({
  identifier: 'Remove_from_Watchlist',
})

export type RemoveFromWatchlist = Schema.Schema.Type<typeof RemoveFromWatchlistSchema>

export const ReorderListItemsSchema = Schema.Unknown.annotate({ identifier: 'Reorder_List_Items' })

export type ReorderListItems = Schema.Schema.Type<typeof ReorderListItemsSchema>

export const ReorderListsSchema = Schema.Unknown.annotate({ identifier: 'Reorder_Lists' })

export type ReorderLists = Schema.Schema.Type<typeof ReorderListsSchema>

export const ReorderPersonalRecommendationsBETASchema = Schema.Unknown.annotate({
  identifier: 'Reorder_Personal_Recommendations_-_BETA',
})

export type ReorderPersonalRecommendationsBETA = Schema.Schema.Type<
  typeof ReorderPersonalRecommendationsBETASchema
>

export const ReorderWatchlistSchema = Schema.Unknown.annotate({ identifier: 'Reorder_Watchlist' })

export type ReorderWatchlist = Schema.Schema.Type<typeof ReorderWatchlistSchema>

export const RepliesSchema = Schema.Unknown.annotate({ identifier: 'Replies' })

export type Replies = Schema.Schema.Type<typeof RepliesSchema>

export const ResetWatchedProgressSchema = Schema.Unknown.annotate({
  identifier: 'Reset_Watched_Progress',
})

export type ResetWatchedProgress = Schema.Schema.Type<typeof ResetWatchedProgressSchema>

export const RevokeTokenSchema = Schema.Unknown.annotate({ identifier: 'Revoke_Token' })

export type RevokeToken = Schema.Schema.Type<typeof RevokeTokenSchema>

export const SavedFiltersSchema = Schema.Unknown.annotate({ identifier: 'Saved_Filters' })

export type SavedFilters = Schema.Schema.Type<typeof SavedFiltersSchema>

export const SeasonSchema = Schema.Unknown.annotate({ identifier: 'Season' })

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const SettingsSchema = Schema.Unknown.annotate({ identifier: 'Settings' })

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const ShowsSchema = Schema.Unknown.annotate({ identifier: 'Shows' })

export type Shows = Schema.Schema.Type<typeof ShowsSchema>

export const StartSchema = Schema.Unknown.annotate({ identifier: 'Start' })

export type Start = Schema.Schema.Type<typeof StartSchema>

export const StatsSchema = Schema.Unknown.annotate({ identifier: 'Stats' })

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const StopSchema = Schema.Unknown.annotate({ identifier: 'Stop' })

export type Stop = Schema.Schema.Type<typeof StopSchema>

export const StudiosSchema = Schema.Unknown.annotate({ identifier: 'Studios' })

export type Studios = Schema.Schema.Type<typeof StudiosSchema>

export const SummarySchema = Schema.Unknown.annotate({ identifier: 'Summary' })

export type Summary = Schema.Schema.Type<typeof SummarySchema>

export const TextQuerySchema = Schema.Unknown.annotate({ identifier: 'Text_Query' })

export type TextQuery = Schema.Schema.Type<typeof TextQuerySchema>

export const TranslationsSchema = Schema.Unknown.annotate({ identifier: 'Translations' })

export type Translations = Schema.Schema.Type<typeof TranslationsSchema>

export const TrendingSchema = Schema.Unknown.annotate({ identifier: 'Trending' })

export type Trending = Schema.Schema.Type<typeof TrendingSchema>

export const UpdatedIDsSchema = Schema.Unknown.annotate({ identifier: 'Updated_IDs' })

export type UpdatedIDs = Schema.Schema.Type<typeof UpdatedIDsSchema>

export const UpdatesSchema = Schema.Unknown.annotate({ identifier: 'Updates' })

export type Updates = Schema.Schema.Type<typeof UpdatesSchema>

export const WatchedSchema = Schema.Unknown.annotate({ identifier: 'Watched' })

export type Watched = Schema.Schema.Type<typeof WatchedSchema>

export const WatchedProgressSchema = Schema.Unknown.annotate({ identifier: 'Watched_Progress' })

export type WatchedProgress = Schema.Schema.Type<typeof WatchedProgressSchema>

export const WatchingSchema = Schema.Unknown.annotate({ identifier: 'Watching' })

export type Watching = Schema.Schema.Type<typeof WatchingSchema>

export const WatchlistSchema = Schema.Unknown.annotate({ identifier: 'Watchlist' })

export type Watchlist = Schema.Schema.Type<typeof WatchlistSchema>

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
                  ids: Schema.optionalKey(
                    Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) }),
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
        Schema.toStandardSchemaV1(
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
        Schema.toStandardSchemaV1(
          Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
            jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
          }),
        ),
      ),
    },
  },
}
