import { Hono } from 'hono'
import {
  getAccountHandler,
  patchAccountHandler,
  getAccountBillingMethodsHandler,
  postAccountBillingMethodsHandler,
  getAccountBillingMethodsIdHandler,
  deleteAccountBillingMethodsIdHandler,
  getAccountBillingPurchasesHandler,
  postAccountBillingPurchasesHandler,
  putAccountBillingSubscriptionsIdHandler,
  deleteAccountBillingSubscriptionsIdHandler,
  getAccountDevicesHandler,
  postAccountDevicesHandler,
  postAccountDevicesAuthorizationHandler,
  getAccountDevicesIdHandler,
  deleteAccountDevicesIdHandler,
  putAccountDevicesIdNameHandler,
  getAccountEntitlementsHandler,
  getAccountItemsIdVideosHandler,
  getAccountItemsIdVideosGuardedHandler,
  getAccountNonceHandler,
  putAccountPasswordHandler,
  putAccountPinHandler,
  getAccountProfileHandler,
  getAccountProfileBookmarksHandler,
  getAccountProfileBookmarksListHandler,
  getAccountProfileBookmarksItemIdHandler,
  putAccountProfileBookmarksItemIdHandler,
  deleteAccountProfileBookmarksItemIdHandler,
  getAccountProfileContinueWatchingListHandler,
  getAccountProfileItemsItemIdNextHandler,
  getAccountProfileRatingsHandler,
  getAccountProfileRatingsListHandler,
  getAccountProfileRatingsItemIdHandler,
  putAccountProfileRatingsItemIdHandler,
  getAccountProfileWatchedHandler,
  deleteAccountProfileWatchedHandler,
  getAccountProfileWatchedListHandler,
  getAccountProfileWatchedItemIdHandler,
  putAccountProfileWatchedItemIdHandler,
  postAccountProfilesHandler,
  getAccountProfilesIdHandler,
  deleteAccountProfilesIdHandler,
  patchAccountProfilesIdHandler,
  postAccountRequestEmailVerificationHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account',
    getAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account',
    patchAccountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/billing/methods',
    getAccountBillingMethodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/billing/methods',
    postAccountBillingMethodsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/billing/methods/:id',
    getAccountBillingMethodsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/billing/methods/:id',
    deleteAccountBillingMethodsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/billing/purchases',
    getAccountBillingPurchasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/billing/purchases',
    postAccountBillingPurchasesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/billing/subscriptions/:id',
    putAccountBillingSubscriptionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/billing/subscriptions/:id',
    deleteAccountBillingSubscriptionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/devices',
    getAccountDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/devices',
    postAccountDevicesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/devices/authorization',
    postAccountDevicesAuthorizationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/devices/:id',
    getAccountDevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/devices/:id',
    deleteAccountDevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/devices/:id/name',
    putAccountDevicesIdNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/entitlements',
    getAccountEntitlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/items/:id/videos',
    getAccountItemsIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/items/:id/videos-guarded',
    getAccountItemsIdVideosGuardedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/nonce',
    getAccountNonceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/password',
    putAccountPasswordHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/pin',
    putAccountPinHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile',
    getAccountProfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/bookmarks',
    getAccountProfileBookmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/bookmarks/list',
    getAccountProfileBookmarksListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/bookmarks/:itemId',
    getAccountProfileBookmarksItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/profile/bookmarks/:itemId',
    putAccountProfileBookmarksItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/profile/bookmarks/:itemId',
    deleteAccountProfileBookmarksItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/continue-watching/list',
    getAccountProfileContinueWatchingListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/items/:itemId/next',
    getAccountProfileItemsItemIdNextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/ratings',
    getAccountProfileRatingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/ratings/list',
    getAccountProfileRatingsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/ratings/:itemId',
    getAccountProfileRatingsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/profile/ratings/:itemId',
    putAccountProfileRatingsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/watched',
    getAccountProfileWatchedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/profile/watched',
    deleteAccountProfileWatchedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/watched/list',
    getAccountProfileWatchedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profile/watched/:itemId',
    getAccountProfileWatchedItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/profile/watched/:itemId',
    putAccountProfileWatchedItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/profiles',
    postAccountProfilesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/profiles/:id',
    getAccountProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/profiles/:id',
    deleteAccountProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/profiles/:id',
    patchAccountProfilesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/request-email-verification',
    postAccountRequestEmailVerificationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
