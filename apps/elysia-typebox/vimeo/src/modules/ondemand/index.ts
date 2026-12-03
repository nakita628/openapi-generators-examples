import { Elysia, t } from 'elysia'
import { LegacyErrorSchema } from '../../components/schemas'
import { OndemandModel } from './model'

export const ondemand = new Elysia()
  .model({ LegacyError: LegacyErrorSchema })
  .get('/ondemand/genres', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Get all On Demand genres',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genres',
    },
  })
  .get('/ondemand/genres/:genre_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_genreParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Get a specific On Demand genre',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genre',
    },
  })
  .get('/ondemand/genres/:genre_id/pages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_genre_vodsParams,
    query: OndemandModel.get_genre_vodsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Get all the On Demand pages in a genre',
      description: 'This method returns all the On Demand pages that are in a specific genre.',
      operationId: 'get_genre_vods',
    },
  })
  .get('/ondemand/genres/:genre_id/pages/:ondemand_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_genre_vodParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Get a specific On Demand page in a genre',
      description: 'Check whether a genre contains an On Demand page.',
      operationId: 'get_genre_vod',
    },
  })
  .get('/ondemand/pages/:ondemand_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vodParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Essentials'],
      summary: 'Get a specific On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod',
    },
  })
  .delete('/ondemand/pages/:ondemand_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.delete_vod_draftParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Essentials'],
      summary: 'Delete a draft of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_draft',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .patch('/ondemand/pages/:ondemand_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.edit_vodParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Essentials'],
      summary: 'Edit an On Demand page',
      description: 'Enable preorders or publish the page.',
      operationId: 'edit_vod',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/backgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_backgroundsParams,
    query: OndemandModel.get_vod_backgroundsQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Backgrounds'],
      summary: 'Get all the backgrounds of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_backgrounds',
    },
  })
  .post('/ondemand/pages/:ondemand_id/backgrounds', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.create_vod_backgroundParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Backgrounds'],
      summary: 'Add a background to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'create_vod_background',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/backgrounds/:background_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_backgroundParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Backgrounds'],
      summary: 'Get a specific background of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_background',
    },
  })
  .delete('/ondemand/pages/:ondemand_id/backgrounds/:background_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.delete_vod_backgroundParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Backgrounds'],
      summary: 'Remove a background from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_background',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .patch('/ondemand/pages/:ondemand_id/backgrounds/:background_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.edit_vod_backgroundParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Backgrounds'],
      summary: 'Edit a background of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'edit_vod_background',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/genres', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_genres_by_ondemand_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Get all the genres of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genres_by_ondemand_id',
    },
  })
  .get('/ondemand/pages/:ondemand_id/genres/:genre_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_genre_by_ondemand_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Check whether an On Demand page belongs to a genre',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genre_by_ondemand_id',
    },
  })
  .put('/ondemand/pages/:ondemand_id/genres/:genre_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.add_vod_genreParams,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Add a genre to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_vod_genre',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/ondemand/pages/:ondemand_id/genres/:genre_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.delete_vod_genreParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Genres'],
      summary: 'Remove a genre from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_genre',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/likes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_likesParams,
    query: OndemandModel.get_vod_likesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video on an On Demand page',
      description:
        'This method gets all the users who have liked a particular video on an On Demand page.',
      operationId: 'get_vod_likes',
    },
  })
  .get('/ondemand/pages/:ondemand_id/pictures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_postersParams,
    query: OndemandModel.get_vod_postersQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Posters'],
      summary: 'Get all the posters of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_posters',
    },
  })
  .post('/ondemand/pages/:ondemand_id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.add_vod_posterParams,
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['On Demand\\Posters'],
      summary: 'Add a poster to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_vod_poster',
      security: [{ oauth2: ['upload'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/pictures/:poster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_posterParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Posters'],
      summary: 'Get a specific poster of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_poster',
    },
  })
  .patch('/ondemand/pages/:ondemand_id/pictures/:poster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.edit_vod_posterParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Posters'],
      summary: 'Edit a poster of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'edit_vod_poster',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/promotions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_promotionsParams,
    query: OndemandModel.get_vod_promotionsQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Promotions'],
      summary: 'Get all the promotions on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_promotions',
      security: [{ oauth2: ['promo_codes'] }],
    },
  })
  .post('/ondemand/pages/:ondemand_id/promotions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.create_vod_promotionParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Promotions'],
      summary: 'Add a promotion to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'create_vod_promotion',
      security: [{ oauth2: ['promo_codes', 'create'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/promotions/:promotion_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_promotionParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Promotions'],
      summary: 'Get a specific promotion on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_promotion',
      security: [{ oauth2: ['promo_codes'] }],
    },
  })
  .delete('/ondemand/pages/:ondemand_id/promotions/:promotion_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.delete_vod_promotionParams,
    response: { 204: t.Void(), 403: 'LegacyError', 404: 'LegacyError' },
    detail: {
      tags: ['On Demand\\Promotions'],
      summary: 'Remove a promotion from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_promotion',
      security: [{ oauth2: ['promo_codes', 'delete'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/promotions/:promotion_id/codes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_promotion_codesParams,
    query: OndemandModel.get_vod_promotion_codesQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Promotions'],
      summary: 'Get all the codes of a promotion on an On Demand page',
      description: 'This method returns all the codes of a promotion on an On Demand page.',
      operationId: 'get_vod_promotion_codes',
      security: [{ oauth2: ['promo_codes'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/regions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_regionsParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Get all the regions of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_regions',
    },
  })
  .put('/ondemand/pages/:ondemand_id/regions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.set_vod_regionsParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Add a list of regions to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'set_vod_regions',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/ondemand/pages/:ondemand_id/regions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.delete_vod_regionsParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Remove a list of regions from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_regions',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/regions/:country', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_regionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Get a specific region of an On Demand page',
      description: 'Checks whether an On Demand page belongs to a region.',
      operationId: 'get_vod_region',
    },
  })
  .put('/ondemand/pages/:ondemand_id/regions/:country', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.add_vod_regionParams,
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Add a specific region to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_vod_region',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/ondemand/pages/:ondemand_id/regions/:country', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.delete_vod_regionParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Remove a specific region from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_region',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/ondemand/pages/:ondemand_id/seasons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_seasonsParams,
    query: OndemandModel.get_vod_seasonsQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Seasons'],
      summary: 'Get all the seasons on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_seasons',
    },
  })
  .get('/ondemand/pages/:ondemand_id/seasons/:season_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_seasonParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Seasons'],
      summary: 'Get a specific season on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_season',
    },
  })
  .get('/ondemand/pages/:ondemand_id/seasons/:season_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_season_videosParams,
    query: OndemandModel.get_vod_season_videosQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Seasons'],
      summary: 'Get all the videos in a season on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_season_videos',
    },
  })
  .get('/ondemand/pages/:ondemand_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_videosParams,
    query: OndemandModel.get_vod_videosQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Videos'],
      summary: 'Get all the videos on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_videos',
    },
  })
  .get('/ondemand/pages/:ondemand_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_vod_videoParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Videos'],
      summary: 'Get a specific video on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_video',
    },
  })
  .put('/ondemand/pages/:ondemand_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.add_video_to_vodParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['On Demand\\Videos'],
      summary: 'Add a video to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_video_to_vod',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/ondemand/pages/:ondemand_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.delete_video_from_vodParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['On Demand\\Videos'],
      summary: 'Remove a video from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_video_from_vod',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .get('/ondemand/regions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Get all the On Demand regions',
      description: 'Information about this method appears below.',
      operationId: 'get_regions',
    },
  })
  .get('/ondemand/regions/:country', ({ params }) => { throw new Error('Not implemented') }, {
    params: OndemandModel.get_regionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['On Demand\\Regions'],
      summary: 'Get a specific On Demand region',
      description: 'Information about this method appears below.',
      operationId: 'get_region',
    },
  })
