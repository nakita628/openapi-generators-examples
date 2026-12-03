import { Hono } from 'hono'
import {
  postApiAdminUsersHandler,
  getApiArticlesHandler,
  postApiArticlesHandler,
  getApiArticlesLatestHandler,
  getApiArticlesMeHandler,
  getApiArticlesMeAllHandler,
  getApiArticlesMePublishedHandler,
  getApiArticlesMeUnpublishedHandler,
  getApiArticlesIdHandler,
  putApiArticlesIdHandler,
  putApiArticlesIdUnpublishHandler,
  getApiArticlesUsernameSlugHandler,
  getApiCommentsHandler,
  getApiCommentsIdHandler,
  getApiDisplayAdsHandler,
  postApiDisplayAdsHandler,
  getApiDisplayAdsIdHandler,
  putApiDisplayAdsIdHandler,
  putApiDisplayAdsIdUnpublishHandler,
  getApiFollowersUsersHandler,
  getApiFollowsTagsHandler,
  getApiOrganizationsUsernameHandler,
  getApiOrganizationsUsernameArticlesHandler,
  getApiOrganizationsUsernameUsersHandler,
  getApiPagesHandler,
  postApiPagesHandler,
  getApiPagesIdHandler,
  putApiPagesIdHandler,
  deleteApiPagesIdHandler,
  getApiPodcastEpisodesHandler,
  getApiProfileImagesUsernameHandler,
  postApiReactionsHandler,
  postApiReactionsToggleHandler,
  getApiReadinglistHandler,
  getApiTagsHandler,
  getApiUsersMeHandler,
  getApiUsersIdHandler,
  putApiUsersIdSuspendHandler,
  putApiUsersIdUnpublishHandler,
  getApiVideosHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/admin/users',
    postApiAdminUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles',
    getApiArticlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/articles',
    postApiArticlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/latest',
    getApiArticlesLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me',
    getApiArticlesMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me/all',
    getApiArticlesMeAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me/published',
    getApiArticlesMePublishedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me/unpublished',
    getApiArticlesMeUnpublishedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/:id',
    getApiArticlesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/articles/:id',
    putApiArticlesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/articles/:id/unpublish',
    putApiArticlesIdUnpublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/:username/:slug',
    getApiArticlesUsernameSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments',
    getApiCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments/:id',
    getApiCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/display_ads',
    getApiDisplayAdsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/display_ads',
    postApiDisplayAdsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/display_ads/:id',
    getApiDisplayAdsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/display_ads/:id',
    putApiDisplayAdsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/display_ads/:id/unpublish',
    putApiDisplayAdsIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/followers/users',
    getApiFollowersUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/follows/tags',
    getApiFollowsTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:username',
    getApiOrganizationsUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:username/articles',
    getApiOrganizationsUsernameArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:username/users',
    getApiOrganizationsUsernameUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pages',
    getApiPagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pages',
    postApiPagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pages/:id',
    getApiPagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/pages/:id',
    putApiPagesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/pages/:id',
    deleteApiPagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/podcast_episodes',
    getApiPodcastEpisodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/profile_images/:username',
    getApiProfileImagesUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reactions',
    postApiReactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reactions/toggle',
    postApiReactionsToggleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/readinglist',
    getApiReadinglistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags',
    getApiTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/me',
    getApiUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id',
    getApiUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/suspend',
    putApiUsersIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/unpublish',
    putApiUsersIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/videos',
    getApiVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
