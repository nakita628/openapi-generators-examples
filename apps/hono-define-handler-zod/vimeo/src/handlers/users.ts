import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersUserIdHandler,
  patchUsersUserIdHandler,
  getUsersUserIdAlbumsHandler,
  postUsersUserIdAlbumsHandler,
  getUsersUserIdAlbumsAlbumIdHandler,
  deleteUsersUserIdAlbumsAlbumIdHandler,
  patchUsersUserIdAlbumsAlbumIdHandler,
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler,
  postUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler,
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler,
  deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler,
  patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler,
  getUsersUserIdAlbumsAlbumIdLogosHandler,
  postUsersUserIdAlbumsAlbumIdLogosHandler,
  getUsersUserIdAlbumsAlbumIdLogosLogoIdHandler,
  deleteUsersUserIdAlbumsAlbumIdLogosLogoIdHandler,
  patchUsersUserIdAlbumsAlbumIdLogosLogoIdHandler,
  getUsersUserIdAlbumsAlbumIdVideosHandler,
  putUsersUserIdAlbumsAlbumIdVideosHandler,
  getUsersUserIdAlbumsAlbumIdVideosVideoIdHandler,
  putUsersUserIdAlbumsAlbumIdVideosVideoIdHandler,
  deleteUsersUserIdAlbumsAlbumIdVideosVideoIdHandler,
  postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler,
  getUsersUserIdAppearancesHandler,
  getUsersUserIdCategoriesHandler,
  getUsersUserIdCategoriesCategoryHandler,
  putUsersUserIdCategoriesCategoryHandler,
  deleteUsersUserIdCategoriesCategoryHandler,
  getUsersUserIdChannelsHandler,
  getUsersUserIdChannelsChannelIdHandler,
  putUsersUserIdChannelsChannelIdHandler,
  deleteUsersUserIdChannelsChannelIdHandler,
  getUsersUserIdCustomlogosHandler,
  postUsersUserIdCustomlogosHandler,
  getUsersUserIdCustomlogosLogoIdHandler,
  getUsersUserIdFeedHandler,
  getUsersUserIdFollowersHandler,
  getUsersUserIdFollowingHandler,
  postUsersUserIdFollowingHandler,
  getUsersUserIdFollowingFollowUserIdHandler,
  putUsersUserIdFollowingFollowUserIdHandler,
  deleteUsersUserIdFollowingFollowUserIdHandler,
  getUsersUserIdGroupsHandler,
  getUsersUserIdGroupsGroupIdHandler,
  putUsersUserIdGroupsGroupIdHandler,
  deleteUsersUserIdGroupsGroupIdHandler,
  getUsersUserIdLikesHandler,
  getUsersUserIdLikesVideoIdHandler,
  putUsersUserIdLikesVideoIdHandler,
  deleteUsersUserIdLikesVideoIdHandler,
  getUsersUserIdOndemandPagesHandler,
  postUsersUserIdOndemandPagesHandler,
  getUsersUserIdOndemandPurchasesHandler,
  getUsersUserIdPicturesHandler,
  postUsersUserIdPicturesHandler,
  getUsersUserIdPicturesPortraitsetIdHandler,
  deleteUsersUserIdPicturesPortraitsetIdHandler,
  patchUsersUserIdPicturesPortraitsetIdHandler,
  getUsersUserIdPortfoliosHandler,
  getUsersUserIdPortfoliosPortfolioIdHandler,
  getUsersUserIdPortfoliosPortfolioIdVideosHandler,
  getUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler,
  putUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler,
  deleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler,
  getUsersUserIdPresetsHandler,
  getUsersUserIdPresetsPresetIdHandler,
  patchUsersUserIdPresetsPresetIdHandler,
  getUsersUserIdPresetsPresetIdVideosHandler,
  getUsersUserIdProjectsHandler,
  postUsersUserIdProjectsHandler,
  getUsersUserIdProjectsProjectIdHandler,
  deleteUsersUserIdProjectsProjectIdHandler,
  patchUsersUserIdProjectsProjectIdHandler,
  getUsersUserIdProjectsProjectIdVideosHandler,
  putUsersUserIdProjectsProjectIdVideosHandler,
  deleteUsersUserIdProjectsProjectIdVideosHandler,
  putUsersUserIdProjectsProjectIdVideosVideoIdHandler,
  deleteUsersUserIdProjectsProjectIdVideosVideoIdHandler,
  getUsersUserIdUploadsUploadIdHandler,
  deleteUsersUserIdUploadsUploadIdHandler,
  getUsersUserIdVideosHandler,
  postUsersUserIdVideosHandler,
  getUsersUserIdVideosVideoIdHandler,
  getUsersUserIdWatchlaterHandler,
  getUsersUserIdWatchlaterVideoIdHandler,
  putUsersUserIdWatchlaterVideoIdHandler,
  deleteUsersUserIdWatchlaterVideoIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id',
    patchUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/albums',
    getUsersUserIdAlbumsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/albums',
    postUsersUserIdAlbumsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/albums/:album_id',
    getUsersUserIdAlbumsAlbumIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/albums/:album_id',
    deleteUsersUserIdAlbumsAlbumIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/albums/:album_id',
    patchUsersUserIdAlbumsAlbumIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/albums/:album_id/custom_thumbnails',
    getUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/albums/:album_id/custom_thumbnails',
    postUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:user_id/albums/:album_id/logos',
    getUsersUserIdAlbumsAlbumIdLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/albums/:album_id/logos',
    postUsersUserIdAlbumsAlbumIdLogosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    getUsersUserIdAlbumsAlbumIdLogosLogoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    deleteUsersUserIdAlbumsAlbumIdLogosLogoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    patchUsersUserIdAlbumsAlbumIdLogosLogoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/albums/:album_id/videos',
    getUsersUserIdAlbumsAlbumIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/albums/:album_id/videos',
    putUsersUserIdAlbumsAlbumIdVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    getUsersUserIdAlbumsAlbumIdVideosVideoIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    putUsersUserIdAlbumsAlbumIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    deleteUsersUserIdAlbumsAlbumIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/albums/:album_id/videos/:video_id/set_album_thumbnail',
    postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:user_id/appearances',
    getUsersUserIdAppearancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/categories',
    getUsersUserIdCategoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/categories/:category',
    getUsersUserIdCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/categories/:category',
    putUsersUserIdCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/categories/:category',
    deleteUsersUserIdCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/channels',
    getUsersUserIdChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/channels/:channel_id',
    getUsersUserIdChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/channels/:channel_id',
    putUsersUserIdChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/channels/:channel_id',
    deleteUsersUserIdChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/customlogos',
    getUsersUserIdCustomlogosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/customlogos',
    postUsersUserIdCustomlogosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/customlogos/:logo_id',
    getUsersUserIdCustomlogosLogoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/feed',
    getUsersUserIdFeedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/followers',
    getUsersUserIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/following',
    getUsersUserIdFollowingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/following',
    postUsersUserIdFollowingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/following/:follow_user_id',
    getUsersUserIdFollowingFollowUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/following/:follow_user_id',
    putUsersUserIdFollowingFollowUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/following/:follow_user_id',
    deleteUsersUserIdFollowingFollowUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/groups',
    getUsersUserIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/groups/:group_id',
    getUsersUserIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/groups/:group_id',
    putUsersUserIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/groups/:group_id',
    deleteUsersUserIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/likes',
    getUsersUserIdLikesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/likes/:video_id',
    getUsersUserIdLikesVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/likes/:video_id',
    putUsersUserIdLikesVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/likes/:video_id',
    deleteUsersUserIdLikesVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/ondemand/pages',
    getUsersUserIdOndemandPagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/ondemand/pages',
    postUsersUserIdOndemandPagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/ondemand/purchases',
    getUsersUserIdOndemandPurchasesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/pictures',
    getUsersUserIdPicturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/pictures',
    postUsersUserIdPicturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/pictures/:portraitset_id',
    getUsersUserIdPicturesPortraitsetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/pictures/:portraitset_id',
    deleteUsersUserIdPicturesPortraitsetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/pictures/:portraitset_id',
    patchUsersUserIdPicturesPortraitsetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/portfolios',
    getUsersUserIdPortfoliosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id',
    getUsersUserIdPortfoliosPortfolioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id/videos',
    getUsersUserIdPortfoliosPortfolioIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    getUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    putUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    deleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/presets',
    getUsersUserIdPresetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/presets/:preset_id',
    getUsersUserIdPresetsPresetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/presets/:preset_id',
    patchUsersUserIdPresetsPresetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/presets/:preset_id/videos',
    getUsersUserIdPresetsPresetIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/projects',
    getUsersUserIdProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/projects',
    postUsersUserIdProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/projects/:project_id',
    getUsersUserIdProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/projects/:project_id',
    deleteUsersUserIdProjectsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/projects/:project_id',
    patchUsersUserIdProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/projects/:project_id/videos',
    getUsersUserIdProjectsProjectIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/projects/:project_id/videos',
    putUsersUserIdProjectsProjectIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/projects/:project_id/videos',
    deleteUsersUserIdProjectsProjectIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/projects/:project_id/videos/:video_id',
    putUsersUserIdProjectsProjectIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/projects/:project_id/videos/:video_id',
    deleteUsersUserIdProjectsProjectIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/uploads/:upload_id',
    getUsersUserIdUploadsUploadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/uploads/:upload_id',
    deleteUsersUserIdUploadsUploadIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/videos',
    getUsersUserIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/videos',
    postUsersUserIdVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/videos/:video_id',
    getUsersUserIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/watchlater',
    getUsersUserIdWatchlaterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/watchlater/:video_id',
    getUsersUserIdWatchlaterVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/watchlater/:video_id',
    putUsersUserIdWatchlaterVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/watchlater/:video_id',
    deleteUsersUserIdWatchlaterVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
