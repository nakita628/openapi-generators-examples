import { Elysia, t } from 'elysia'
import {
  CategorySchema,
  EmbedSettingsSchema,
  ErrorSchema,
  LegacyErrorSchema,
  PictureSchema,
  ProjectSchema,
  TagSchema,
  UserSchema,
  VideoSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    Category: CategorySchema,
    EmbedSettings: EmbedSettingsSchema,
    Error: ErrorSchema,
    LegacyError: LegacyErrorSchema,
    Picture: PictureSchema,
    Project: ProjectSchema,
    Tag: TagSchema,
    User: UserSchema,
    Video: VideoSchema,
  })
  .get('/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.get_channelsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Channels\\Essentials'],
      summary: 'Get all channels',
      description: 'This method gets all existing channels.',
      operationId: 'get_channels',
    },
  })
  .post('/channels', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels\\Essentials'],
      summary: 'Create a channel',
      description: 'This method creates a new channel.',
      operationId: 'create_channel',
      security: [{ oauth2: ['create'] }],
    },
  })
  .get('/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channelParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Channels\\Essentials'],
      summary: 'Get a specific channel',
      description: 'This method gets a single channel.',
      operationId: 'get_channel',
    },
  })
  .delete('/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.delete_channelParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Channels\\Essentials'],
      summary: 'Delete a channel',
      description: 'This method deletes the specified channel.',
      operationId: 'delete_channel',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.edit_channelParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Channels\\Essentials'],
      summary: 'Edit a channel',
      description: 'This method edits the specified channel.',
      operationId: 'edit_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_categoriesParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Categories'],
      summary: 'Get all the categories in a channel',
      description: 'This method gets all the categories in the specified channel.',
      operationId: 'get_channel_categories',
    },
  })
  .put('/channels/:channel_id/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_channel_categoriesParams,
    body: ChannelsModel.add_channel_categoriesBody,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Categories'],
      summary: 'Add a list of categories to a channel',
      description: 'This method adds multiple categories to the specified channel.',
      operationId: 'add_channel_categories',
    },
  })
  .put('/channels/:channel_id/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.categorize_channelParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Categories'],
      summary: 'Categorize a channel',
      description: 'This method adds a channel to a category.',
      operationId: 'categorize_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/channels/:channel_id/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.delete_channel_categoryParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Categories'],
      summary: 'Remove a category from a channel',
      description: 'This method removes a single category from the specified channel.',
      operationId: 'delete_channel_category',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/moderators', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_moderatorsParams,
    query: ChannelsModel.get_channel_moderatorsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Channels\\Moderators'],
      summary: 'Get all the moderators in a channel',
      description: 'This method gets all the moderators of the specified channel.',
      operationId: 'get_channel_moderators',
    },
  })
  .put('/channels/:channel_id/moderators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_channel_moderatorsParams,
    body: ChannelsModel.add_channel_moderatorsBody,
    response: { 200: t.Void(), 400: 'Error', 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Moderators'],
      summary: 'Add a list of channel moderators',
      description:
        'This method adds multiple users as moderators to the specified channel. The authenticated user must be a follower to add them as a moderator.',
      operationId: 'add_channel_moderators',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/channels/:channel_id/moderators', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.remove_channel_moderatorsParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Moderators'],
      summary: 'Remove a list of channel moderators',
      description: 'This method removes multiple moderators from the specified channel.',
      operationId: 'remove_channel_moderators',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .patch('/channels/:channel_id/moderators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.replace_channel_moderatorsParams,
    body: ChannelsModel.replace_channel_moderatorsBody,
    response: {
      200: ChannelsModel.replace_channel_moderatorsResponse200,
      400: 'Error',
      403: 'LegacyError',
      404: 'LegacyError',
    },
    detail: {
      tags: ['Channels\\Moderators'],
      summary: 'Replace the moderators of a channel',
      description:
        'This method replaces the current list of channel moderators with a new list. The authenticated user must be a follower of each to add them as moderator.',
      operationId: 'replace_channel_moderators',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/moderators/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_moderatorParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Channels\\Moderators'],
      summary: 'Get a specific channel moderator',
      description: 'This method gets a single moderator of the specified channel.',
      operationId: 'get_channel_moderator',
    },
  })
  .put('/channels/:channel_id/moderators/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_channel_moderatorParams,
    response: { 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Moderators'],
      summary: 'Add a specific channel moderator',
      description:
        'This method adds a single user as a moderator to the specified channel. The authenticated user must be a follower to add them as a moderator.',
      operationId: 'add_channel_moderator',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/channels/:channel_id/moderators/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.remove_channel_moderatorParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Moderators'],
      summary: 'Remove a specific channel moderator',
      description: 'This method removes a single moderator from the specified channel.',
      operationId: 'remove_channel_moderator',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/privacy/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_privacy_usersParams,
    query: ChannelsModel.get_channel_privacy_usersQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Private channel members'],
      summary: 'Get all the users who can view a private channel',
      description:
        'This method gets all the users who have access to the specified private channel.',
      operationId: 'get_channel_privacy_users',
    },
  })
  .put('/channels/:channel_id/privacy/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.set_channel_privacy_usersParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Private channel members'],
      summary: 'Permit a list of users to view a private channel',
      description: 'This method gives multiple users access to the specified private channel.',
      operationId: 'set_channel_privacy_users',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .put('/channels/:channel_id/privacy/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.set_channel_privacy_userParams,
    response: { 200: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Channels\\Private channel members'],
      summary: 'Permit a specific user to view a private channel',
      description: 'This method gives a single user access to the specified private channel.',
      operationId: 'set_channel_privacy_user',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/channels/:channel_id/privacy/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.delete_channel_privacy_userParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Channels\\Private channel members'],
      summary: 'Restrict a user from viewing a private channel',
      description:
        'This method prevents a single user from being able to access the specified private channel.',
      operationId: 'delete_channel_privacy_user',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_tagsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Channels\\Tags'],
      summary: 'Get all the tags that have been added to a channel',
      description: 'This method gets all the tags that have been added to the specified channel.',
      operationId: 'get_channel_tags',
    },
  })
  .put('/channels/:channel_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_tags_to_channelParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels\\Tags'],
      summary: 'Add a list of tags to a channel',
      description: 'This method adds multiple tags to the specified channel.',
      operationId: 'add_tags_to_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.check_if_channel_has_tagParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Tags'],
      summary: 'Check if a tag has been added to a channel',
      description:
        'This method determines whether a specific tag has been added to the channel in question.',
      operationId: 'check_if_channel_has_tag',
    },
  })
  .put('/channels/:channel_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_channel_tagParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels\\Tags'],
      summary: 'Add a specific tag to a channel',
      description: 'This method adds a single tag to the specified channel.',
      operationId: 'add_channel_tag',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/channels/:channel_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.delete_tag_from_channelParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels\\Tags'],
      summary: 'Remove a tag from a channel',
      description: 'This method removes a single tag from the specified channel.',
      operationId: 'delete_tag_from_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_subscribersParams,
    query: ChannelsModel.get_channel_subscribersQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Get all the followers of a channel',
      description: 'This method gets all the followers of a specific channel.',
      operationId: 'get_channel_subscribers',
    },
  })
  .get('/channels/:channel_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_videosParams,
    query: ChannelsModel.get_channel_videosQuery,
    response: { 200: t.Void(), 304: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Get all the videos in a channel',
      description: 'This method gets all the videos in a specific channel.',
      operationId: 'get_channel_videos',
    },
  })
  .put('/channels/:channel_id/videos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_videos_to_channelParams,
    body: ChannelsModel.add_videos_to_channelBody,
    response: { 200: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Add a list of videos to a channel',
      description: 'This method gets all the videos in a specific channel.',
      operationId: 'add_videos_to_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/channels/:channel_id/videos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.remove_videos_from_channelParams,
    body: ChannelsModel.remove_videos_from_channelBody,
    response: { 204: 'Video', 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Remove a list of videos from a channel',
      description: 'This method removes multiple videos from a specific channel.',
      operationId: 'remove_videos_from_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_channel_videoParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Get a specific video in a channel',
      description:
        'This method returns a specific video in a channel. You can use it to determine whether the video is in the channel.',
      operationId: 'get_channel_video',
    },
  })
  .put('/channels/:channel_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_video_to_channelParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Add a specific video to a channel',
      description: 'This method adds a single video to the specified channel.',
      operationId: 'add_video_to_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/channels/:channel_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.delete_video_from_channelParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Remove a specific video from a channel',
      description: 'This method removes a single video from the channel in question.',
      operationId: 'delete_video_from_channel',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/videos/:video_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_comments_alt1Params,
    query: ChannelsModel.get_comments_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Get all the comments on a video',
      description: 'This method returns all the comments on the specified video.',
      operationId: 'get_comments_alt1',
    },
  })
  .post('/channels/:channel_id/videos/:video_id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.create_comment_alt1Params,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Add a comment to a video',
      description: 'This method adds a comment to the specified video.',
      operationId: 'create_comment_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/channels/:channel_id/videos/:video_id/credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_video_credits_alt1Params,
    query: ChannelsModel.get_video_credits_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Get all the credited users in a video',
      description: 'This method returns all the credited users in a video.',
      operationId: 'get_video_credits_alt1',
    },
  })
  .post('/channels/:channel_id/videos/:video_id/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_video_credit_alt1Params,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Credit a user in a video',
      description: 'This method adds a user credit to a video.',
      operationId: 'add_video_credit_alt1',
    },
  })
  .get('/channels/:channel_id/videos/:video_id/likes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_video_likes_alt1Params,
    query: ChannelsModel.get_video_likes_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video',
      description: 'This method gets all the users who have liked a particular video.',
      operationId: 'get_video_likes_alt1',
    },
  })
  .get('/channels/:channel_id/videos/:video_id/pictures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_video_thumbnails_alt1Params,
    query: ChannelsModel.get_video_thumbnails_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Get all the thumbnails of a video',
      description: 'This method returns all the thumbnail images of the specified video.',
      operationId: 'get_video_thumbnails_alt1',
    },
  })
  .post('/channels/:channel_id/videos/:video_id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.create_video_thumbnail_alt1Params,
    response: { 201: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Add a video thumbnail',
      description: 'This method adds a thumbnail image to the specified video.',
      operationId: 'create_video_thumbnail_alt1',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/channels/:channel_id/videos/:video_id/privacy/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_video_privacy_users_alt1Params,
    query: ChannelsModel.get_video_privacy_users_alt1Query,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Videos\\Viewing privacy'],
      summary: 'Get all the users who can view a private video',
      description:
        'This method returns all the users who have access to the specified private video.',
      operationId: 'get_video_privacy_users_alt1',
    },
  })
  .put('/channels/:channel_id/videos/:video_id/privacy/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.add_video_privacy_users_alt1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Viewing privacy'],
      summary: 'Permit a list of users to view a private video',
      description:
        'This method gives multiple users permission to view the specified private video. The body of the request should\nfollow our [batch request format](https://developer.vimeo.com/api/common-formats#working-with-batch-requests): each\nobject must contain a single uri field whose value is the URI of the user who can view the video.',
      operationId: 'add_video_privacy_users_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/channels/:channel_id/videos/:video_id/texttracks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.get_text_tracks_alt1Params,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text tracks'],
      summary: 'Get all the text tracks of a video',
      description: 'This method returns all the text tracks of the specified video.',
      operationId: 'get_text_tracks_alt1',
    },
  })
  .post('/channels/:channel_id/videos/:video_id/texttracks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.create_text_track_alt1Params,
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Text tracks'],
      summary: 'Add a text track to a video',
      description:
        'This method adds a text track to the specified video. For more information, see [Working with Text Track Uploads](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track_alt1',
      security: [{ oauth2: ['upload'] }],
    },
  })
