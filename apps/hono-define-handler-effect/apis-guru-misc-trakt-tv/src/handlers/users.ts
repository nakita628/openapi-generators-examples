import { Hono } from 'hono'
import {
  getUsersHiddenSectionHandler,
  postUsersHiddenSectionHandler,
  postUsersHiddenSectionRemoveHandler,
  getUsersRequestsHandler,
  getUsersRequestsFollowingHandler,
  postUsersRequestsIdHandler,
  deleteUsersRequestsIdHandler,
  getUsersSavedFiltersSectionHandler,
  getUsersSettingsHandler,
  getUsersIdHandler,
  getUsersIdCollectionTypeHandler,
  getUsersIdCommentsCommentTypeTypeHandler,
  postUsersIdFollowHandler,
  deleteUsersIdFollowHandler,
  getUsersIdFollowersHandler,
  getUsersIdFollowingHandler,
  getUsersIdFriendsHandler,
  getUsersIdHistoryTypeItemIdHandler,
  getUsersIdLikesTypeHandler,
  getUsersIdListsHandler,
  postUsersIdListsHandler,
  getUsersIdListsCollaborationsHandler,
  postUsersIdListsReorderHandler,
  getUsersIdListsListIdHandler,
  putUsersIdListsListIdHandler,
  deleteUsersIdListsListIdHandler,
  getUsersIdListsListIdCommentsSortHandler,
  postUsersIdListsListIdItemsHandler,
  postUsersIdListsListIdItemsRemoveHandler,
  postUsersIdListsListIdItemsReorderHandler,
  getUsersIdListsListIdItemsTypeHandler,
  postUsersIdListsListIdLikeHandler,
  deleteUsersIdListsListIdLikeHandler,
  getUsersIdListsListIdLikesHandler,
  getUsersIdRatingsTypeRatingHandler,
  getUsersIdRecommendationsTypeSortHandler,
  getUsersIdStatsHandler,
  getUsersIdWatchedTypeHandler,
  getUsersIdWatchingHandler,
  getUsersIdWatchlistTypeSortHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/hidden/:section',
    getUsersHiddenSectionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/hidden/:section',
    postUsersHiddenSectionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/hidden/:section/remove',
    postUsersHiddenSectionRemoveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/requests',
    getUsersRequestsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/requests/following',
    getUsersRequestsFollowingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/requests/:id',
    postUsersRequestsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/requests/:id',
    deleteUsersRequestsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/saved_filters/:section',
    getUsersSavedFiltersSectionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/settings',
    getUsersSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/collection/:type',
    getUsersIdCollectionTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/comments/:comment_type/:type',
    getUsersIdCommentsCommentTypeTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/follow',
    postUsersIdFollowHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/follow',
    deleteUsersIdFollowHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/followers',
    getUsersIdFollowersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/following',
    getUsersIdFollowingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/friends',
    getUsersIdFriendsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/history/:type/:item_id',
    getUsersIdHistoryTypeItemIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/likes/:type',
    getUsersIdLikesTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/lists',
    getUsersIdListsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/lists',
    postUsersIdListsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/lists/collaborations',
    getUsersIdListsCollaborationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/lists/reorder',
    postUsersIdListsReorderHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/lists/:list_id',
    getUsersIdListsListIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/lists/:list_id',
    putUsersIdListsListIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/lists/:list_id',
    deleteUsersIdListsListIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/lists/:list_id/comments/:sort',
    getUsersIdListsListIdCommentsSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/lists/:list_id/items',
    postUsersIdListsListIdItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/lists/:list_id/items/remove',
    postUsersIdListsListIdItemsRemoveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/lists/:list_id/items/reorder',
    postUsersIdListsListIdItemsReorderHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/lists/:list_id/items/:type',
    getUsersIdListsListIdItemsTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/lists/:list_id/like',
    postUsersIdListsListIdLikeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/lists/:list_id/like',
    deleteUsersIdListsListIdLikeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/lists/:list_id/likes',
    getUsersIdListsListIdLikesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/ratings/:type/:rating',
    getUsersIdRatingsTypeRatingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/recommendations/:type/:sort',
    getUsersIdRecommendationsTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/stats',
    getUsersIdStatsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/watched/:type',
    getUsersIdWatchedTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/watching',
    getUsersIdWatchingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/watchlist/:type/:sort',
    getUsersIdWatchlistTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
