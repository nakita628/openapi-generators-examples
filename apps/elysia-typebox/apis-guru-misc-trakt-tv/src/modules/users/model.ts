import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  GetHiddenItemsParams: t.Object({
    section: t.UnionEnum(
      [
        'calendar',
        'progress_watched',
        'progress_watched_reset',
        'progress_collected',
        'recommendations',
        'comments',
      ],
      { default: undefined },
    ),
  }),
  GetHiddenItemsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['movie', 'show', 'season', 'user'], { default: undefined })),
  }),
  GetHiddenItemsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddHiddenItemsParams: t.Object({
    section: t.UnionEnum(
      ['calendar', 'progress_watched', 'progress_collected', 'recommendations'],
      { default: undefined },
    ),
  }),
  AddHiddenItemsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddHiddenItemsBody: t.Object(
    {
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(t.Object({ ids: t.Optional(t.Object({ trakt: t.Optional(t.Number()) })) })),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Optional(t.Array(t.Object({ number: t.Optional(t.Number()) }))),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  RemoveHiddenItemsParams: t.Object({
    section: t.UnionEnum(
      ['calendar', 'progress_watched', 'progress_collected', 'recommendations', 'comments'],
      { default: undefined },
    ),
  }),
  RemoveHiddenItemsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveHiddenItemsBody: t.Object(
    {
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
            title: t.Optional(t.String()),
            year: t.Optional(t.Number()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(t.Object({ ids: t.Optional(t.Object({ trakt: t.Optional(t.Number()) })) })),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
              tvdb: t.Optional(t.Number()),
            }),
            seasons: t.Optional(t.Array(t.Object({ number: t.Optional(t.Number()) }))),
            title: t.String(),
            year: t.Number(),
          }),
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  GetFollowRequestsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetPendingFollowingRequestsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  ApproveFollowRequestParams: t.Object({ id: t.String() }),
  ApproveFollowRequestHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  DenyFollowRequestParams: t.Object({ id: t.String() }),
  DenyFollowRequestHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetSavedFiltersParams: t.Object({
    section: t.UnionEnum(['movies', 'shows', 'calendars', 'search'], { default: undefined }),
  }),
  GetSavedFiltersHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RetrieveSettingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetUserProfileParams: t.Object({ id: t.String() }),
  GetUserProfileHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdCollectionByTypeParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['movies', 'shows'], { default: undefined }),
  }),
  getUsersByIdCollectionByTypeHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetCommentsParams: t.Object({
    id: t.String(),
    comment_type: t.UnionEnum(['all', 'reviews', 'shouts'], { default: undefined }),
    type: t.UnionEnum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists'], {
      default: undefined,
    }),
  }),
  GetCommentsQuery: t.Object({
    include_replies: t.Optional(t.UnionEnum(['true', 'false', 'only'], { default: undefined })),
  }),
  GetCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  FollowThisUserParams: t.Object({ id: t.String() }),
  FollowThisUserHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  UnfollowThisUserParams: t.Object({ id: t.String() }),
  UnfollowThisUserHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetFollowersParams: t.Object({ id: t.String() }),
  GetFollowersHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetFollowingParams: t.Object({ id: t.String() }),
  GetFollowingHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetFriendsParams: t.Object({ id: t.String() }),
  GetFriendsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdHistoryByTypeByItem_idParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['movies', 'shows', 'seasons', 'episodes'], { default: undefined }),
    item_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersByIdHistoryByTypeByItem_idQuery: t.Object({
    start_at: t.Optional(t.String()),
    end_at: t.Optional(t.String()),
  }),
  getUsersByIdHistoryByTypeByItem_idHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetLikesParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['comments', 'lists'], { default: undefined }),
  }),
  GetLikesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAUserSPersonalListsParams: t.Object({ id: t.String() }),
  GetAUserSPersonalListsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  CreatePersonalListParams: t.Object({ id: t.String() }),
  CreatePersonalListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  CreatePersonalListBody: t.Object(
    {
      allow_comments: t.Optional(t.Boolean()),
      description: t.Optional(t.String()),
      display_numbers: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
      privacy: t.Optional(t.String()),
      sort_by: t.Optional(t.String()),
      sort_how: t.Optional(t.String()),
    },
    {
      example: {
        allow_comments: true,
        description:
          'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
        display_numbers: true,
        name: 'Star Wars in machete order',
        privacy: 'public',
        sort_by: 'rank',
        sort_how: 'asc',
      },
    },
  ),
  GetAllListsAUserCanCollaborateOnParams: t.Object({ id: t.String() }),
  GetAllListsAUserCanCollaborateOnHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  ReorderAUserSListsParams: t.Object({ id: t.String() }),
  ReorderAUserSListsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  ReorderAUserSListsBody: t.Object(
    { rank: t.Optional(t.Array(t.Number())) },
    { example: { rank: [823, 224, 88768, 356456, 245, 2, 890] } },
  ),
  GetPersonalListParams: t.Object({ id: t.String(), list_id: t.String() }),
  GetPersonalListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  UpdatePersonalListParams: t.Object({ id: t.String(), list_id: t.String() }),
  UpdatePersonalListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  UpdatePersonalListBody: t.Object(
    {
      display_numbers: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
      privacy: t.Optional(t.String()),
      sort_by: t.Optional(t.String()),
      sort_how: t.Optional(t.String()),
    },
    {
      example: {
        display_numbers: false,
        name: 'Star Wars in NEW machete order',
        privacy: 'private',
        sort_by: 'rank',
        sort_how: 'asc',
      },
    },
  ),
  DeleteAUserSPersonalListParams: t.Object({ id: t.String(), list_id: t.String() }),
  DeleteAUserSPersonalListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdListsByList_idCommentsBySortParams: t.Object({
    id: t.String(),
    list_id: t.String(),
    sort: t.UnionEnum(['newest', 'oldest', 'likes', 'replies'], { default: undefined }),
  }),
  getUsersByIdListsByList_idCommentsBySortHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToPersonalListParams: t.Object({ id: t.String(), list_id: t.String() }),
  AddItemsToPersonalListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  AddItemsToPersonalListBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({ imdb: t.Optional(t.String()), trakt: t.Optional(t.Number()) }),
            notes: t.Optional(t.String()),
          }),
        ),
      ),
      people: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                slug: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
              }),
            ),
            name: t.Optional(t.String()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({ trakt: t.Optional(t.Number()) }),
            notes: t.Optional(t.String()),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number() }))),
                number: t.Number(),
              }),
            ),
          }),
        ),
      ),
    },
    {
      example: {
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
          { ids: { trakt: 1 }, seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }] },
        ],
      },
    },
  ),
  RemoveItemsFromPersonalListParams: t.Object({ id: t.String(), list_id: t.String() }),
  RemoveItemsFromPersonalListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveItemsFromPersonalListBody: t.Object(
    {
      episodes: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      movies: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({ imdb: t.Optional(t.String()), trakt: t.Optional(t.Number()) }),
          }),
        ),
      ),
      people: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                imdb: t.Optional(t.String()),
                slug: t.Optional(t.String()),
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
              }),
            ),
            name: t.Optional(t.String()),
          }),
        ),
      ),
      seasons: t.Optional(
        t.Array(
          t.Object({
            ids: t.Optional(
              t.Object({
                tmdb: t.Optional(t.Number()),
                trakt: t.Optional(t.Number()),
                tvdb: t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      ),
      shows: t.Optional(
        t.Array(
          t.Object({
            ids: t.Object({ trakt: t.Optional(t.Number()) }),
            seasons: t.Array(
              t.Object({
                episodes: t.Optional(t.Array(t.Object({ number: t.Number() }))),
                number: t.Number(),
              }),
            ),
          }),
        ),
      ),
    },
    {
      example: {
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
          { ids: { trakt: 1 }, seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }] },
        ],
      },
    },
  ),
  ReorderItemsOnAListParams: t.Object({ id: t.String(), list_id: t.String() }),
  ReorderItemsOnAListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  ReorderItemsOnAListBody: t.Object(
    { rank: t.Optional(t.Array(t.Number())) },
    { example: { rank: [923, 324, 98768, 456456, 345, 12, 990] } },
  ),
  GetItemsOnAPersonalListParams: t.Object({
    id: t.String(),
    list_id: t.String(),
    type: t.UnionEnum(['movie', 'show', 'season', 'episode', 'person'], { default: undefined }),
  }),
  GetItemsOnAPersonalListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  LikeAListParams: t.Object({ id: t.String(), list_id: t.String() }),
  LikeAListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveLikeOnAListParams: t.Object({ id: t.String(), list_id: t.String() }),
  RemoveLikeOnAListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdListsByList_idLikesParams: t.Object({ id: t.String(), list_id: t.String() }),
  getUsersByIdListsByList_idLikesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdRatingsByTypeByRatingParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['movies', 'shows', 'seasons', 'episodes', 'all'], { default: undefined }),
    rating: t.UnionEnum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], {
      default: undefined,
    }),
  }),
  getUsersByIdRatingsByTypeByRatingHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdRecommendationsByTypeBySortParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['movies', 'shows'], { default: undefined }),
    sort: t.UnionEnum(['rank', 'added', 'released', 'title'], { default: undefined }),
  }),
  getUsersByIdRecommendationsByTypeBySortHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetStatsParams: t.Object({ id: t.String() }),
  GetStatsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdWatchedByTypeParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['movies', 'shows'], { default: undefined }),
  }),
  getUsersByIdWatchedByTypeHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetWatchingParams: t.Object({ id: t.String() }),
  GetWatchingHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getUsersByIdWatchlistByTypeBySortParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['movies', 'shows', 'seasons', 'episodes'], { default: undefined }),
    sort: t.UnionEnum(['rank', 'added', 'released', 'title'], { default: undefined }),
  }),
  getUsersByIdWatchlistByTypeBySortHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
