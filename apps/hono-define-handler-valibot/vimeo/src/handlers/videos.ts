import { Hono } from 'hono'
import {
  getVideosHandler,
  getVideosVideoIdHandler,
  deleteVideosVideoIdHandler,
  patchVideosVideoIdHandler,
  getVideosVideoIdAvailableAlbumsHandler,
  getVideosVideoIdAvailableChannelsHandler,
  getVideosVideoIdCategoriesHandler,
  putVideosVideoIdCategoriesHandler,
  getVideosVideoIdCommentsHandler,
  postVideosVideoIdCommentsHandler,
  getVideosVideoIdCommentsCommentIdHandler,
  deleteVideosVideoIdCommentsCommentIdHandler,
  patchVideosVideoIdCommentsCommentIdHandler,
  getVideosVideoIdCommentsCommentIdRepliesHandler,
  postVideosVideoIdCommentsCommentIdRepliesHandler,
  getVideosVideoIdCreditsHandler,
  postVideosVideoIdCreditsHandler,
  getVideosVideoIdCreditsCreditIdHandler,
  deleteVideosVideoIdCreditsCreditIdHandler,
  patchVideosVideoIdCreditsCreditIdHandler,
  getVideosVideoIdLikesHandler,
  getVideosVideoIdPicturesHandler,
  postVideosVideoIdPicturesHandler,
  getVideosVideoIdPicturesPictureIdHandler,
  deleteVideosVideoIdPicturesPictureIdHandler,
  patchVideosVideoIdPicturesPictureIdHandler,
  getVideosVideoIdPresetsPresetIdHandler,
  putVideosVideoIdPresetsPresetIdHandler,
  deleteVideosVideoIdPresetsPresetIdHandler,
  getVideosVideoIdPrivacyDomainsHandler,
  putVideosVideoIdPrivacyDomainsDomainHandler,
  deleteVideosVideoIdPrivacyDomainsDomainHandler,
  getVideosVideoIdPrivacyUsersHandler,
  putVideosVideoIdPrivacyUsersHandler,
  putVideosVideoIdPrivacyUsersUserIdHandler,
  deleteVideosVideoIdPrivacyUsersUserIdHandler,
  getVideosVideoIdTagsHandler,
  putVideosVideoIdTagsHandler,
  getVideosVideoIdTagsWordHandler,
  putVideosVideoIdTagsWordHandler,
  deleteVideosVideoIdTagsWordHandler,
  getVideosVideoIdTexttracksHandler,
  postVideosVideoIdTexttracksHandler,
  getVideosVideoIdTexttracksTexttrackIdHandler,
  deleteVideosVideoIdTexttracksTexttrackIdHandler,
  patchVideosVideoIdTexttracksTexttrackIdHandler,
  postVideosVideoIdTimelinethumbnailsHandler,
  getVideosVideoIdTimelinethumbnailsThumbnailIdHandler,
  postVideosVideoIdVersionsHandler,
  getVideosVideoIdVideosHandler,
} from '../routes'

export const videosHandler = new Hono()
  .get(
    '/videos',
    getVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id',
    getVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id',
    deleteVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:video_id',
    patchVideosVideoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/available_albums',
    getVideosVideoIdAvailableAlbumsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/available_channels',
    getVideosVideoIdAvailableChannelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/categories',
    getVideosVideoIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/videos/:video_id/categories',
    putVideosVideoIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/comments',
    getVideosVideoIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:video_id/comments',
    postVideosVideoIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/comments/:comment_id',
    getVideosVideoIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/comments/:comment_id',
    deleteVideosVideoIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:video_id/comments/:comment_id',
    patchVideosVideoIdCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/comments/:comment_id/replies',
    getVideosVideoIdCommentsCommentIdRepliesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:video_id/comments/:comment_id/replies',
    postVideosVideoIdCommentsCommentIdRepliesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/credits',
    getVideosVideoIdCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:video_id/credits',
    postVideosVideoIdCreditsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/credits/:credit_id',
    getVideosVideoIdCreditsCreditIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/credits/:credit_id',
    deleteVideosVideoIdCreditsCreditIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:video_id/credits/:credit_id',
    patchVideosVideoIdCreditsCreditIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/likes',
    getVideosVideoIdLikesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/pictures',
    getVideosVideoIdPicturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:video_id/pictures',
    postVideosVideoIdPicturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/pictures/:picture_id',
    getVideosVideoIdPicturesPictureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/pictures/:picture_id',
    deleteVideosVideoIdPicturesPictureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:video_id/pictures/:picture_id',
    patchVideosVideoIdPicturesPictureIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/presets/:preset_id',
    getVideosVideoIdPresetsPresetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/videos/:video_id/presets/:preset_id',
    putVideosVideoIdPresetsPresetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/presets/:preset_id',
    deleteVideosVideoIdPresetsPresetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/privacy/domains',
    getVideosVideoIdPrivacyDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/videos/:video_id/privacy/domains/:domain',
    putVideosVideoIdPrivacyDomainsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/privacy/domains/:domain',
    deleteVideosVideoIdPrivacyDomainsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/privacy/users',
    getVideosVideoIdPrivacyUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/videos/:video_id/privacy/users',
    putVideosVideoIdPrivacyUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/videos/:video_id/privacy/users/:user_id',
    putVideosVideoIdPrivacyUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/privacy/users/:user_id',
    deleteVideosVideoIdPrivacyUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/tags',
    getVideosVideoIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/videos/:video_id/tags',
    putVideosVideoIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/tags/:word',
    getVideosVideoIdTagsWordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/videos/:video_id/tags/:word',
    putVideosVideoIdTagsWordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/tags/:word',
    deleteVideosVideoIdTagsWordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/texttracks',
    getVideosVideoIdTexttracksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:video_id/texttracks',
    postVideosVideoIdTexttracksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/texttracks/:texttrack_id',
    getVideosVideoIdTexttracksTexttrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:video_id/texttracks/:texttrack_id',
    deleteVideosVideoIdTexttracksTexttrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:video_id/texttracks/:texttrack_id',
    patchVideosVideoIdTexttracksTexttrackIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:video_id/timelinethumbnails',
    postVideosVideoIdTimelinethumbnailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/timelinethumbnails/:thumbnail_id',
    getVideosVideoIdTimelinethumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:video_id/versions',
    postVideosVideoIdVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:video_id/videos',
    getVideosVideoIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
