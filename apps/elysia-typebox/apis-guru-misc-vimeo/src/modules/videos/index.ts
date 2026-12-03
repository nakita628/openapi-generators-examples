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
      operationId: 'search_videos',
    },
  })
  .get('/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_videoParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Get a specific video',
      operationId: 'get_video',
    },
  })
  .delete('/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_videoParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Videos\\Essentials'],
      summary: 'Delete a video',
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
      operationId: 'edit_video',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/available_channels', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_available_video_channelsParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Channels\\Videos'],
      summary: 'Get all the channels to which a user can add or remove a specific video',
      operationId: 'get_available_video_channels',
    },
  })
  .get('/videos/:video_id/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_categoriesParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Videos'],
      summary: 'Get all the categories to which a video belongs',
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
      operationId: 'get_comments',
    },
  })
  .post('/videos/:video_id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_commentParams,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Add a comment to a video',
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
      operationId: 'get_comment',
    },
  })
  .delete('/videos/:video_id/comments/:comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_commentParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'LegacyError' },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Delete a video comment',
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
      operationId: 'get_comment_replies',
    },
  })
  .post('/videos/:video_id/comments/:comment_id/replies', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_comment_replyParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Comments'],
      summary: 'Add a reply to a video comment',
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
      operationId: 'get_video_credits',
    },
  })
  .post('/videos/:video_id/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_creditParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Credit a user in a video',
      operationId: 'add_video_credit',
    },
  })
  .get('/videos/:video_id/credits/:credit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_creditParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Get a specific credited user in a video',
      operationId: 'get_video_credit',
    },
  })
  .delete('/videos/:video_id/credits/:credit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_creditParams,
    response: { 204: t.Void(), 400: 'LegacyError' },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Delete a credit for a user in a video',
      operationId: 'delete_video_credit',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .patch('/videos/:video_id/credits/:credit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.edit_video_creditParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Credits'],
      summary: 'Edit a credit for a user in a video',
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
      operationId: 'get_video_thumbnails',
    },
  })
  .post('/videos/:video_id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_video_thumbnailParams,
    response: { 201: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Add a video thumbnail',
      operationId: 'create_video_thumbnail',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/videos/:video_id/pictures/:picture_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_thumbnailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Get a video thumbnail',
      operationId: 'get_video_thumbnail',
    },
  })
  .delete('/videos/:video_id/pictures/:picture_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_thumbnailParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Videos\\Thumbnails'],
      summary: 'Delete a video thumbnail',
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
      operationId: 'get_video_embed_preset',
    },
  })
  .put('/videos/:video_id/presets/:preset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_embed_presetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Add an embed preset to a video',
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
      operationId: 'delete_video_embed_preset',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/privacy/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_privacy_domainsParams,
    query: VideosModel.get_video_privacy_domainsQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Embed Privacy'],
      summary: 'Get all the domains on which a video can be embedded',
      operationId: 'get_video_privacy_domains',
    },
  })
  .put('/videos/:video_id/privacy/domains/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_privacy_domainParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Videos\\Embed Privacy'],
      summary: 'Permit a video to be embedded on a domain',
      description:
        'If domain privacy is enabled for this video, this method permits the video to be embedded on the specified domain.',
      operationId: 'add_video_privacy_domain',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/videos/:video_id/privacy/domains/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_privacy_domainParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Videos\\Embed Privacy'],
      summary: 'Restrict a video from being embedded on a domain',
      operationId: 'delete_video_privacy_domain',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/privacy/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_privacy_usersParams,
    query: VideosModel.get_video_privacy_usersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Videos\\Viewing Privacy'],
      summary: "Get all the users who can view a user's private videos by default",
      operationId: 'get_video_privacy_users',
    },
  })
  .put('/videos/:video_id/privacy/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_privacy_usersParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Videos\\Viewing Privacy'],
      summary: 'Permit a list of users to view a private video',
      description:
        'The body of this request should follow our\n[batch request format](https://developer.vimeo.com/api/common-formats#batch-requests). Each object must contain\na single `URI` field, and the value of this field must be the URI of the user who can view this video.',
      operationId: 'add_video_privacy_users',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .put('/videos/:video_id/privacy/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_privacy_userParams,
    response: { 200: t.Void(), 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Viewing Privacy'],
      summary: 'Permit a specific user to view a private video',
      operationId: 'add_video_privacy_user',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/videos/:video_id/privacy/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_video_privacy_userParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['Videos\\Viewing Privacy'],
      summary: 'Restrict a user from viewing a private video',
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
      operationId: 'get_video_tags',
    },
  })
  .put('/videos/:video_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_tagsParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Add a list of tags to a video',
      operationId: 'add_video_tags',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.check_video_for_tagParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Check if a tag has been added to a video',
      operationId: 'check_video_for_tag',
    },
  })
  .put('/videos/:video_id/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.add_video_tagParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Add a specific tag to a video',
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
      operationId: 'delete_video_tag',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/videos/:video_id/texttracks', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_text_tracksParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text Tracks'],
      summary: 'Get all the text tracks of a video',
      operationId: 'get_text_tracks',
    },
  })
  .post('/videos/:video_id/texttracks', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_text_trackParams,
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos\\Text Tracks'],
      summary: 'Add a text track to a video',
      description:
        'For additional information, see our [text track upload guide](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/videos/:video_id/texttracks/:texttrack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_text_trackParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text Tracks'],
      summary: 'Get a specific text track',
      operationId: 'get_text_track',
    },
  })
  .delete('/videos/:video_id/texttracks/:texttrack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.delete_text_trackParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text Tracks'],
      summary: 'Delete a text track',
      operationId: 'delete_text_track',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/videos/:video_id/texttracks/:texttrack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.edit_text_trackParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Text Tracks'],
      summary: 'Edit a text track',
      operationId: 'edit_text_track',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .post('/videos/:video_id/timelinethumbnails', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_video_custom_logoParams,
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Add a new custom logo to a video',
      operationId: 'create_video_custom_logo',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/videos/:video_id/timelinethumbnails/:thumbnail_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.get_video_custom_logoParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Embed Presets\\Videos'],
      summary: 'Get a custom video logo',
      operationId: 'get_video_custom_logo',
    },
  })
  .post('/videos/:video_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.create_video_versionParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Versions'],
      summary: 'Add a version to a video',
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
      operationId: 'get_related_videos',
    },
  })
