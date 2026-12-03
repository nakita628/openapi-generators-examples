import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersAuthenticateByNameHandler,
  postUsersAuthenticateWithQuickConnectHandler,
  postUsersForgotPasswordHandler,
  postUsersForgotPasswordPinHandler,
  getUsersMeHandler,
  postUsersNewHandler,
  getUsersPublicHandler,
  getUsersUserIdHandler,
  postUsersUserIdHandler,
  deleteUsersUserIdHandler,
  postUsersUserIdAuthenticateHandler,
  postUsersUserIdConfigurationHandler,
  postUsersUserIdEasyPasswordHandler,
  postUsersUserIdFavoriteItemsItemIdHandler,
  deleteUsersUserIdFavoriteItemsItemIdHandler,
  getUsersUserIdGroupingOptionsHandler,
  getUsersUserIdImagesImageTypeHandler,
  postUsersUserIdImagesImageTypeHandler,
  deleteUsersUserIdImagesImageTypeHandler,
  headUsersUserIdImagesImageTypeHandler,
  getUsersUserIdImagesImageTypeImageIndexHandler,
  headUsersUserIdImagesImageTypeImageIndexHandler,
  postUsersUserIdImagesImageTypeIndexHandler,
  deleteUsersUserIdImagesImageTypeIndexHandler,
  getUsersUserIdItemsHandler,
  getUsersUserIdItemsLatestHandler,
  getUsersUserIdItemsResumeHandler,
  getUsersUserIdItemsRootHandler,
  getUsersUserIdItemsItemIdHandler,
  getUsersUserIdItemsItemIdIntrosHandler,
  getUsersUserIdItemsItemIdLocalTrailersHandler,
  postUsersUserIdItemsItemIdRatingHandler,
  deleteUsersUserIdItemsItemIdRatingHandler,
  getUsersUserIdItemsItemIdSpecialFeaturesHandler,
  postUsersUserIdPasswordHandler,
  postUsersUserIdPlayedItemsItemIdHandler,
  deleteUsersUserIdPlayedItemsItemIdHandler,
  postUsersUserIdPlayingItemsItemIdHandler,
  deleteUsersUserIdPlayingItemsItemIdHandler,
  postUsersUserIdPlayingItemsItemIdProgressHandler,
  postUsersUserIdPolicyHandler,
  getUsersUserIdSuggestionsHandler,
  getUsersUserIdViewsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/Users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/AuthenticateByName',
    postUsersAuthenticateByNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    postUsersAuthenticateWithQuickConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/ForgotPassword',
    postUsersForgotPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/ForgotPassword/Pin',
    postUsersForgotPasswordPinHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/Me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/New',
    postUsersNewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/Public',
    getUsersPublicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId',
    postUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Authenticate',
    postUsersUserIdAuthenticateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Configuration',
    postUsersUserIdConfigurationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/EasyPassword',
    postUsersUserIdEasyPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/FavoriteItems/:itemId',
    postUsersUserIdFavoriteItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId/FavoriteItems/:itemId',
    deleteUsersUserIdFavoriteItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/GroupingOptions',
    getUsersUserIdGroupingOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Images/:imageType',
    getUsersUserIdImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Images/:imageType',
    postUsersUserIdImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId/Images/:imageType',
    deleteUsersUserIdImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Users/:userId/Images/:imageType',
    headUsersUserIdImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Images/:imageType/:imageIndex',
    getUsersUserIdImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Users/:userId/Images/:imageType/:imageIndex',
    headUsersUserIdImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Images/:imageType/:index',
    postUsersUserIdImagesImageTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId/Images/:imageType/:index',
    deleteUsersUserIdImagesImageTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items',
    getUsersUserIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items/Latest',
    getUsersUserIdItemsLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items/Resume',
    getUsersUserIdItemsResumeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items/Root',
    getUsersUserIdItemsRootHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items/:itemId',
    getUsersUserIdItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items/:itemId/Intros',
    getUsersUserIdItemsItemIdIntrosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items/:itemId/LocalTrailers',
    getUsersUserIdItemsItemIdLocalTrailersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Items/:itemId/Rating',
    postUsersUserIdItemsItemIdRatingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId/Items/:itemId/Rating',
    deleteUsersUserIdItemsItemIdRatingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Items/:itemId/SpecialFeatures',
    getUsersUserIdItemsItemIdSpecialFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Password',
    postUsersUserIdPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/PlayedItems/:itemId',
    postUsersUserIdPlayedItemsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId/PlayedItems/:itemId',
    deleteUsersUserIdPlayedItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/PlayingItems/:itemId',
    postUsersUserIdPlayingItemsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId/PlayingItems/:itemId',
    deleteUsersUserIdPlayingItemsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/PlayingItems/:itemId/Progress',
    postUsersUserIdPlayingItemsItemIdProgressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Policy',
    postUsersUserIdPolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Suggestions',
    getUsersUserIdSuggestionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId/Views',
    getUsersUserIdViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
