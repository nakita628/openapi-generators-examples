import { Hono } from 'hono'
import {
  getUsersMeHandler,
  putUsersMeHandler,
  getUsersMeAlertsHandler,
  putUsersMeAlertsHandler,
  deleteUsersMeAlertsAlertIdHandler,
  postUsersMeEmailHandler,
  putUsersMeEmailNotBouncingHandler,
  getUsersMeGroupsHandler,
  putUsersMeLocationHandler,
  getUsersMeNoticesHandler,
  getUsersMePostLocationsHandler,
  putUsersMePostLocationsHandler,
  getUsersMePostsHandler,
  getUsersMePostsSearchHandler,
  postUsersMeProfileImageHandler,
  getUsersMeProfileImagesHandler,
  postUsersMeResendVerificationHandler,
  postUsersMeResetPasswordHandler,
  postUsersReportHandler,
  getUsersUserIdHandler,
  getUsersUserIdDisplayHandler,
  postUsersUserIdFeedbackHandler,
  deleteUsersUserIdFeedbackHandler,
  getUsersUserIdPostsHandler,
  getUsersUserIdPostsSearchHandler,
  getUsersUserIdProfileImageHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me',
    putUsersMeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/alerts',
    getUsersMeAlertsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/alerts',
    putUsersMeAlertsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/alerts/:alert_id',
    deleteUsersMeAlertsAlertIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/email',
    postUsersMeEmailHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/email/not-bouncing',
    putUsersMeEmailNotBouncingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/groups',
    getUsersMeGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/location',
    putUsersMeLocationHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/notices',
    getUsersMeNoticesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/post-locations',
    getUsersMePostLocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/post-locations',
    putUsersMePostLocationsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/posts',
    getUsersMePostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/posts/search',
    getUsersMePostsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/profile-image',
    postUsersMeProfileImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/profile-images',
    getUsersMeProfileImagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/resend-verification',
    postUsersMeResendVerificationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/reset-password',
    postUsersMeResetPasswordHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/report',
    postUsersReportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/display',
    getUsersUserIdDisplayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/feedback',
    postUsersUserIdFeedbackHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/feedback',
    deleteUsersUserIdFeedbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/posts',
    getUsersUserIdPostsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/posts/search',
    getUsersUserIdPostsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/profile-image',
    getUsersUserIdProfileImageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
