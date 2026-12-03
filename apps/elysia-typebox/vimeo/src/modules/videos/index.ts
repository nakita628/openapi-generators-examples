import { Elysia, t } from 'elysia'
import { ErrorSchema, LegacyErrorSchema } from '../../components/schemas'
import { VideosModel } from './model'

export const videos = new Elysia()
  .model({ Error: ErrorSchema, LegacyError: LegacyErrorSchema })
  .get('/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.search_videosQuery,
    response: { 200: t.Void(), 400: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Search for videos',
      description: 'This method returns all the videos that match custom search criteria.',
      operationId: 'search_videos',
    },
  })
  .get('/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_videoParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Get a specific video',
      description: 'This method returns a single video.',
      operationId: 'get_video',
    },
  })
  .delete('/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_videoParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Delete a video',
      description: 'This method deletes the specified video.',
      operationId: 'delete_video',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.edit_videoParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Edit a video',
      description: 'This method edits the specified video.',
      operationId: 'edit_video',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/available_albums', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_available_video_albumsParams,
    query: VideosModel.get_available_video_albumsQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Albums\\Videos'],
      summary: 'Get all the albums to which a user can add or remove a specific video',
      operationId: 'get_available_video_albums',
    },
  })
  .get('/videos/:video_id/available_channels', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_available_video_channelsParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Get all the channels to which a user can add or remove a specific video',
      description: 'Information about this method appears below.',
      operationId: 'get_available_video_channels',
    },
  })
  .get('/videos/:video_id/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_categoriesParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Videos'],
      summary: 'Get all the categories to which a video belongs',
      description: 'This method gets all the categories that contain a particular video.',
      operationId: 'get_video_categories',
    },
  })
  .put('/videos/:video_id/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.suggest_video_categoryParams,
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Videos'],
      summary: 'Suggest categories for a video',
      description:
        'With this method, you can suggest up to two categories and one subcategory for a video. Vimeo makes the final determination about whether the video\nbelongs in these categories.',
      operationId: 'suggest_video_category',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_commentsParams,
    query: VideosModel.get_commentsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Get all the comments on a video',
      description: 'This method returns all the comments on the specified video.',
      operationId: 'get_comments',
    },
  })
  .post('/videos/:video_id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_commentParams,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Add a comment to a video',
      description: 'This method adds a comment to the specified video.',
      operationId: 'create_comment',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/videos/:video_id/comments/:comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_commentParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Get a specific video comment',
      description: 'This method returns the specified comment on a video.',
      operationId: 'get_comment',
    },
  })
  .delete('/videos/:video_id/comments/:comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_commentParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'LegacyError' },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Delete a video comment',
      description: 'This method deletes the specified comment from a video.',
      operationId: 'delete_comment',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/videos/:video_id/comments/:comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.edit_commentParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Edit a video comment',
      description: 'This method edits the specified comment on a video.',
      operationId: 'edit_comment',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/comments/:comment_id/replies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_comment_repliesParams,
    query: VideosModel.get_comment_repliesQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Get all the replies to a video comment',
      description: 'This method returns all the replies to the specified video comment.',
      operationId: 'get_comment_replies',
    },
  })
  .post('/videos/:video_id/comments/:comment_id/replies', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_comment_replyParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Add a reply to a video comment',
      description: 'This method adds a reply to the specified video comment.',
      operationId: 'create_comment_reply',
      security: [{ oauth2: ['interact'] }],
    },
  })
  .get('/videos/:video_id/credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_creditsParams,
    query: VideosModel.get_video_creditsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Get all the credited users in a video',
      description: 'This method returns all the credited users in a video.',
      operationId: 'get_video_credits',
    },
  })
  .post('/videos/:video_id/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_creditParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Credit a user in a video',
      description: 'This method adds a user credit to a video.',
      operationId: 'add_video_credit',
    },
  })
  .get('/videos/:video_id/credits/:credit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_creditParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Get a specific credited user in a video',
      description: 'This method returns a single credited user in a video.',
      operationId: 'get_video_credit',
    },
  })
  .delete('/videos/:video_id/credits/:credit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_creditParams,
    response: { 204: t.Void(), 400: 'LegacyError' },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Delete the credit for a user in a video',
      description: 'This method deletes the specified user credit from a video.',
      operationId: 'delete_video_credit',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .patch('/videos/:video_id/credits/:credit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.edit_video_creditParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Edit the credit for a user in a video',
      description: 'This method edits the specified user credit in a video.',
      operationId: 'edit_video_credit',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/likes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_likesParams,
    query: VideosModel.get_video_likesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video',
      description: 'This method gets all the users who have liked a particular video.',
      operationId: 'get_video_likes',
    },
  })
  .get('/videos/:video_id/pictures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_thumbnailsParams,
    query: VideosModel.get_video_thumbnailsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Get all the thumbnails of a video',
      description: 'This method returns all the thumbnail images of the specified video.',
      operationId: 'get_video_thumbnails',
    },
  })
  .post('/videos/:video_id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_video_thumbnailParams,
    response: { 201: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Add a video thumbnail',
      description: 'This method adds a thumbnail image to the specified video.',
      operationId: 'create_video_thumbnail',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/videos/:video_id/pictures/:picture_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_thumbnailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Get a specific video thumbnail',
      description: 'This method returns a single thumbnail image from the specified video.',
      operationId: 'get_video_thumbnail',
    },
  })
  .delete('/videos/:video_id/pictures/:picture_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_thumbnailParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Delete a video thumbnail',
      description: 'This method deletes the specified thumbnail image from a video.',
      operationId: 'delete_video_thumbnail',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .patch('/videos/:video_id/pictures/:picture_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.edit_video_thumbnailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Edit a video thumbnail',
      description: 'This method edits the specified video thumbnail image.',
      operationId: 'edit_video_thumbnail',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_embed_presetParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Check if an embed preset has been added to a video',
      description:
        'This method determines whether the specified video uses a particular embed preset.',
      operationId: 'get_video_embed_preset',
    },
  })
  .put('/videos/:video_id/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_embed_presetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Add an embed preset to a video',
      description: 'This method assigns an embed preset to the specified video.',
      operationId: 'add_video_embed_preset',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/videos/:video_id/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_embed_presetParams,
    response: { 204: t.Void(), 404: 'LegacyError' },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Remove an embed preset from a video',
      description: 'This method removes the embed preset from the specified video.',
      operationId: 'delete_video_embed_preset',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/privacy/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_privacy_domainsParams,
    query: VideosModel.get_video_privacy_domainsQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Embed privacy'],
      summary: "Get all the domains on a video's whitelist",
      description: "This method returns all the domains on the specified video's whitelist.",
      operationId: 'get_video_privacy_domains',
    },
  })
  .put('/videos/:video_id/privacy/domains/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_privacy_domainParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Videos\\Embed privacy'],
      summary: "Add a domain to a video's whitelist",
      description: "This method adds the specified domain to a video's whitelist.",
      operationId: 'add_video_privacy_domain',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/videos/:video_id/privacy/domains/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_privacy_domainParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Videos\\Embed privacy'],
      summary: "Remove a domain from a video's whitelist",
      description: "This method removes the specified domain from a video's whitelist.",
      operationId: 'delete_video_privacy_domain',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/privacy/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_privacy_usersParams,
    query: VideosModel.get_video_privacy_usersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Videos\\Viewing privacy'],
      summary: 'Get all the users who can view a private video',
      description:
        'This method returns all the users who have access to the specified private video.',
      operationId: 'get_video_privacy_users',
    },
  })
  .put('/videos/:video_id/privacy/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_privacy_usersParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Viewing privacy'],
      summary: 'Permit a list of users to view a private video',
      description:
        'This method gives multiple users permission to view the specified private video. The body of the request should\nfollow our [batch request format](https://developer.vimeo.com/api/common-formats#working-with-batch-requests): each\nobject must contain a single uri field whose value is the URI of the user who can view the video.',
      operationId: 'add_video_privacy_users',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .put('/videos/:video_id/privacy/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_privacy_userParams,
    response: { 200: t.Void(), 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Viewing privacy'],
      summary: 'Permit a specific user to view a private video',
      description:
        'This method gives a single user permission to view the specified private video.',
      operationId: 'add_video_privacy_user',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/videos/:video_id/privacy/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_privacy_userParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Videos\\Viewing privacy'],
      summary: 'Restrict a user from viewing a private video',
      description:
        'This method prevents a user from being able to view the specified private video.',
      operationId: 'delete_video_privacy_user',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_tagsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Get all the tags of a video',
      description: 'This method returns all the tags associated with a video.',
      operationId: 'get_video_tags',
    },
  })
  .put('/videos/:video_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_tagsParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Add a list of tags to a video',
      description: 'This method adds multiple tags to the specified video.',
      operationId: 'add_video_tags',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.check_video_for_tagParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Check if a tag has been added to a video',
      description: 'This method determines whether a particular tag has been added to a video.',
      operationId: 'check_video_for_tag',
    },
  })
  .put('/videos/:video_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_tagParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Add a specific tag to a video',
      description: 'This method adds a single tag to the specified video.',
      operationId: 'add_video_tag',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/videos/:video_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_tagParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Remove a tag from a video',
      description: 'This method removes the specified tag from a video.',
      operationId: 'delete_video_tag',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/texttracks', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_text_tracksParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text tracks'],
      summary: 'Get all the text tracks of a video',
      description: 'This method returns all the text tracks of the specified video.',
      operationId: 'get_text_tracks',
    },
  })
  .post('/videos/:video_id/texttracks', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_text_trackParams,
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Text tracks'],
      summary: 'Add a text track to a video',
      description:
        'This method adds a text track to the specified video. For more information, see [Working with Text Track Uploads](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/videos/:video_id/texttracks/:texttrack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_text_trackParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text tracks'],
      summary: 'Get a specific text track',
      description: 'This method returns a single text track from the specified video.',
      operationId: 'get_text_track',
    },
  })
  .delete('/videos/:video_id/texttracks/:texttrack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_text_trackParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text tracks'],
      summary: 'Delete a text track',
      description: 'This method deletes the specified text track from a video.',
      operationId: 'delete_text_track',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/videos/:video_id/texttracks/:texttrack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.edit_text_trackParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text tracks'],
      summary: 'Edit a text track',
      description: 'This method edits the specified text track.',
      operationId: 'edit_text_track',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .post('/videos/:video_id/timelinethumbnails', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_video_custom_logoParams,
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Add a new timeline event thumbnail to a video',
      description: 'This method adds a timeline event thumbnail to the specified video.',
      operationId: 'create_video_custom_logo',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/videos/:video_id/timelinethumbnails/:thumbnail_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_custom_logoParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Get a timeline event thumbnail',
      description:
        'This method returns a single timeline event thumbnail that belongs to the specified video.',
      operationId: 'get_video_custom_logo',
    },
  })
  .post('/videos/:video_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_video_versionParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Versions'],
      summary: 'Add a version to a video',
      description: 'This method adds a version to the specified video.',
      operationId: 'create_video_version',
    },
  })
  .get('/videos/:video_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_related_videosParams,
    query: VideosModel.get_related_videosQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Videos\\Recommendations'],
      summary: 'Get all the related videos of a video',
      description: 'This method returns all the related videos of a particular video.',
      operationId: 'get_related_videos',
    },
  })
