import { Elysia, t } from 'elysia'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .get('/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.get_categoriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Categories\\Essentials'],
      summary: 'Get all categories',
      description: 'This method gets all existing categories.',
      operationId: 'get_categories',
    },
  })
  .get('/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.get_categoryParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Essentials'],
      summary: 'Get a specific category',
      description: 'This method gets a single category.',
      operationId: 'get_category',
    },
  })
  .get('/categories/:category/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.get_category_channelsParams,
    query: CategoriesModel.get_category_channelsQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Channels'],
      summary: 'Get all the channels in a category',
      description: 'This method gets all the channels that belong to a category.',
      operationId: 'get_category_channels',
    },
  })
  .get('/categories/:category/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.get_category_groupsParams,
    query: CategoriesModel.get_category_groupsQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Groups'],
      summary: 'Get all the groups in a category',
      description: 'This method gets all the groups that belong to a category.',
      operationId: 'get_category_groups',
    },
  })
  .get('/categories/:category/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.get_category_videosParams,
    query: CategoriesModel.get_category_videosQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Videos'],
      summary: 'Get all the videos in a category',
      description: 'This method gets all the videos that belong to a category.',
      operationId: 'get_category_videos',
    },
  })
  .get('/categories/:category/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.check_category_for_videoParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories\\Videos'],
      summary: 'Check for a video in a category',
      description:
        'This method gets a single video from a category. Use it to determine whether the video belongs to the category.',
      operationId: 'check_category_for_video',
    },
  })
