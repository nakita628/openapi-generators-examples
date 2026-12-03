import { Hono } from 'hono'
import {
  getMeHandler,
  patchMeHandler,
  getMeAlbumsHandler,
  postMeAlbumsHandler,
  getMeAlbumsAlbumIdHandler,
  deleteMeAlbumsAlbumIdHandler,
  patchMeAlbumsAlbumIdHandler,
  getMeAlbumsAlbumIdVideosHandler,
  putMeAlbumsAlbumIdVideosHandler,
  getMeAlbumsAlbumIdVideosVideoIdHandler,
  putMeAlbumsAlbumIdVideosVideoIdHandler,
  deleteMeAlbumsAlbumIdVideosVideoIdHandler,
  postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler,
  getMeAppearancesHandler,
  getMeCategoriesHandler,
  getMeCategoriesCategoryHandler,
  putMeCategoriesCategoryHandler,
  deleteMeCategoriesCategoryHandler,
  getMeChannelsHandler,
  getMeChannelsChannelIdHandler,
  putMeChannelsChannelIdHandler,
  deleteMeChannelsChannelIdHandler,
  getMeCustomlogosHandler,
  postMeCustomlogosHandler,
  getMeCustomlogosLogoIdHandler,
  getMeFeedHandler,
  getMeFollowersHandler,
  getMeFollowingHandler,
  postMeFollowingHandler,
  getMeFollowingFollowUserIdHandler,
  putMeFollowingFollowUserIdHandler,
  deleteMeFollowingFollowUserIdHandler,
  getMeGroupsHandler,
  getMeGroupsGroupIdHandler,
  putMeGroupsGroupIdHandler,
  deleteMeGroupsGroupIdHandler,
  getMeLikesHandler,
  getMeLikesVideoIdHandler,
  putMeLikesVideoIdHandler,
  deleteMeLikesVideoIdHandler,
  getMeOndemandPagesHandler,
  postMeOndemandPagesHandler,
  getMeOndemandPurchasesHandler,
  getMeOndemandPurchasesOndemandIdHandler,
  getMePicturesHandler,
  postMePicturesHandler,
  getMePicturesPortraitsetIdHandler,
  deleteMePicturesPortraitsetIdHandler,
  patchMePicturesPortraitsetIdHandler,
  getMePortfoliosHandler,
  getMePortfoliosPortfolioIdHandler,
  getMePortfoliosPortfolioIdVideosHandler,
  getMePortfoliosPortfolioIdVideosVideoIdHandler,
  putMePortfoliosPortfolioIdVideosVideoIdHandler,
  deleteMePortfoliosPortfolioIdVideosVideoIdHandler,
  getMePresetsHandler,
  getMePresetsPresetIdHandler,
  patchMePresetsPresetIdHandler,
  getMePresetsPresetIdVideosHandler,
  getMeProjectsHandler,
  postMeProjectsHandler,
  getMeProjectsProjectIdHandler,
  deleteMeProjectsProjectIdHandler,
  patchMeProjectsProjectIdHandler,
  getMeProjectsProjectIdVideosHandler,
  putMeProjectsProjectIdVideosHandler,
  deleteMeProjectsProjectIdVideosHandler,
  putMeProjectsProjectIdVideosVideoIdHandler,
  deleteMeProjectsProjectIdVideosVideoIdHandler,
  getMeVideosHandler,
  postMeVideosHandler,
  getMeVideosVideoIdHandler,
  getMeWatchedVideosHandler,
  deleteMeWatchedVideosHandler,
  deleteMeWatchedVideosVideoIdHandler,
  getMeWatchlaterHandler,
  getMeWatchlaterVideoIdHandler,
  putMeWatchlaterVideoIdHandler,
  deleteMeWatchlaterVideoIdHandler,
} from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/me',
    patchMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/albums',
    getMeAlbumsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/albums',
    postMeAlbumsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/albums/:album_id',
    getMeAlbumsAlbumIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/albums/:album_id',
    deleteMeAlbumsAlbumIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/me/albums/:album_id',
    patchMeAlbumsAlbumIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/albums/:album_id/videos',
    getMeAlbumsAlbumIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/albums/:album_id/videos',
    putMeAlbumsAlbumIdVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/albums/:album_id/videos/:video_id',
    getMeAlbumsAlbumIdVideosVideoIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/albums/:album_id/videos/:video_id',
    putMeAlbumsAlbumIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/albums/:album_id/videos/:video_id',
    deleteMeAlbumsAlbumIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/albums/:album_id/videos/:video_id/set_album_thumbnail',
    postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/appearances',
    getMeAppearancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/categories',
    getMeCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/categories/:category',
    getMeCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/categories/:category',
    putMeCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/categories/:category',
    deleteMeCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/channels',
    getMeChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/channels/:channel_id',
    getMeChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/channels/:channel_id',
    putMeChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/channels/:channel_id',
    deleteMeChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/customlogos',
    getMeCustomlogosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/customlogos',
    postMeCustomlogosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/customlogos/:logo_id',
    getMeCustomlogosLogoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/feed',
    getMeFeedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/followers',
    getMeFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/following',
    getMeFollowingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/following',
    postMeFollowingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/following/:follow_user_id',
    getMeFollowingFollowUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/following/:follow_user_id',
    putMeFollowingFollowUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/following/:follow_user_id',
    deleteMeFollowingFollowUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/groups',
    getMeGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/groups/:group_id',
    getMeGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/groups/:group_id',
    putMeGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/groups/:group_id',
    deleteMeGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/likes',
    getMeLikesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/likes/:video_id',
    getMeLikesVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/likes/:video_id',
    putMeLikesVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/likes/:video_id',
    deleteMeLikesVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/ondemand/pages',
    getMeOndemandPagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/ondemand/pages',
    postMeOndemandPagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/ondemand/purchases',
    getMeOndemandPurchasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/ondemand/purchases/:ondemand_id',
    getMeOndemandPurchasesOndemandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/pictures',
    getMePicturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/pictures',
    postMePicturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/pictures/:portraitset_id',
    getMePicturesPortraitsetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/pictures/:portraitset_id',
    deleteMePicturesPortraitsetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/me/pictures/:portraitset_id',
    patchMePicturesPortraitsetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/portfolios',
    getMePortfoliosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/portfolios/:portfolio_id',
    getMePortfoliosPortfolioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/portfolios/:portfolio_id/videos',
    getMePortfoliosPortfolioIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/portfolios/:portfolio_id/videos/:video_id',
    getMePortfoliosPortfolioIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/portfolios/:portfolio_id/videos/:video_id',
    putMePortfoliosPortfolioIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/portfolios/:portfolio_id/videos/:video_id',
    deleteMePortfoliosPortfolioIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/presets',
    getMePresetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/presets/:preset_id',
    getMePresetsPresetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/me/presets/:preset_id',
    patchMePresetsPresetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/presets/:preset_id/videos',
    getMePresetsPresetIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/projects',
    getMeProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/projects',
    postMeProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/projects/:project_id',
    getMeProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/projects/:project_id',
    deleteMeProjectsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/me/projects/:project_id',
    patchMeProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/projects/:project_id/videos',
    getMeProjectsProjectIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/projects/:project_id/videos',
    putMeProjectsProjectIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/projects/:project_id/videos',
    deleteMeProjectsProjectIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/projects/:project_id/videos/:video_id',
    putMeProjectsProjectIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/projects/:project_id/videos/:video_id',
    deleteMeProjectsProjectIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/videos',
    getMeVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/videos',
    postMeVideosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/videos/:video_id',
    getMeVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/watched/videos',
    getMeWatchedVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/watched/videos',
    deleteMeWatchedVideosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/watched/videos/:video_id',
    deleteMeWatchedVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/watchlater',
    getMeWatchlaterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/watchlater/:video_id',
    getMeWatchlaterVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/watchlater/:video_id',
    putMeWatchlaterVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/watchlater/:video_id',
    deleteMeWatchlaterVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
