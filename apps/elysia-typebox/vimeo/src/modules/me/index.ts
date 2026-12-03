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
import { MeModel } from './model'

export const me = new Elysia()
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
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Essentials'],
      summary: 'Get a user',
      description: 'This method returns the representation of the authenticated user.',
      operationId: 'get_user_alt1',
    },
  })
  .patch('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Essentials'],
      summary: 'Edit a user',
      description: 'This method edits the representation of the authenticated user.',
      operationId: 'edit_user_alt1',
    },
  })
  .get('/me/albums', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_albums_alt1Query,
    response: { 200: MeModel.get_albums_alt1Response200, 400: 'LegacyError' },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Get all the albums that belong to a user',
      description: "This method gets all the albums from the specified user's account.",
      operationId: 'get_albums_alt1',
    },
  })
  .post('/me/albums', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Create an album',
      description: 'This method creates a new album for the specified user.',
      operationId: 'create_album_alt1',
      security: [{ oauth2: ['create'] }],
    },
  })
  .get('/me/albums/:album_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_album_alt1Params,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Get a specific album',
      description: 'This method gets a single album.',
      operationId: 'get_album_alt1',
    },
  })
  .delete('/me/albums/:album_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.delete_album_alt1Params,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Delete an album',
      description: "This method deletes an album from the owner's account.",
      operationId: 'delete_album_alt1',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/me/albums/:album_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.edit_album_alt1Params,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Essentials'],
      summary: 'Edit an album',
      description: 'This method edits an album.',
      operationId: 'edit_album_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/me/albums/:album_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_album_videos_alt1Params,
    query: MeModel.get_album_videos_alt1Query,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Get all the videos in an album',
      description: 'This method gets all the videos from the specified album.',
      operationId: 'get_album_videos_alt1',
    },
  })
  .put('/me/albums/:album_id/videos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeModel.replace_videos_in_album_alt1Params,
    body: MeModel.replace_videos_in_album_alt1Body,
    response: { 201: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Replace all the videos in an album',
      description:
        'This method replaces all the existing videos in an album with one or more videos.',
      operationId: 'replace_videos_in_album_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/me/albums/:album_id/videos/:video_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_album_video_alt1Params,
    query: MeModel.get_album_video_alt1Query,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Get a specific video in an album',
      description:
        'This method gets a single video from an album. You can use this method to determine whether the album contains the specified video.',
      operationId: 'get_album_video_alt1',
    },
  })
  .put('/me/albums/:album_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.add_video_to_album_alt1Params,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Add a specific video to an album',
      description: 'This method adds a single video to the specified album.',
      operationId: 'add_video_to_album_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/me/albums/:album_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.remove_video_from_album_alt1Params,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Remove a video from an album',
      description: 'This method removes a video from the specified album.',
      operationId: 'remove_video_from_album_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .post('/me/albums/:album_id/videos/:video_id/set_album_thumbnail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeModel.set_video_as_album_thumbnail_alt1Params,
    body: MeModel.set_video_as_album_thumbnail_alt1Body,
    response: { 200: 'Album', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Albums\\Album videos'],
      summary: 'Set a video as the album thumbnail',
      description: 'Information about this method appears below.',
      operationId: 'set_video_as_album_thumbnail_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/me/appearances', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_appearances_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos in which a user appears',
      description:
        'This method returns all the videos in which the authenticated user has a credited appearance.',
      operationId: 'get_appearances_alt1',
    },
  })
  .get('/me/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_category_subscriptions_alt1Query,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Get all the categories that a user follows',
      description: 'This method gets all the categories to which a particular user has subscribed.',
      operationId: 'get_category_subscriptions_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .get('/me/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_if_user_subscribed_to_category_alt1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Check if a user follows a category',
      description:
        'This method determines whether a particular user is subscribed to the specified category.',
      operationId: 'check_if_user_subscribed_to_category_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .put('/me/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.subscribe_to_category_alt1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Subscribe a user to a single category',
      description: 'This method subscribes the current user to a specified category.',
      operationId: 'subscribe_to_category_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.unsubscribe_from_category_alt1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Categories\\Subscriptions'],
      summary: 'Unsubscribe a user from a category',
      description: 'This method unsubscribes the current user from a specified category.',
      operationId: 'unsubscribe_from_category_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/me/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_channel_subscriptions_alt1Query,
    response: { 200: t.Void(), 304: t.Void() },
    detail: {
      tags: ['Channels\\Essentials'],
      summary: 'Get all the channels to which a user subscribes',
      description: 'This method gets all the channels to which the specified user subscribes.',
      operationId: 'get_channel_subscriptions_alt1',
    },
  })
  .get('/me/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_if_user_subscribed_to_channel_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Check if a user follows a channel',
      description:
        'This method determines whether a specific user is a follower of the channel in question.',
      operationId: 'check_if_user_subscribed_to_channel_alt1',
    },
  })
  .put('/me/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.subscribe_to_channel_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Subscribe a user to a specific channel',
      description: 'This method causes a user to become the follower of the channel in question.',
      operationId: 'subscribe_to_channel_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.unsubscribe_from_channel_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Unsubscribe a user from a specific channel',
      description: 'This method causes a user to stop following the channel in question.',
      operationId: 'unsubscribe_from_channel_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/me/customlogos', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Get all the custom logos that belong to a user',
      description: 'This method returns all the custom logos that belong to the specified user.',
      operationId: 'get_custom_logos_alt1',
    },
  })
  .post('/me/customlogos', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Add a custom logo',
      description: "This method adds a custom logo to the specified user's account.",
      operationId: 'create_custom_logo_alt1',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/me/customlogos/:logo_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_custom_logo_alt1Params,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Get a specific custom logo',
      description: 'This method returns a single custom logo belonging to the specified user.',
      operationId: 'get_custom_logo_alt1',
    },
  })
  .get('/me/feed', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_feed_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Feeds'],
      summary: "Get all the videos in a user's feed",
      description: "This method returns all the videos in the authenticated user's feed.",
      operationId: 'get_feed_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .get('/me/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_followers_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Get all the followers of a user',
      description: 'This method returns all the followers of the authenticated user.',
      operationId: 'get_followers_alt1',
    },
  })
  .get('/me/following', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_user_following_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Get all the users that a user is following',
      description: 'This method returns all users that the authenticated user is following.',
      operationId: 'get_user_following_alt1',
    },
  })
  .post('/me/following', ({ body }) => { throw new Error('Not implemented') }, {
    body: MeModel.follow_users_alt1Body,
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
      operationId: 'follow_users_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/me/following/:follow_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_if_user_is_following_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Check if a user is following another user',
      description:
        'This method determines whether the authenticated user is a follower of the user in question.',
      operationId: 'check_if_user_is_following_alt1',
    },
  })
  .put('/me/following/:follow_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.follow_user_alt1Params,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Follow a specific user',
      description:
        'This method causes the authenticated user to become the follower of another user.',
      operationId: 'follow_user_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/following/:follow_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.unfollow_user_alt1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users\\Followers'],
      summary: 'Unfollow a user',
      description: 'This method causes the authenticated user to stop following another user.',
      operationId: 'unfollow_user_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/me/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_user_groups_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups\\Users'],
      summary: 'Get all the groups that a user has joined',
      description: 'This method returns all the groups to which a particular user belongs.',
      operationId: 'get_user_groups_alt1',
    },
  })
  .get('/me/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_if_user_joined_group_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Groups\\Users'],
      summary: 'Check if a user has joined a group',
      description:
        'This method determines whether a particular user belongs to the specified group.',
      operationId: 'check_if_user_joined_group_alt1',
    },
  })
  .put('/me/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.join_group_alt1Params,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Groups\\Subscriptions'],
      summary: 'Add a user to a group',
      description: 'This method adds a single user to the specified group.',
      operationId: 'join_group_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.leave_group_alt1Params,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Groups\\Subscriptions'],
      summary: 'Remove a user from a group',
      description: 'This method removes a single user from the specified group.',
      operationId: 'leave_group_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/me/likes', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_likes_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Get all the videos that a user has liked',
      description: 'This method gets all the videos that the specified user has liked.',
      operationId: 'get_likes_alt1',
    },
  })
  .get('/me/likes/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_if_user_liked_video_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Check if a user has liked a video',
      description: 'This method checks if the specified user has liked a particular video.',
      operationId: 'check_if_user_liked_video_alt1',
    },
  })
  .put('/me/likes/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.like_video_alt1Params,
    response: { 204: t.Void(), 400: 'LegacyError', 403: 'LegacyError' },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to like a video',
      description: 'This method checks if the specified user has liked a particular video.',
      operationId: 'like_video_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/likes/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.unlike_video_alt1Params,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to unlike a video',
      description:
        'This method causes the specified user to unlike a video that they previously liked.',
      operationId: 'unlike_video_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/me/ondemand/pages', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_user_vods_alt1Query,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Essentials'],
      summary: 'Get all the On Demand pages of a user',
      description: 'Information about this method appears below.',
      operationId: 'get_user_vods_alt1',
    },
  })
  .post('/me/ondemand/pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: MeModel.create_vod_alt1Body,
    response: { 201: 'OnDemandPage' },
    detail: {
      tags: ['On Demand\\Essentials'],
      summary: 'Create an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'create_vod_alt1',
    },
  })
  .get('/me/ondemand/purchases', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_vod_purchasesQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Get all the On Demand purchases and rentals that a user has made',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_purchases',
      security: [{ oauth2: ['purchased'] }],
    },
  })
  .get('/me/ondemand/purchases/:ondemand_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_if_vod_was_purchased_alt1Params,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'check_if_vod_was_purchased_alt1',
      security: [{ oauth2: ['purchased'] }],
    },
  })
  .get('/me/pictures', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_pictures_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Get all the pictures that belong to a user',
      description:
        'This method returns all the portrait images belonging to the authenticated user.',
      operationId: 'get_pictures_alt1',
    },
  })
  .post('/me/pictures', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Add a user picture',
      description:
        "This method adds a portrait image to the authenticated user's Vimeo account. Send the binary data of the image file to the location that you receive\nfrom the **link** field in the response. For step-by-step instructions, see\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails#uploading-a-thumbnail-step-3).",
      operationId: 'create_picture_alt1',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/me/pictures/:portraitset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_picture_alt1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Get a specific user picture',
      description:
        'This method returns a single portrait image belonging to the authenticated user.',
      operationId: 'get_picture_alt1',
    },
  })
  .delete('/me/pictures/:portraitset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.delete_picture_alt1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Delete a user picture',
      description:
        "This method removes a portrait image from the authenticated user's Vimeo account.",
      operationId: 'delete_picture_alt1',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/me/pictures/:portraitset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.edit_picture_alt1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users\\Pictures'],
      summary: 'Edit a user picture',
      description: 'This method edits a portrait image belonging to the authenticated user.',
      operationId: 'edit_picture_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/me/portfolios', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_portfolios_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Essentials'],
      summary: 'Get all the portfolios that belong to a user',
      description: "This method gets all the specified user's portfolios.",
      operationId: 'get_portfolios_alt1',
    },
  })
  .get('/me/portfolios/:portfolio_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_portfolio_alt1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Essentials'],
      summary: 'Get a specific portfolio',
      description: 'This method gets a single portfolio from the specified user.',
      operationId: 'get_portfolio_alt1',
    },
  })
  .get('/me/portfolios/:portfolio_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_portfolio_videos_alt1Params,
    query: MeModel.get_portfolio_videos_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Get all the videos in a portfolio',
      description: 'This method gets all the videos from the specified portfolio.',
      operationId: 'get_portfolio_videos_alt1',
    },
  })
  .get('/me/portfolios/:portfolio_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_portfolio_video_alt1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Get a specific video in a portfolio',
      description: 'This method gets a single video from the specified portfolio.',
      operationId: 'get_portfolio_video_alt1',
    },
  })
  .put('/me/portfolios/:portfolio_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.add_video_to_portfolio_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Add a video to a portfolio',
      description: 'This method adds a video to the specified portfolio.',
      operationId: 'add_video_to_portfolio_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/me/portfolios/:portfolio_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.delete_video_from_portfolio_alt1Params,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Portfolios\\Videos'],
      summary: 'Remove a video from a portfolio',
      description: 'This method removes a video from the specified portfolio.',
      operationId: 'delete_video_from_portfolio_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/me/presets', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_embed_presets_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get all the embed presets that a user has created',
      description: 'This method returns all the embed presets that belong to the specified user.',
      operationId: 'get_embed_presets_alt1',
    },
  })
  .get('/me/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_embed_preset_alt1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get a specific embed preset',
      description: 'This method returns a single embed preset that belongs to the specified user.',
      operationId: 'get_embed_preset_alt1',
    },
  })
  .patch('/me/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.edit_embed_preset_alt1Params,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Embed Presets\\Essentials'],
      summary: 'Edit an embed preset',
      description: 'This method edits an embed present belonging to the specified user.',
      operationId: 'edit_embed_preset_alt1',
    },
  })
  .get('/me/presets/:preset_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_embed_preset_videos_alt1Params,
    query: MeModel.get_embed_preset_videos_alt1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Get all the videos that have been added to an embed preset',
      description:
        'This method returns all the videos that make use of the specified embed preset.',
      operationId: 'get_embed_preset_videos_alt1',
    },
  })
  .get('/me/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_projects_alt1Query,
    response: { 200: MeModel.get_projects_alt1Response200, 401: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Get all the projects that belong to a user',
      description: 'This method gets all the projects that belong to the specified user.',
      operationId: 'get_projects_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .post('/me/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: MeModel.create_project_alt1Body,
    response: { 201: 'Project', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Create a project',
      description: 'This method creates a new project for the specified user.',
      operationId: 'create_project_alt1',
      security: [{ oauth2: ['create'] }],
    },
  })
  .get('/me/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_project_alt1Params,
    response: { 200: 'Project', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Get a specific project',
      description: 'This method gets a single project that belongs to the specified user.',
      operationId: 'get_project_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .delete('/me/projects/:project_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.delete_project_alt1Params,
    query: MeModel.delete_project_alt1Query,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Delete a project',
      description: 'This method deletes a project and optionally also the videos that it contains.',
      operationId: 'delete_project_alt1',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/me/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeModel.edit_project_alt1Params,
    body: MeModel.edit_project_alt1Body,
    response: { 200: 'Project', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Essentials'],
      summary: 'Edit a project',
      description: 'This method edits an existing project.',
      operationId: 'edit_project_alt1',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/me/projects/:project_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.get_project_videos_alt1Params,
    query: MeModel.get_project_videos_alt1Query,
    response: { 200: MeModel.get_project_videos_alt1Response200, 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Get all the videos in a project',
      description: 'This method gets all the videos that belong to the specified project.',
      operationId: 'get_project_videos_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .put('/me/projects/:project_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.add_videos_to_project_alt1Params,
    query: MeModel.add_videos_to_project_alt1Query,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Add a list of videos to a project',
      description: 'This method adds multiple videos to the specified project.',
      operationId: 'add_videos_to_project_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/projects/:project_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.remove_videos_from_project_alt1Params,
    query: MeModel.remove_videos_from_project_alt1Query,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Remove a list of videos from a project',
      description: 'This method removed multiple videos from the specified project.',
      operationId: 'remove_videos_from_project_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .put('/me/projects/:project_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.add_video_to_project_alt1Params,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Add a specific video to a project',
      description: 'This method adds a single video to the specified project.',
      operationId: 'add_video_to_project_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/projects/:project_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.remove_video_from_project_alt1Params,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects\\Videos'],
      summary: 'Remove a specific video from a project',
      description: 'This method removes a single video from the specified project.',
      operationId: 'remove_video_from_project_alt1',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .get('/me/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_videos_alt1Query,
    response: { 200: t.Void(), 304: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos that a user has uploaded',
      description: 'This method returns all the videos that the authenticated user has uploaded.',
      operationId: 'get_videos_alt1',
    },
  })
  .post('/me/videos', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Videos\\Uploads'],
      summary: 'Upload a video',
      description:
        'This method begins the video upload process for the authenticated user. For more information, see our\n[upload documentation](https://developer.vimeo.com/api/upload/videos).',
      operationId: 'upload_video_alt1',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/me/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_if_user_owns_video_alt1Params,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Check if a user owns a video',
      description:
        'This method determines whether a particular user is the owner of the specified video.',
      operationId: 'check_if_user_owns_video_alt1',
    },
  })
  .get('/me/watched/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_watch_historyQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Users\\Watch history'],
      summary: 'Get all the videos that a user has watched',
      description:
        'Information about this method appears below.\n\n**NOTE:** This endpoint is deprecated. Any request to it returns empty data with HTTP status code 200.',
      operationId: 'get_watch_history',
      security: [{ oauth2: ['private'] }],
    },
  })
  .delete('/me/watched/videos', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Users\\Watch history'],
      summary: "Delete a user's watch history",
      description: "This method deletes the authenticated user's entire watch history.",
      operationId: 'delete_watch_history',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .delete('/me/watched/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.delete_from_watch_historyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users\\Watch history'],
      summary: "Delete a specific video from a user's watch history",
      description:
        "This method deletes the specified video from the authenticated user's watch history.",
      operationId: 'delete_from_watch_history',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .get('/me/watchlater', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.get_watch_later_queue_alt1Query,
    response: { 200: t.Void(), 304: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Get all the videos in a user's Watch Later queue",
      description: "This method gets all the videos from the specified user's Watch Later queue.",
      operationId: 'get_watch_later_queue_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .get('/me/watchlater/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.check_watch_later_queue_alt1Params,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      description:
        "This method checks the specified user's Watch Later queue for a particular video.",
      operationId: 'check_watch_later_queue_alt1',
      security: [{ oauth2: ['private'] }],
    },
  })
  .put('/me/watchlater/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.add_video_to_watch_later_alt1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Add a video to a user's Watch Later queue",
      description: "This method adds a single video to the specified user's Watch Later queue.",
      operationId: 'add_video_to_watch_later_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .delete('/me/watchlater/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.delete_video_from_watch_later_alt1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Remove a video from a user's Watch Later queue",
      description:
        "This method removes a single video from the specified user's Watch Later queue.",
      operationId: 'delete_video_from_watch_later_alt1',
      security: [{ oauth2: ['interact'] }],
    },
  })
