import { Hono } from 'hono'
import {
  getOndemandGenresHandler,
  getOndemandGenresGenreIdHandler,
  getOndemandGenresGenreIdPagesHandler,
  getOndemandGenresGenreIdPagesOndemandIdHandler,
  getOndemandPagesOndemandIdHandler,
  deleteOndemandPagesOndemandIdHandler,
  patchOndemandPagesOndemandIdHandler,
  getOndemandPagesOndemandIdBackgroundsHandler,
  postOndemandPagesOndemandIdBackgroundsHandler,
  getOndemandPagesOndemandIdBackgroundsBackgroundIdHandler,
  deleteOndemandPagesOndemandIdBackgroundsBackgroundIdHandler,
  patchOndemandPagesOndemandIdBackgroundsBackgroundIdHandler,
  getOndemandPagesOndemandIdGenresHandler,
  getOndemandPagesOndemandIdGenresGenreIdHandler,
  putOndemandPagesOndemandIdGenresGenreIdHandler,
  deleteOndemandPagesOndemandIdGenresGenreIdHandler,
  getOndemandPagesOndemandIdLikesHandler,
  getOndemandPagesOndemandIdPicturesHandler,
  postOndemandPagesOndemandIdPicturesHandler,
  getOndemandPagesOndemandIdPicturesPosterIdHandler,
  patchOndemandPagesOndemandIdPicturesPosterIdHandler,
  getOndemandPagesOndemandIdPromotionsHandler,
  postOndemandPagesOndemandIdPromotionsHandler,
  getOndemandPagesOndemandIdPromotionsPromotionIdHandler,
  deleteOndemandPagesOndemandIdPromotionsPromotionIdHandler,
  getOndemandPagesOndemandIdPromotionsPromotionIdCodesHandler,
  getOndemandPagesOndemandIdRegionsHandler,
  putOndemandPagesOndemandIdRegionsHandler,
  deleteOndemandPagesOndemandIdRegionsHandler,
  getOndemandPagesOndemandIdRegionsCountryHandler,
  putOndemandPagesOndemandIdRegionsCountryHandler,
  deleteOndemandPagesOndemandIdRegionsCountryHandler,
  getOndemandPagesOndemandIdSeasonsHandler,
  getOndemandPagesOndemandIdSeasonsSeasonIdHandler,
  getOndemandPagesOndemandIdSeasonsSeasonIdVideosHandler,
  getOndemandPagesOndemandIdVideosHandler,
  getOndemandPagesOndemandIdVideosVideoIdHandler,
  putOndemandPagesOndemandIdVideosVideoIdHandler,
  deleteOndemandPagesOndemandIdVideosVideoIdHandler,
  getOndemandRegionsHandler,
  getOndemandRegionsCountryHandler,
} from '../routes'

export const ondemandHandler = new Hono()
  .get(
    '/ondemand/genres',
    getOndemandGenresHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/genres/:genre_id',
    getOndemandGenresGenreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/genres/:genre_id/pages',
    getOndemandGenresGenreIdPagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/genres/:genre_id/pages/:ondemand_id',
    getOndemandGenresGenreIdPagesOndemandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id',
    getOndemandPagesOndemandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ondemand/pages/:ondemand_id',
    deleteOndemandPagesOndemandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ondemand/pages/:ondemand_id',
    patchOndemandPagesOndemandIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds',
    getOndemandPagesOndemandIdBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ondemand/pages/:ondemand_id/backgrounds',
    postOndemandPagesOndemandIdBackgroundsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    getOndemandPagesOndemandIdBackgroundsBackgroundIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    deleteOndemandPagesOndemandIdBackgroundsBackgroundIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    patchOndemandPagesOndemandIdBackgroundsBackgroundIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/genres',
    getOndemandPagesOndemandIdGenresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    getOndemandPagesOndemandIdGenresGenreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    putOndemandPagesOndemandIdGenresGenreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    deleteOndemandPagesOndemandIdGenresGenreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/likes',
    getOndemandPagesOndemandIdLikesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures',
    getOndemandPagesOndemandIdPicturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ondemand/pages/:ondemand_id/pictures',
    postOndemandPagesOndemandIdPicturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    getOndemandPagesOndemandIdPicturesPosterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    patchOndemandPagesOndemandIdPicturesPosterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions',
    getOndemandPagesOndemandIdPromotionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ondemand/pages/:ondemand_id/promotions',
    postOndemandPagesOndemandIdPromotionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id',
    getOndemandPagesOndemandIdPromotionsPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id',
    deleteOndemandPagesOndemandIdPromotionsPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id/codes',
    getOndemandPagesOndemandIdPromotionsPromotionIdCodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions',
    getOndemandPagesOndemandIdRegionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ondemand/pages/:ondemand_id/regions',
    putOndemandPagesOndemandIdRegionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ondemand/pages/:ondemand_id/regions',
    deleteOndemandPagesOndemandIdRegionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions/:country',
    getOndemandPagesOndemandIdRegionsCountryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ondemand/pages/:ondemand_id/regions/:country',
    putOndemandPagesOndemandIdRegionsCountryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ondemand/pages/:ondemand_id/regions/:country',
    deleteOndemandPagesOndemandIdRegionsCountryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons',
    getOndemandPagesOndemandIdSeasonsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id',
    getOndemandPagesOndemandIdSeasonsSeasonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id/videos',
    getOndemandPagesOndemandIdSeasonsSeasonIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/videos',
    getOndemandPagesOndemandIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    getOndemandPagesOndemandIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    putOndemandPagesOndemandIdVideosVideoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    deleteOndemandPagesOndemandIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/regions',
    getOndemandRegionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ondemand/regions/:country',
    getOndemandRegionsCountryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
