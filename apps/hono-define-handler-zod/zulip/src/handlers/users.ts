import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  postUsersUserIdReactivateHandler,
  getUsersUserIdStatusHandler,
  postUsersUserIdStatusHandler,
  getUsersUserIdOrEmailPresenceHandler,
  getUsersMeHandler,
  deleteUsersMeHandler,
  postUsersMeApiKeyRegenerateHandler,
  getUsersMeAlertWordsHandler,
  postUsersMeAlertWordsHandler,
  deleteUsersMeAlertWordsHandler,
  postUsersMePresenceHandler,
  deleteUsersMeProfileDataHandler,
  patchUsersMeProfileDataHandler,
  postUsersMeStatusHandler,
  getUsersMeStreamIdTopicsHandler,
  getUsersMeSubscriptionsHandler,
  postUsersMeSubscriptionsHandler,
  deleteUsersMeSubscriptionsHandler,
  patchUsersMeSubscriptionsMutedTopicsHandler,
  postUsersMeMutedUsersMutedUserIdHandler,
  deleteUsersMeMutedUsersMutedUserIdHandler,
  postUsersMeApnsDeviceTokenHandler,
  deleteUsersMeApnsDeviceTokenHandler,
  postUsersMeAndroidGcmRegIdHandler,
  deleteUsersMeAndroidGcmRegIdHandler,
  getUsersUserIdSubscriptionsStreamIdHandler,
  getUsersUserIdChannelsHandler,
  postUsersMeAvatarHandler,
  deleteUsersMeAvatarHandler,
  postUsersMeSubscriptionsPropertiesHandler,
  patchUsersMeSubscriptionsStreamIdHandler,
  getUsersEmailHandler,
  patchUsersEmailHandler,
  getUsersUserIdHandler,
  deleteUsersUserIdHandler,
  patchUsersUserIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/reactivate',
    postUsersUserIdReactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/status',
    getUsersUserIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/status',
    postUsersUserIdStatusHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id_or_email/presence',
    getUsersUserIdOrEmailPresenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me',
    deleteUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/api_key/regenerate',
    postUsersMeApiKeyRegenerateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/alert_words',
    getUsersMeAlertWordsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/alert_words',
    postUsersMeAlertWordsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/alert_words',
    deleteUsersMeAlertWordsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/presence',
    postUsersMePresenceHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/profile_data',
    deleteUsersMeProfileDataHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/me/profile_data',
    patchUsersMeProfileDataHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/status',
    postUsersMeStatusHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/:stream_id/topics',
    getUsersMeStreamIdTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/subscriptions',
    getUsersMeSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/subscriptions',
    postUsersMeSubscriptionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/subscriptions',
    deleteUsersMeSubscriptionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/me/subscriptions/muted_topics',
    patchUsersMeSubscriptionsMutedTopicsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/muted_users/:muted_user_id',
    postUsersMeMutedUsersMutedUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/muted_users/:muted_user_id',
    deleteUsersMeMutedUsersMutedUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/apns_device_token',
    postUsersMeApnsDeviceTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/apns_device_token',
    deleteUsersMeApnsDeviceTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/android_gcm_reg_id',
    postUsersMeAndroidGcmRegIdHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/android_gcm_reg_id',
    deleteUsersMeAndroidGcmRegIdHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/subscriptions/:stream_id',
    getUsersUserIdSubscriptionsStreamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/channels',
    getUsersUserIdChannelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/avatar',
    postUsersMeAvatarHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/avatar',
    deleteUsersMeAvatarHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/subscriptions/properties',
    postUsersMeSubscriptionsPropertiesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/me/subscriptions/:stream_id',
    patchUsersMeSubscriptionsStreamIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:email',
    getUsersEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:email',
    patchUsersEmailHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id',
    deleteUsersUserIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id',
    patchUsersUserIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
