import { Elysia, t } from 'elysia'
import {
  AlbumSchema,
  CategorySchema,
  EmbedSettingsSchema,
  ErrorSchema,
  LegacyErrorSchema,
  OnDemandGenreSchema,
  OnDemandPageSchema,
  PictureSchema,
  ProjectSchema,
  PurchaseInteractionSchema,
  TagSchema,
  UserSchema,
  VideoSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Album: AlbumSchema,
    Category: CategorySchema,
    EmbedSettings: EmbedSettingsSchema,
    Error: ErrorSchema,
    LegacyError: LegacyErrorSchema,
    OnDemandGenre: OnDemandGenreSchema,
    OnDemandPage: OnDemandPageSchema,
    Picture: PictureSchema,
    Project: ProjectSchema,
    PurchaseInteraction: PurchaseInteractionSchema,
    Tag: TagSchema,
    User: UserSchema,
    Video: VideoSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.search_usersQuery,
    response: { 200: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Users\\Internal'],
      summary: 'Search for users',
      description: 'Information about this method appears below.',
      operationId: 'search_users',
    },
  })
  .get('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_userParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Essentials'],
      summary: 'Get a user',
      description: 'This method returns the representation of the authenticated user.',
      operationId: 'get_user',
    },
  })
  .patch('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.edit_userParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Essentials'],
      summary: 'Edit a user',
      description: 'This method edits the representation of the authenticated user.',
      operationId: 'edit_user',
    },
  })
  .get('/users/:user_id/albums', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_albumsParams,
    query: UsersModel.get_albumsQuery,
    response: { 200: UsersModel.get_albumsResponse200, 400: 'LegacyError' },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Get all the albums that belong to a user',
      description: "This method gets all the albums from the specified user's account.",
      operationId: 'get_albums',
    },
  })
  .post('/users/:user_id/albums', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.create_albumParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Create an album',
      description: 'This method creates a new album for the specified user.',
      operationId: 'create_album',
      security: [{ oauth2: ['create'] }],
    },
  })
  .get('/users/:user_id/albums/:album_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_albumParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Get a specific album',
      description: 'This method gets a single album.',
      operationId: 'get_album',
    },
  })
  .delete('/users/:user_id/albums/:album_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_albumParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Delete an album',
      description: "This method deletes an album from the owner's account.",
      operationId: 'delete_album',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/users/:user_id/albums/:album_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.edit_albumParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Edit an album',
      description: 'This method edits an album.',
      operationId: 'edit_album',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/users/:user_id/albums/:album_id/custom_thumbnails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_album_custom_thumbsParams,
    query: UsersModel.get_album_custom_thumbsQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Get all the custom upload thumbnails of an album',
      description: 'This method gets all the custom uploaded thumbnails from the specified album.',
      operationId: 'get_album_custom_thumbs',
    },
  })
  .post('/users/:user_id/albums/:album_id/custom_thumbnails', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.create_album_custom_thumbParams,
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Add a custom uploaded thumbnail',
      description:
        'This method adds an image file as a custom thumbnail to the specified album. For information on how to upload the thumbnail, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'create_album_custom_thumb',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_album_custom_thumbnailParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Get a specific custom uploaded album thumbnail',
      description: 'This method returns all the videos associated with the specified tag.',
      operationId: 'get_album_custom_thumbnail',
    },
  })
  .delete('/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_album_custom_thumbnailParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Remove a custom uploaded album thumbnail',
      description: 'This method removes a custom uploaded thumbnail from the specified album.',
      operationId: 'delete_album_custom_thumbnail',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .patch('/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.replace_album_custom_thumbParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Replace a custom uploaded album thumbnail',
      description:
        'This method replaces the specified custom uploaded album thumbnail with a new image file. For information on how to upload the thumbnail, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'replace_album_custom_thumb',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/users/:user_id/albums/:album_id/logos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_album_logosParams,
    query: UsersModel.get_album_logosQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album logos'],
      summary: 'Get all the custom logos of an album',
      description: 'This method gets all the custom logos from the specified album.',
      operationId: 'get_album_logos',
    },
  })
  .post('/users/:user_id/albums/:album_id/logos', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.create_album_logoParams,
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album logos'],
      summary: 'Add a custom album logo',
      description:
        'This method adds an image file as a custom logo to the specified album. For information on how to upload the logo, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'create_album_logo',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/users/:user_id/albums/:album_id/logos/:logo_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_album_logoParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album logos'],
      summary: 'Get a specific custom album logo',
      description: 'This method gets a single custom logo from the specified album.',
      operationId: 'get_album_logo',
    },
  })
  .delete('/users/:user_id/albums/:album_id/logos/:logo_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_album_logoParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album logos'],
      summary: 'Remove a custom album logo',
      description: 'This method removes a custom logo from the specified album.',
      operationId: 'delete_album_logo',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .patch('/users/:user_id/albums/:album_id/logos/:logo_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.replace_album_logoParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Custom album logos'],
      summary: 'Replace a custom album logo',
      description:
        'This method replaces the specified custom album logo with a new image file. For information on how to upload the logo, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'replace_album_logo',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/users/:user_id/albums/:album_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_album_videosParams,
    query: UsersModel.get_album_videosQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Get all the videos in an album',
      description: 'This method gets all the videos from the specified album.',
      operationId: 'get_album_videos',
    },
  })
  .put('/users/:user_id/albums/:album_id/videos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.replace_videos_in_albumParams,
    body: UsersModel.replace_videos_in_albumBody,
    response: { 201: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Replace all the videos in an album',
      description:
        'This method replaces all the existing videos in an album with one or more videos.',
      operationId: 'replace_videos_in_album',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/users/:user_id/albums/:album_id/videos/:video_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_album_videoParams,
    query: UsersModel.get_album_videoQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Get a specific video in an album',
      description:
        'This method gets a single video from an album. You can use this method to determine whether the album contains the specified video.',
      operationId: 'get_album_video',
    },
  })
  .put('/users/:user_id/albums/:album_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.add_video_to_albumParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Add a specific video to an album',
      description: 'This method adds a single video to the specified album.',
      operationId: 'add_video_to_album',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/users/:user_id/albums/:album_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.remove_video_from_albumParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Remove a video from an album',
      description: 'This method removes a video from the specified album.',
      operationId: 'remove_video_from_album',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .post(
    '/users/:user_id/albums/:album_id/videos/:video_id/set_album_thumbnail',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.set_video_as_album_thumbnailParams,
      body: UsersModel.set_video_as_album_thumbnailBody,
      response: { 200: 'Album', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['Albums\\Album videos'],
        summary: 'Set a video as the album thumbnail',
        description: 'Information about this method appears below.',
        operationId: 'set_video_as_album_thumbnail',
        security: [{ oauth2: ['edit'] }],
      },
    },
  )
  .get('/users/:user_id/appearances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_appearancesParams,
    query: UsersModel.get_appearancesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos in which a user appears',
      description:
        'This method returns all the videos in which the authenticated user has a credited appearance.',
      operationId: 'get_appearances',
    },
  })
  .get('/users/:user_id/categories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_category_subscriptionsParams,
    query: UsersModel.get_category_subscriptionsQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Get all the categories that a user follows',
      description: 'This method gets all the categories to which a particular user has subscribed.',
      operationId: 'get_category_subscriptions',
      security: [{ oauth2: ['private'] }],
    },
  })
  .get('/users/:user_id/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_if_user_subscribed_to_categoryParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Check if a user follows a category',
      description:
        'This method determines whether a particular user is subscribed to the specified category.',
      operationId: 'check_if_user_subscribed_to_category',
      security: [{ oauth2: ['private'] }],
    },
  })
  .put('/users/:user_id/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.subscribe_to_categoryParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Subscribe a user to a single category',
      description: 'This method subscribes the current user to a specified category.',
      operationId: 'subscribe_to_category',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unsubscribe_from_categoryParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Unsubscribe a user from a category',
      description: 'This method unsubscribes the current user from a specified category.',
      operationId: 'unsubscribe_from_category',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/users/:user_id/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_channel_subscriptionsParams,
    query: UsersModel.get_channel_subscriptionsQuery,
    response: { 200: t.Void(), 304: t.Void() },
    detail: {
      tags: ['Channels\\Essentials'],
      summary: 'Get all the channels to which a user subscribes',
      description: 'This method gets all the channels to which the specified user subscribes.',
      operationId: 'get_channel_subscriptions',
    },
  })
  .get('/users/:user_id/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_if_user_subscribed_to_channelParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Check if a user follows a channel',
      description:
        'This method determines whether a specific user is a follower of the channel in question.',
      operationId: 'check_if_user_subscribed_to_channel',
    },
  })
  .put('/users/:user_id/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.subscribe_to_channelParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Subscribe a user to a specific channel',
      description: 'This method causes a user to become the follower of the channel in question.',
      operationId: 'subscribe_to_channel',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unsubscribe_from_channelParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Unsubscribe a user from a specific channel',
      description: 'This method causes a user to stop following the channel in question.',
      operationId: 'unsubscribe_from_channel',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/users/:user_id/customlogos', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_custom_logosParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Get all the custom logos that belong to a user',
      description: 'This method returns all the custom logos that belong to the specified user.',
      operationId: 'get_custom_logos',
    },
  })
  .post('/users/:user_id/customlogos', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.create_custom_logoParams,
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Add a custom logo',
      description: "This method adds a custom logo to the specified user's account.",
      operationId: 'create_custom_logo',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/users/:user_id/customlogos/:logo_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_custom_logoParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Get a specific custom logo',
      description: 'This method returns a single custom logo belonging to the specified user.',
      operationId: 'get_custom_logo',
    },
  })
  .get('/users/:user_id/feed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_feedParams,
    query: UsersModel.get_feedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Feeds'],
      summary: "Get all the videos in a user's feed",
      description: "This method returns all the videos in the authenticated user's feed.",
      operationId: 'get_feed',
      security: [{ oauth2: ['private'] }],
    },
  })
  .get('/users/:user_id/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_followersParams,
    query: UsersModel.get_followersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Get all the followers of a user',
      description: 'This method returns all the followers of the authenticated user.',
      operationId: 'get_followers',
    },
  })
  .get('/users/:user_id/following', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_user_followingParams,
    query: UsersModel.get_user_followingQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Get all the users that a user is following',
      description: 'This method returns all users that the authenticated user is following.',
      operationId: 'get_user_following',
    },
  })
  .post('/users/:user_id/following', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.follow_usersParams,
    body: UsersModel.follow_usersBody,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Follow a list of users',
      description:
        'This method causes the authenticated user to become the follower of multiple users. In the body of the request, specify the list of users to follow as\nan array of URIs, where `user01_id`, `user02_id`, `user03_id`, and so on, are the user IDs of the users in question:\n\n```\n{\n [\n     {"uri" : "/users/{user01_id}"},\n     {"uri" : "/users/{user02_id}"},\n     {"uri" : "/users/{user03_id}"}\n ]\n}\n```',
      operationId: 'follow_users',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/users/:user_id/following/:follow_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_if_user_is_followingParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Check if a user is following another user',
      description:
        'This method determines whether the authenticated user is a follower of the user in question.',
      operationId: 'check_if_user_is_following',
    },
  })
  .put('/users/:user_id/following/:follow_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.follow_userParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Follow a specific user',
      description:
        'This method causes the authenticated user to become the follower of another user.',
      operationId: 'follow_user',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/following/:follow_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unfollow_userParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Unfollow a user',
      description: 'This method causes the authenticated user to stop following another user.',
      operationId: 'unfollow_user',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/users/:user_id/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_user_groupsParams,
    query: UsersModel.get_user_groupsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups\\Users'],
      summary: 'Get all the groups that a user has joined',
      description: 'This method returns all the groups to which a particular user belongs.',
      operationId: 'get_user_groups',
    },
  })
  .get('/users/:user_id/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_if_user_joined_groupParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Groups\\Users'],
      summary: 'Check if a user has joined a group',
      description:
        'This method determines whether a particular user belongs to the specified group.',
      operationId: 'check_if_user_joined_group',
    },
  })
  .put('/users/:user_id/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.join_groupParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Groups\\Subscriptions'],
      summary: 'Add a user to a group',
      description: 'This method adds a single user to the specified group.',
      operationId: 'join_group',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.leave_groupParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Groups\\Subscriptions'],
      summary: 'Remove a user from a group',
      description: 'This method removes a single user from the specified group.',
      operationId: 'leave_group',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/users/:user_id/likes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_likesParams,
    query: UsersModel.get_likesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Get all the videos that a user has liked',
      description: 'This method gets all the videos that the specified user has liked.',
      operationId: 'get_likes',
    },
  })
  .get('/users/:user_id/likes/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_if_user_liked_videoParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Check if a user has liked a video',
      description: 'This method checks if the specified user has liked a particular video.',
      operationId: 'check_if_user_liked_video',
    },
  })
  .put('/users/:user_id/likes/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.like_videoParams,
    response: { 204: t.Void(), 400: 'LegacyError', 403: 'LegacyError' },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to like a video',
      description: 'This method checks if the specified user has liked a particular video.',
      operationId: 'like_video',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/likes/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unlike_videoParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to unlike a video',
      description:
        'This method causes the specified user to unlike a video that they previously liked.',
      operationId: 'unlike_video',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/users/:user_id/ondemand/pages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_user_vodsParams,
    query: UsersModel.get_user_vodsQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Essentials'],
      summary: 'Get all the On Demand pages of a user',
      description: 'Information about this method appears below.',
      operationId: 'get_user_vods',
    },
  })
  .post('/users/:user_id/ondemand/pages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.create_vodParams,
    body: UsersModel.create_vodBody,
    response: { 201: 'OnDemandPage' },
    detail: {
      tags: ['On Demand\\Essentials'],
      summary: 'Create an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'create_vod',
    },
  })
  .get('/users/:user_id/ondemand/purchases', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_if_vod_was_purchasedParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'check_if_vod_was_purchased',
      security: [{ oauth2: ['purchased'] }],
    },
  })
  .get('/users/:user_id/pictures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_picturesParams,
    query: UsersModel.get_picturesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Get all the pictures that belong to a user',
      description:
        'This method returns all the portrait images belonging to the authenticated user.',
      operationId: 'get_pictures',
    },
  })
  .post('/users/:user_id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.create_pictureParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Add a user picture',
      description:
        "This method adds a portrait image to the authenticated user's Vimeo account. Send the binary data of the image file to the location that you receive\nfrom the **link** field in the response. For step-by-step instructions, see\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails#uploading-a-thumbnail-step-3).",
      operationId: 'create_picture',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/users/:user_id/pictures/:portraitset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_pictureParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Get a specific user picture',
      description:
        'This method returns a single portrait image belonging to the authenticated user.',
      operationId: 'get_picture',
    },
  })
  .delete('/users/:user_id/pictures/:portraitset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_pictureParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Delete a user picture',
      description:
        "This method removes a portrait image from the authenticated user's Vimeo account.",
      operationId: 'delete_picture',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/users/:user_id/pictures/:portraitset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.edit_pictureParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Edit a user picture',
      description: 'This method edits a portrait image belonging to the authenticated user.',
      operationId: 'edit_picture',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/users/:user_id/portfolios', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_portfoliosParams,
    query: UsersModel.get_portfoliosQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Essentials'],
      summary: 'Get all the portfolios that belong to a user',
      description: "This method gets all the specified user's portfolios.",
      operationId: 'get_portfolios',
    },
  })
  .get('/users/:user_id/portfolios/:portfolio_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_portfolioParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Essentials'],
      summary: 'Get a specific portfolio',
      description: 'This method gets a single portfolio from the specified user.',
      operationId: 'get_portfolio',
    },
  })
  .get('/users/:user_id/portfolios/:portfolio_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_portfolio_videosParams,
    query: UsersModel.get_portfolio_videosQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Get all the videos in a portfolio',
      description: 'This method gets all the videos from the specified portfolio.',
      operationId: 'get_portfolio_videos',
    },
  })
  .get('/users/:user_id/portfolios/:portfolio_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_portfolio_videoParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Get a specific video in a portfolio',
      description: 'This method gets a single video from the specified portfolio.',
      operationId: 'get_portfolio_video',
    },
  })
  .put('/users/:user_id/portfolios/:portfolio_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.add_video_to_portfolioParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Add a video to a portfolio',
      description: 'This method adds a video to the specified portfolio.',
      operationId: 'add_video_to_portfolio',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/users/:user_id/portfolios/:portfolio_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_video_from_portfolioParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Remove a video from a portfolio',
      description: 'This method removes a video from the specified portfolio.',
      operationId: 'delete_video_from_portfolio',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/users/:user_id/presets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_embed_presetsParams,
    query: UsersModel.get_embed_presetsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get all the embed presets that a user has created',
      description: 'This method returns all the embed presets that belong to the specified user.',
      operationId: 'get_embed_presets',
    },
  })
  .get('/users/:user_id/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_embed_presetParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get a specific embed preset',
      description: 'This method returns a single embed preset that belongs to the specified user.',
      operationId: 'get_embed_preset',
    },
  })
  .patch('/users/:user_id/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.edit_embed_presetParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Embed Presets\\Essentials'],
      summary: 'Edit an embed preset',
      description: 'This method edits an embed present belonging to the specified user.',
      operationId: 'edit_embed_preset',
    },
  })
  .get('/users/:user_id/presets/:preset_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_embed_preset_videosParams,
    query: UsersModel.get_embed_preset_videosQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Get all the videos that have been added to an embed preset',
      description:
        'This method returns all the videos that make use of the specified embed preset.',
      operationId: 'get_embed_preset_videos',
    },
  })
  .get('/users/:user_id/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_projectsParams,
    query: UsersModel.get_projectsQuery,
    response: { 200: UsersModel.get_projectsResponse200, 401: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Get all the projects that belong to a user',
      description: 'This method gets all the projects that belong to the specified user.',
      operationId: 'get_projects',
      security: [{ oauth2: ['private'] }],
    },
  })
  .post('/users/:user_id/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.create_projectParams,
    body: UsersModel.create_projectBody,
    response: { 201: 'Project', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Create a project',
      description: 'This method creates a new project for the specified user.',
      operationId: 'create_project',
      security: [{ oauth2: ['create'] }],
    },
  })
  .get('/users/:user_id/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_projectParams,
    response: { 200: 'Project', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Get a specific project',
      description: 'This method gets a single project that belongs to the specified user.',
      operationId: 'get_project',
      security: [{ oauth2: ['private'] }],
    },
  })
  .delete('/users/:user_id/projects/:project_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_projectParams,
    query: UsersModel.delete_projectQuery,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Delete a project',
      description: 'This method deletes a project and optionally also the videos that it contains.',
      operationId: 'delete_project',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/users/:user_id/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.edit_projectParams,
    body: UsersModel.edit_projectBody,
    response: { 200: 'Project', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Edit a project',
      description: 'This method edits an existing project.',
      operationId: 'edit_project',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/users/:user_id/projects/:project_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_project_videosParams,
    query: UsersModel.get_project_videosQuery,
    response: { 200: UsersModel.get_project_videosResponse200, 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Get all the videos in a project',
      description: 'This method gets all the videos that belong to the specified project.',
      operationId: 'get_project_videos',
      security: [{ oauth2: ['private'] }],
    },
  })
  .put('/users/:user_id/projects/:project_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.add_videos_to_projectParams,
    query: UsersModel.add_videos_to_projectQuery,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Add a list of videos to a project',
      description: 'This method adds multiple videos to the specified project.',
      operationId: 'add_videos_to_project',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/projects/:project_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.remove_videos_from_projectParams,
    query: UsersModel.remove_videos_from_projectQuery,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Remove a list of videos from a project',
      description: 'This method removed multiple videos from the specified project.',
      operationId: 'remove_videos_from_project',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .put('/users/:user_id/projects/:project_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.add_video_to_projectParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Add a specific video to a project',
      description: 'This method adds a single video to the specified project.',
      operationId: 'add_video_to_project',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/projects/:project_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.remove_video_from_projectParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Remove a specific video from a project',
      description: 'This method removes a single video from the specified project.',
      operationId: 'remove_video_from_project',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .get('/users/:user_id/uploads/:upload_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_upload_attemptParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Uploads'],
      summary: "Get a user's upload attempt",
      description: 'This method returns all the embed presets that belong to the specified user.',
      operationId: 'get_upload_attempt',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .delete('/users/:user_id/uploads/:upload_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.complete_streaming_uploadParams,
    query: UsersModel.complete_streaming_uploadQuery,
    response: { 201: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Videos\\Uploads'],
      summary: "Complete a user's streaming upload",
      description: 'This method returns all the embed presets that belong to the specified user.',
      operationId: 'complete_streaming_upload',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/users/:user_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_videosParams,
    query: UsersModel.get_videosQuery,
    response: { 200: t.Void(), 304: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos that a user has uploaded',
      description: 'This method returns all the videos that the authenticated user has uploaded.',
      operationId: 'get_videos',
    },
  })
  .post('/users/:user_id/videos', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.upload_videoParams,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Videos\\Uploads'],
      summary: 'Upload a video',
      description:
        'This method begins the video upload process for the authenticated user. For more information, see our\n[upload documentation](https://developer.vimeo.com/api/upload/videos).',
      operationId: 'upload_video',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/users/:user_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_if_user_owns_videoParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Check if a user owns a video',
      description:
        'This method determines whether a particular user is the owner of the specified video.',
      operationId: 'check_if_user_owns_video',
    },
  })
  .get('/users/:user_id/watchlater', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_watch_later_queueParams,
    query: UsersModel.get_watch_later_queueQuery,
    response: { 200: t.Void(), 304: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Get all the videos in a user's Watch Later queue",
      description: "This method gets all the videos from the specified user's Watch Later queue.",
      operationId: 'get_watch_later_queue',
      security: [{ oauth2: ['private'] }],
    },
  })
  .get('/users/:user_id/watchlater/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.check_watch_later_queueParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      description:
        "This method checks the specified user's Watch Later queue for a particular video.",
      operationId: 'check_watch_later_queue',
      security: [{ oauth2: ['private'] }],
    },
  })
  .put('/users/:user_id/watchlater/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.add_video_to_watch_laterParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Add a video to a user's Watch Later queue",
      description: "This method adds a single video to the specified user's Watch Later queue.",
      operationId: 'add_video_to_watch_later',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/users/:user_id/watchlater/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_video_from_watch_laterParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Remove a video from a user's Watch Later queue",
      description:
        "This method removes a single video from the specified user's Watch Later queue.",
      operationId: 'delete_video_from_watch_later',
      security: [{ oauth2: ['interact'] }],
    },
  })
