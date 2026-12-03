import { Hono } from 'hono'
import {
  getChannelsHandler,
  postChannelsHandler,
  getChannelsChannelIdHandler,
  deleteChannelsChannelIdHandler,
  patchChannelsChannelIdHandler,
  getChannelsChannelIdCategoriesHandler,
  putChannelsChannelIdCategoriesHandler,
  putChannelsChannelIdCategoriesCategoryHandler,
  deleteChannelsChannelIdCategoriesCategoryHandler,
  getChannelsChannelIdModeratorsHandler,
  putChannelsChannelIdModeratorsHandler,
  deleteChannelsChannelIdModeratorsHandler,
  patchChannelsChannelIdModeratorsHandler,
  getChannelsChannelIdModeratorsUserIdHandler,
  putChannelsChannelIdModeratorsUserIdHandler,
  deleteChannelsChannelIdModeratorsUserIdHandler,
  getChannelsChannelIdPrivacyUsersHandler,
  putChannelsChannelIdPrivacyUsersHandler,
  putChannelsChannelIdPrivacyUsersUserIdHandler,
  deleteChannelsChannelIdPrivacyUsersUserIdHandler,
  getChannelsChannelIdTagsHandler,
  putChannelsChannelIdTagsHandler,
  getChannelsChannelIdTagsWordHandler,
  putChannelsChannelIdTagsWordHandler,
  deleteChannelsChannelIdTagsWordHandler,
  getChannelsChannelIdUsersHandler,
  getChannelsChannelIdVideosHandler,
  putChannelsChannelIdVideosHandler,
  deleteChannelsChannelIdVideosHandler,
  getChannelsChannelIdVideosVideoIdHandler,
  putChannelsChannelIdVideosVideoIdHandler,
  deleteChannelsChannelIdVideosVideoIdHandler,
  getChannelsChannelIdVideosVideoIdCommentsHandler,
  postChannelsChannelIdVideosVideoIdCommentsHandler,
  getChannelsChannelIdVideosVideoIdCreditsHandler,
  postChannelsChannelIdVideosVideoIdCreditsHandler,
  getChannelsChannelIdVideosVideoIdLikesHandler,
  getChannelsChannelIdVideosVideoIdPicturesHandler,
  postChannelsChannelIdVideosVideoIdPicturesHandler,
  getChannelsChannelIdVideosVideoIdPrivacyUsersHandler,
  putChannelsChannelIdVideosVideoIdPrivacyUsersHandler,
  getChannelsChannelIdVideosVideoIdTexttracksHandler,
  postChannelsChannelIdVideosVideoIdTexttracksHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    getChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels',
    postChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id',
    getChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id',
    deleteChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channels/:channel_id',
    patchChannelsChannelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/categories',
    getChannelsChannelIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/categories',
    putChannelsChannelIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/categories/:category',
    putChannelsChannelIdCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id/categories/:category',
    deleteChannelsChannelIdCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/moderators',
    getChannelsChannelIdModeratorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/moderators',
    putChannelsChannelIdModeratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id/moderators',
    deleteChannelsChannelIdModeratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channels/:channel_id/moderators',
    patchChannelsChannelIdModeratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/moderators/:user_id',
    getChannelsChannelIdModeratorsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/moderators/:user_id',
    putChannelsChannelIdModeratorsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id/moderators/:user_id',
    deleteChannelsChannelIdModeratorsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/privacy/users',
    getChannelsChannelIdPrivacyUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/privacy/users',
    putChannelsChannelIdPrivacyUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/privacy/users/:user_id',
    putChannelsChannelIdPrivacyUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id/privacy/users/:user_id',
    deleteChannelsChannelIdPrivacyUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/tags',
    getChannelsChannelIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/tags',
    putChannelsChannelIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/tags/:word',
    getChannelsChannelIdTagsWordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/tags/:word',
    putChannelsChannelIdTagsWordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id/tags/:word',
    deleteChannelsChannelIdTagsWordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/users',
    getChannelsChannelIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos',
    getChannelsChannelIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/videos',
    putChannelsChannelIdVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id/videos',
    deleteChannelsChannelIdVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos/:video_id',
    getChannelsChannelIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/videos/:video_id',
    putChannelsChannelIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channel_id/videos/:video_id',
    deleteChannelsChannelIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos/:video_id/comments',
    getChannelsChannelIdVideosVideoIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channel_id/videos/:video_id/comments',
    postChannelsChannelIdVideosVideoIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos/:video_id/credits',
    getChannelsChannelIdVideosVideoIdCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channel_id/videos/:video_id/credits',
    postChannelsChannelIdVideosVideoIdCreditsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos/:video_id/likes',
    getChannelsChannelIdVideosVideoIdLikesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos/:video_id/pictures',
    getChannelsChannelIdVideosVideoIdPicturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channel_id/videos/:video_id/pictures',
    postChannelsChannelIdVideosVideoIdPicturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos/:video_id/privacy/users',
    getChannelsChannelIdVideosVideoIdPrivacyUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channel_id/videos/:video_id/privacy/users',
    putChannelsChannelIdVideosVideoIdPrivacyUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/videos/:video_id/texttracks',
    getChannelsChannelIdVideosVideoIdTexttracksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channel_id/videos/:video_id/texttracks',
    postChannelsChannelIdVideosVideoIdTexttracksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
