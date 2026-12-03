import { Hono } from 'hono'
import {
  getUserIdHandler,
  postUserIdHandler,
  postUserIdApproveHandler,
  deleteUserIdDeleteAccountHandler,
  getUserIdDocumentsHandler,
  postUserIdDowngradeProofreaderHandler,
  getUserIdEarningsHandler,
  postUserIdFreezeAccountHandler,
  postUserIdMakeProofreaderHandler,
  postUserIdNotificationsSubscribeHandler,
  postUserIdNotificationsUnsubscribeHandler,
  getUserIdPaymentHandler,
  postUserIdPaymentHandler,
  getUserIdPermissionsHandler,
  postUserIdProfilePictureHandler,
  getUserIdProjectsVendorHandler,
  postUserIdRejectHandler,
  postUserIdResendEmailConfirmationHandler,
  getUserIdResponsivityHandler,
  getUserIdStatsHandler,
  getUserIdStatsPopularPairsHandler,
  getUserIdStatsProjectsHandler,
  postUserIdSuspendHandler,
  postUserIdUnfreezeAccountHandler,
  getUserIdUserGroupsHandler,
  postUserIdUserGroupsHandler,
} from '../routes'

export const userIdHandler = new Hono()
  .get(
    '/:userId',
    getUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId',
    postUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/approve',
    postUserIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:userId/delete-account',
    deleteUserIdDeleteAccountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/documents',
    getUserIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/downgrade-proofreader',
    postUserIdDowngradeProofreaderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/earnings',
    getUserIdEarningsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/freeze-account',
    postUserIdFreezeAccountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/make-proofreader',
    postUserIdMakeProofreaderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/notifications/subscribe',
    postUserIdNotificationsSubscribeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/notifications/unsubscribe',
    postUserIdNotificationsUnsubscribeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/payment',
    getUserIdPaymentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/payment',
    postUserIdPaymentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/permissions',
    getUserIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/profile-picture',
    postUserIdProfilePictureHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/projects/vendor',
    getUserIdProjectsVendorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/reject',
    postUserIdRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/resend-email-confirmation',
    postUserIdResendEmailConfirmationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/responsivity',
    getUserIdResponsivityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/stats',
    getUserIdStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/stats/popular-pairs',
    getUserIdStatsPopularPairsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/stats/projects',
    getUserIdStatsProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/suspend',
    postUserIdSuspendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/unfreeze-account',
    postUserIdUnfreezeAccountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/user-groups',
    getUserIdUserGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/user-groups',
    postUserIdUserGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
