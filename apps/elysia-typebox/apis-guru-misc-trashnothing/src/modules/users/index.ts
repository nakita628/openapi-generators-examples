import { Elysia, t } from 'elysia'
import {
  AlertSchema,
  CurrentUserSchema,
  FeedbackSchema,
  GroupSchema,
  GroupNoticeSchema,
  PhotoSchema,
  PhotoResultSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Alert: AlertSchema,
    CurrentUser: CurrentUserSchema,
    Feedback: FeedbackSchema,
    Group: GroupSchema,
    GroupNotice: GroupNoticeSchema,
    Photo: PhotoSchema,
    PhotoResult: PhotoResultSchema,
    Post: PostSchema,
    PostSearchResult: PostSearchResultSchema,
    User: UserSchema,
  })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CurrentUser', 404: t.Void() },
    detail: { tags: ['users'], summary: 'Retrieve current user', operationId: 'get_current_user' },
  })
  .put('/users/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.update_current_userBody,
    response: { 200: 'CurrentUser', 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Update current user',
      description:
        'Update the current user.  All fields are optional so requests can update just one or multiple user properties at a time.\n',
      operationId: 'update_current_user',
    },
  })
  .get('/users/me/alerts', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.get_alertsResponse200 },
    detail: {
      tags: ['users'],
      summary: "List current users' email alerts",
      operationId: 'get_alerts',
    },
  })
  .put('/users/me/alerts', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.create_alertBody,
    response: { 200: 'Alert', 400: t.Void() },
    detail: { tags: ['users'], summary: 'Create an email alert', operationId: 'create_alert' },
  })
  .delete('/users/me/alerts/:alert_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_alertParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['users'], summary: 'Delete an email alert', operationId: 'delete_alert' },
  })
  .post('/users/me/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.change_emailBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Change email address',
      description:
        "Change the users' current email address.  A verification link will be emailed to the new email address to verify that the email account belongs to the user.  The email change will not take effect until the user clicks the link in the verification email.\n",
      operationId: 'change_email',
    },
  })
  .put('/users/me/email/not-bouncing', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CurrentUser', 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: "Set users' email address as not bouncing",
      description:
        "Resets an email address bouncing state to false.  The users' email address may be automatically marked as bouncing again if further emails sent to it are bounced.\n",
      operationId: 'set_email_not_bouncing',
    },
  })
  .get('/users/me/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.get_current_user_groupsQuery,
    response: { 200: UsersModel.get_current_user_groupsResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: "List current users' groups",
      operationId: 'get_current_user_groups',
    },
  })
  .put('/users/me/location', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.update_locationBody,
    response: { 200: 'CurrentUser', 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Update location',
      description:
        "Update the current users' location. The location is used to determine which posts are shown to the user (both public posts and group posts).\n",
      operationId: 'update_location',
    },
  })
  .get('/users/me/notices', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.get_user_group_noticesQuery,
    response: { 200: UsersModel.get_user_group_noticesResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: "List current users' group notices",
      operationId: 'get_user_group_notices',
    },
  })
  .get('/users/me/post-locations', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.get_post_locationsResponse200 },
    detail: {
      tags: ['users'],
      summary: "List current users' post locations",
      description: 'Only the most recent 3 post locations are returned.',
      operationId: 'get_post_locations',
    },
  })
  .put('/users/me/post-locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.save_post_locationBody,
    response: { 200: UsersModel.save_post_locationResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Save a post location for the current user',
      description:
        'Creates or updates a post location for the current user. Updates will happen when the name of the post location matches a previous post location.\n',
      operationId: 'save_post_location',
    },
  })
  .get('/users/me/posts', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.get_current_user_postsQuery,
    response: { 200: UsersModel.get_current_user_postsResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: "List current users' posts",
      description:
        'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
      operationId: 'get_current_user_posts',
    },
  })
  .get('/users/me/posts/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.search_current_user_postsQuery,
    response: { 200: UsersModel.search_current_user_postsResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: "Search current users' posts",
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
      operationId: 'search_current_user_posts',
    },
  })
  .post('/users/me/profile-image', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.set_profile_imageBody,
    response: { 200: UsersModel.set_profile_imageResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Set a profile image',
      description:
        'Profile images must be at least 90 pixels wide and tall.  And if the image used is not square it will be automatically cropped to be square.\n',
      operationId: 'set_profile_image',
    },
  })
  .get('/users/me/profile-images', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.get_profile_imagesResponse200 },
    detail: {
      tags: ['users'],
      summary: "List current users' profile images",
      operationId: 'get_profile_images',
    },
  })
  .post('/users/me/resend-verification', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Resend account verification email',
      operationId: 'resend_account_verification_email',
    },
  })
  .post('/users/me/reset-password', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Send password reset email',
      operationId: 'send_password_reset_email',
    },
  })
  .post('/users/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.report_userBody,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: { tags: ['users'], summary: 'Report a user', operationId: 'report_user' },
  })
  .get('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_userParams,
    response: { 200: 'User', 404: t.Void() },
    detail: { tags: ['users'], summary: 'Retrieve a user', operationId: 'get_user' },
  })
  .get('/users/:user_id/display', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_user_and_related_dataParams,
    response: { 200: UsersModel.get_user_and_related_dataResponse200, 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Retrieve user display info',
      description:
        'Retrieve a user and information related to the user (eg. recent posts) that is useful for displaying a more detailed view of the user.\n',
      operationId: 'get_user_and_related_data',
    },
  })
  .post('/users/:user_id/feedback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.submit_user_feedbackParams,
    body: UsersModel.submit_user_feedbackBody,
    response: { 200: UsersModel.submit_user_feedbackResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Submit feedback on a user',
      description:
        'Allows the current user to submit feedback on a user.  The current user can only leave feedback on a user if the feedback allowed property on that user is set to true (see User definition for more details). And the system will only store the most recent feedback submission that the current user has submitted on a user. If the current user submits feedback multiple times, the newest feedback will overwrite the older feedback. This allows users to update their feedback as long as the feedback allowed property allows it.\n',
      operationId: 'submit_user_feedback',
    },
  })
  .delete('/users/:user_id/feedback', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.remove_user_feedbackParams,
    response: { 200: UsersModel.remove_user_feedbackResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Remove feedback on a user',
      description: 'Allows the current user to remove feedback that they left on a user.\n',
      operationId: 'remove_user_feedback',
    },
  })
  .get('/users/:user_id/posts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_user_postsParams,
    query: UsersModel.get_user_postsQuery,
    response: { 200: UsersModel.get_user_postsResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'List posts by a user',
      description:
        'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
      operationId: 'get_user_posts',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .get('/users/:user_id/posts/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.search_user_postsParams,
    query: UsersModel.search_user_postsQuery,
    response: { 200: UsersModel.search_user_postsResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Search posts by a user',
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
      operationId: 'search_user_posts',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .get('/users/:user_id/profile-image', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_profile_image_fileParams,
    query: UsersModel.get_profile_image_fileQuery,
    response: { 302: t.Void(), 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: "Retrieve a users' profile image",
      description:
        'This is designed to be used as the src attribute of an HTML &lt;img&gt; tag to show the profile image of the given user.\n',
      operationId: 'get_profile_image_file',
    },
  })
