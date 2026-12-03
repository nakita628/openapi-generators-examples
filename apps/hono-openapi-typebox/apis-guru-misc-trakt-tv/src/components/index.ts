import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AddHiddenItemsSchema = Type.Any({ ref: 'Add_Hidden_Items' })

export type AddHiddenItems = Static<typeof AddHiddenItemsSchema>

export const AddListItemsSchema = Type.Any({ ref: 'Add_List_Items' })

export type AddListItems = Static<typeof AddListItemsSchema>

export const AddRatingsSchema = Type.Any({ ref: 'Add_Ratings' })

export type AddRatings = Static<typeof AddRatingsSchema>

export const AddToCollectionSchema = Type.Any({ ref: 'Add_to_Collection' })

export type AddToCollection = Static<typeof AddToCollectionSchema>

export const AddToHistorySchema = Type.Any({ ref: 'Add_to_History' })

export type AddToHistory = Static<typeof AddToHistorySchema>

export const AddToPersonalRecommendationsBETASchema = Type.Any({
  ref: 'Add_to_Personal_Recommendations_-_BETA',
})

export type AddToPersonalRecommendationsBETA = Static<typeof AddToPersonalRecommendationsBETASchema>

export const AddToWatchlistSchema = Type.Any({ ref: 'Add_to_Watchlist' })

export type AddToWatchlist = Static<typeof AddToWatchlistSchema>

export const AliasesSchema = Type.Any({ ref: 'Aliases' })

export type Aliases = Static<typeof AliasesSchema>

export const AllDVDSchema = Type.Any({ ref: 'All_DVD' })

export type AllDVD = Static<typeof AllDVDSchema>

export const AllMoviesSchema = Type.Any({ ref: 'All_Movies' })

export type AllMovies = Static<typeof AllMoviesSchema>

export const AllNewShowsSchema = Type.Any({ ref: 'All_New_Shows' })

export type AllNewShows = Static<typeof AllNewShowsSchema>

export const AllSeasonPremieresSchema = Type.Any({ ref: 'All_Season_Premieres' })

export type AllSeasonPremieres = Static<typeof AllSeasonPremieresSchema>

export const AllShowsSchema = Type.Any({ ref: 'All_Shows' })

export type AllShows = Static<typeof AllShowsSchema>

export const AnticipatedSchema = Type.Any({ ref: 'Anticipated' })

export type Anticipated = Static<typeof AnticipatedSchema>

export const ApproveOrDenyFollowerRequestsSchema = Type.Any({
  ref: 'Approve_or_Deny_Follower_Requests',
})

export type ApproveOrDenyFollowerRequests = Static<typeof ApproveOrDenyFollowerRequestsSchema>

export const AuthorizeSchema = Type.Any({ ref: 'Authorize' })

export type Authorize = Static<typeof AuthorizeSchema>

export const BoxOfficeSchema = Type.Any({ ref: 'Box_Office' })

export type BoxOffice = Static<typeof BoxOfficeSchema>

export const CertificationsSchema = Type.Any({ ref: 'Certifications' })

export type Certifications = Static<typeof CertificationsSchema>

export const CheckinSchema = Type.Any({ ref: 'Checkin' })

export type Checkin = Static<typeof CheckinSchema>

export const CollaborationsSchema = Type.Any({ ref: 'Collaborations' })

export type Collaborations = Static<typeof CollaborationsSchema>

export const CollectedSchema = Type.Any({ ref: 'Collected' })

export type Collected = Static<typeof CollectedSchema>

export const CollectionSchema = Type.Any({ ref: 'Collection' })

export type Collection = Static<typeof CollectionSchema>

export const CollectionProgressSchema = Type.Any({ ref: 'Collection_Progress' })

export type CollectionProgress = Static<typeof CollectionProgressSchema>

export const CommentSchema = Type.Any({ ref: 'Comment' })

export type Comment = Static<typeof CommentSchema>

export const CommentsSchema = Type.Any({ ref: 'Comments' })

export type Comments = Static<typeof CommentsSchema>

export const DeviceCodeSchema = Type.Any({ ref: 'Device_Code' })

export type DeviceCode = Static<typeof DeviceCodeSchema>

export const FollowSchema = Type.Any({ ref: 'Follow' })

export type Follow = Static<typeof FollowSchema>

export const FollowerRequestsSchema = Type.Any({ ref: 'Follower_Requests' })

export type FollowerRequests = Static<typeof FollowerRequestsSchema>

export const FollowersSchema = Type.Any({ ref: 'Followers' })

export type Followers = Static<typeof FollowersSchema>

export const FollowingSchema = Type.Any({ ref: 'Following' })

export type Following = Static<typeof FollowingSchema>

export const FollowingRequestsSchema = Type.Any({ ref: 'Following_Requests' })

export type FollowingRequests = Static<typeof FollowingRequestsSchema>

export const FriendsSchema = Type.Any({ ref: 'Friends' })

export type Friends = Static<typeof FriendsSchema>

export const GetCollectionSchema = Type.Any({ ref: 'Get_Collection' })

export type GetCollection = Static<typeof GetCollectionSchema>

export const GetHistorySchema = Type.Any({ ref: 'Get_History' })

export type GetHistory = Static<typeof GetHistorySchema>

export const GetPersonalRecommendationsBETASchema = Type.Any({
  ref: 'Get_Personal_Recommendations_-_BETA',
})

export type GetPersonalRecommendationsBETA = Static<typeof GetPersonalRecommendationsBETASchema>

export const GetRatingsSchema = Type.Any({ ref: 'Get_Ratings' })

export type GetRatings = Static<typeof GetRatingsSchema>

export const GetTokenSchema = Type.Any({ ref: 'Get_Token' })

export type GetToken = Static<typeof GetTokenSchema>

export const GetWatchedSchema = Type.Any({ ref: 'Get_Watched' })

export type GetWatched = Static<typeof GetWatchedSchema>

export const GetWatchlistSchema = Type.Any({ ref: 'Get_Watchlist' })

export type GetWatchlist = Static<typeof GetWatchlistSchema>

export const HiddenItemsSchema = Type.Any({ ref: 'Hidden_Items' })

export type HiddenItems = Static<typeof HiddenItemsSchema>

export const HideMovieSchema = Type.Any({ ref: 'Hide_Movie' })

export type HideMovie = Static<typeof HideMovieSchema>

export const HideShowSchema = Type.Any({ ref: 'Hide_Show' })

export type HideShow = Static<typeof HideShowSchema>

export const HistorySchema = Type.Any({ ref: 'History' })

export type History = Static<typeof HistorySchema>

export const IDLookupSchema = Type.Any({ ref: 'ID_Lookup' })

export type IDLookup = Static<typeof IDLookupSchema>

export const ItemSchema = Type.Any({ ref: 'Item' })

export type Item = Static<typeof ItemSchema>

export const LastActivitiesSchema = Type.Any({ ref: 'Last_Activities' })

export type LastActivities = Static<typeof LastActivitiesSchema>

export const LastEpisodeSchema = Type.Any({ ref: 'Last_Episode' })

export type LastEpisode = Static<typeof LastEpisodeSchema>

export const LikeSchema = Type.Any({ ref: 'Like' })

export type Like = Static<typeof LikeSchema>

export const LikesSchema = Type.Any({ ref: 'Likes' })

export type Likes = Static<typeof LikesSchema>

export const ListSchema = Type.Any({ ref: 'List' })

export type List = Static<typeof ListSchema>

export const ListCommentsSchema = Type.Any({ ref: 'List_Comments' })

export type ListComments = Static<typeof ListCommentsSchema>

export const ListItemsSchema = Type.Any({ ref: 'List_Items' })

export type ListItems = Static<typeof ListItemsSchema>

export const ListLikeSchema = Type.Any({ ref: 'List_Like' })

export type ListLike = Static<typeof ListLikeSchema>

export const ListLikesSchema = Type.Any({ ref: 'List_Likes' })

export type ListLikes = Static<typeof ListLikesSchema>

export const ListsSchema = Type.Any({ ref: 'Lists' })

export type Lists = Static<typeof ListsSchema>

export const MoviesSchema = Type.Any({ ref: 'Movies' })

export type Movies = Static<typeof MoviesSchema>

export const MyDVDSchema = Type.Any({ ref: 'My_DVD' })

export type MyDVD = Static<typeof MyDVDSchema>

export const MyMoviesSchema = Type.Any({ ref: 'My_Movies' })

export type MyMovies = Static<typeof MyMoviesSchema>

export const MyNewShowsSchema = Type.Any({ ref: 'My_New_Shows' })

export type MyNewShows = Static<typeof MyNewShowsSchema>

export const MySeasonPremieresSchema = Type.Any({ ref: 'My_Season_Premieres' })

export type MySeasonPremieres = Static<typeof MySeasonPremieresSchema>

export const MyShowsSchema = Type.Any({ ref: 'My_Shows' })

export type MyShows = Static<typeof MyShowsSchema>

export const NextEpisodeSchema = Type.Any({ ref: 'Next_Episode' })

export type NextEpisode = Static<typeof NextEpisodeSchema>

export const PauseSchema = Type.Any({ ref: 'Pause' })

export type Pause = Static<typeof PauseSchema>

export const PeopleSchema = Type.Any({ ref: 'People' })

export type People = Static<typeof PeopleSchema>

export const PersonalRecommendationsBETASchema = Type.Any({
  ref: 'Personal_Recommendations_-_BETA',
})

export type PersonalRecommendationsBETA = Static<typeof PersonalRecommendationsBETASchema>

export const PlaybackSchema = Type.Any({ ref: 'Playback' })

export type Playback = Static<typeof PlaybackSchema>

export const PlayedSchema = Type.Any({ ref: 'Played' })

export type Played = Static<typeof PlayedSchema>

export const PopularSchema = Type.Any({ ref: 'Popular' })

export type Popular = Static<typeof PopularSchema>

export const ProfileSchema = Type.Any({ ref: 'Profile' })

export type Profile = Static<typeof ProfileSchema>

export const RatingsSchema = Type.Any({ ref: 'Ratings' })

export type Ratings = Static<typeof RatingsSchema>

export const RecentSchema = Type.Any({ ref: 'Recent' })

export type Recent = Static<typeof RecentSchema>

export const RecommendedSchema = Type.Any({ ref: 'Recommended' })

export type Recommended = Static<typeof RecommendedSchema>

export const RefreshTokenSchema = Type.Any({ ref: 'Refresh_Token' })

export type RefreshToken = Static<typeof RefreshTokenSchema>

export const RelatedSchema = Type.Any({ ref: 'Related' })

export type Related = Static<typeof RelatedSchema>

export const ReleasesSchema = Type.Any({ ref: 'Releases' })

export type Releases = Static<typeof ReleasesSchema>

export const RemoveHiddenItemsSchema = Type.Any({ ref: 'Remove_Hidden_Items' })

export type RemoveHiddenItems = Static<typeof RemoveHiddenItemsSchema>

export const RemoveListItemsSchema = Type.Any({ ref: 'Remove_List_Items' })

export type RemoveListItems = Static<typeof RemoveListItemsSchema>

export const RemovePlaybackSchema = Type.Any({ ref: 'Remove_Playback' })

export type RemovePlayback = Static<typeof RemovePlaybackSchema>

export const RemoveRatingsSchema = Type.Any({ ref: 'Remove_Ratings' })

export type RemoveRatings = Static<typeof RemoveRatingsSchema>

export const RemoveFromCollectionSchema = Type.Any({ ref: 'Remove_from_Collection' })

export type RemoveFromCollection = Static<typeof RemoveFromCollectionSchema>

export const RemoveFromHistorySchema = Type.Any({ ref: 'Remove_from_History' })

export type RemoveFromHistory = Static<typeof RemoveFromHistorySchema>

export const RemoveFromPersonalRecommendationsBETASchema = Type.Any({
  ref: 'Remove_from_Personal_Recommendations_-_BETA',
})

export type RemoveFromPersonalRecommendationsBETA = Static<
  typeof RemoveFromPersonalRecommendationsBETASchema
>

export const RemoveFromWatchlistSchema = Type.Any({ ref: 'Remove_from_Watchlist' })

export type RemoveFromWatchlist = Static<typeof RemoveFromWatchlistSchema>

export const ReorderListItemsSchema = Type.Any({ ref: 'Reorder_List_Items' })

export type ReorderListItems = Static<typeof ReorderListItemsSchema>

export const ReorderListsSchema = Type.Any({ ref: 'Reorder_Lists' })

export type ReorderLists = Static<typeof ReorderListsSchema>

export const ReorderPersonalRecommendationsBETASchema = Type.Any({
  ref: 'Reorder_Personal_Recommendations_-_BETA',
})

export type ReorderPersonalRecommendationsBETA = Static<
  typeof ReorderPersonalRecommendationsBETASchema
>

export const ReorderWatchlistSchema = Type.Any({ ref: 'Reorder_Watchlist' })

export type ReorderWatchlist = Static<typeof ReorderWatchlistSchema>

export const RepliesSchema = Type.Any({ ref: 'Replies' })

export type Replies = Static<typeof RepliesSchema>

export const ResetWatchedProgressSchema = Type.Any({ ref: 'Reset_Watched_Progress' })

export type ResetWatchedProgress = Static<typeof ResetWatchedProgressSchema>

export const RevokeTokenSchema = Type.Any({ ref: 'Revoke_Token' })

export type RevokeToken = Static<typeof RevokeTokenSchema>

export const SavedFiltersSchema = Type.Any({ ref: 'Saved_Filters' })

export type SavedFilters = Static<typeof SavedFiltersSchema>

export const SeasonSchema = Type.Any({ ref: 'Season' })

export type Season = Static<typeof SeasonSchema>

export const SettingsSchema = Type.Any({ ref: 'Settings' })

export type Settings = Static<typeof SettingsSchema>

export const ShowsSchema = Type.Any({ ref: 'Shows' })

export type Shows = Static<typeof ShowsSchema>

export const StartSchema = Type.Any({ ref: 'Start' })

export type Start = Static<typeof StartSchema>

export const StatsSchema = Type.Any({ ref: 'Stats' })

export type Stats = Static<typeof StatsSchema>

export const StopSchema = Type.Any({ ref: 'Stop' })

export type Stop = Static<typeof StopSchema>

export const StudiosSchema = Type.Any({ ref: 'Studios' })

export type Studios = Static<typeof StudiosSchema>

export const SummarySchema = Type.Any({ ref: 'Summary' })

export type Summary = Static<typeof SummarySchema>

export const TextQuerySchema = Type.Any({ ref: 'Text_Query' })

export type TextQuery = Static<typeof TextQuerySchema>

export const TranslationsSchema = Type.Any({ ref: 'Translations' })

export type Translations = Static<typeof TranslationsSchema>

export const TrendingSchema = Type.Any({ ref: 'Trending' })

export type Trending = Static<typeof TrendingSchema>

export const UpdatedIDsSchema = Type.Any({ ref: 'Updated_IDs' })

export type UpdatedIDs = Static<typeof UpdatedIDsSchema>

export const UpdatesSchema = Type.Any({ ref: 'Updates' })

export type Updates = Static<typeof UpdatesSchema>

export const WatchedSchema = Type.Any({ ref: 'Watched' })

export type Watched = Static<typeof WatchedSchema>

export const WatchedProgressSchema = Type.Any({ ref: 'Watched_Progress' })

export type WatchedProgress = Static<typeof WatchedProgressSchema>

export const WatchingSchema = Type.Any({ ref: 'Watching' })

export type Watching = Static<typeof WatchingSchema>

export const WatchlistSchema = Type.Any({ ref: 'Watchlist' })

export type Watchlist = Static<typeof WatchlistSchema>

export const Oauth2SecurityScheme = {
  flows: { authorizationCode: { authorizationUrl: '/', scopes: {}, tokenUrl: '/' } },
  type: 'oauth2',
}

export const AddHiddenItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              movies: Type.Optional(
                Type.Array(
                  Type.Object({
                    ids: Type.Object({
                      imdb: Type.Optional(Type.String()),
                      slug: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                    }),
                    title: Type.Optional(Type.String()),
                    year: Type.Optional(Type.Number()),
                  }),
                ),
              ),
              seasons: Type.Optional(
                Type.Array(
                  Type.Object({
                    ids: Type.Optional(Type.Object({ trakt: Type.Optional(Type.Number()) })),
                  }),
                ),
              ),
              shows: Type.Optional(
                Type.Array(
                  Type.Object({
                    ids: Type.Object({
                      imdb: Type.Optional(Type.String()),
                      slug: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                      tvdb: Type.Optional(Type.Number()),
                    }),
                    seasons: Type.Optional(
                      Type.Array(Type.Object({ number: Type.Optional(Type.Number()) })),
                    ),
                    title: Type.String(),
                    year: Type.Number(),
                  }),
                ),
              ),
            },
            {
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
            },
          ),
        ),
      ),
    },
  },
}
export const RemoveItemsFromCollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              episodes: Type.Optional(
                Type.Array(
                  Type.Object({
                    ids: Type.Optional(
                      Type.Object({
                        imdb: Type.Optional(Type.String()),
                        tmdb: Type.Optional(Type.Number()),
                        trakt: Type.Optional(Type.Number()),
                        tvdb: Type.Optional(Type.Number()),
                      }),
                    ),
                  }),
                ),
              ),
              movies: Type.Optional(
                Type.Array(
                  Type.Object({
                    ids: Type.Object({
                      imdb: Type.Optional(Type.String()),
                      slug: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                    }),
                    title: Type.Optional(Type.String()),
                    year: Type.Optional(Type.Number()),
                  }),
                ),
              ),
              seasons: Type.Optional(
                Type.Array(
                  Type.Object({
                    ids: Type.Optional(
                      Type.Object({
                        tmdb: Type.Optional(Type.Number()),
                        trakt: Type.Optional(Type.Number()),
                        tvdb: Type.Optional(Type.Number()),
                      }),
                    ),
                  }),
                ),
              ),
              shows: Type.Optional(
                Type.Array(
                  Type.Object({
                    ids: Type.Object({
                      imdb: Type.Optional(Type.String()),
                      slug: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                      tvdb: Type.Optional(Type.Number()),
                    }),
                    seasons: Type.Array(
                      Type.Object({
                        episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                        number: Type.Number(),
                      }),
                    ),
                    title: Type.String(),
                    year: Type.Number(),
                  }),
                ),
              ),
            },
            {
              examples: [
                {
                  episodes: [
                    { ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } },
                  ],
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
                      ids: {
                        imdb: 'tt0804503',
                        slug: 'mad-men',
                        tmdb: 1104,
                        trakt: 4,
                        tvdb: 80337,
                      },
                      seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                      title: 'Mad Men',
                      year: 2007,
                    },
                  ],
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}
export const ReorderWatchlistItemsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { rank: Type.Optional(Type.Array(Type.Number())) },
            { examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] },
          ),
        ),
      ),
    },
  },
}
