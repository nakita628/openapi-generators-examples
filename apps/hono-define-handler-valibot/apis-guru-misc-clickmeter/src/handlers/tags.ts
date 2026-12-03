import { Hono } from 'hono'
import {
  getTagsHandler,
  postTagsHandler,
  getTagsCountHandler,
  getTagsTagIdHandler,
  deleteTagsTagIdHandler,
  getTagsTagIdDatapointsHandler,
  deleteTagsTagIdDatapointsHandler,
  getTagsTagIdDatapointsCountHandler,
  putTagsTagIdDatapointsPatchHandler,
  getTagsTagIdGroupsHandler,
  deleteTagsTagIdGroupsHandler,
  getTagsTagIdGroupsCountHandler,
  putTagsTagIdGroupsPatchHandler,
  putTagsTagIdNameHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/count',
    getTagsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tagId',
    getTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tagId',
    deleteTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tagId/datapoints',
    getTagsTagIdDatapointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tagId/datapoints',
    deleteTagsTagIdDatapointsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tagId/datapoints/count',
    getTagsTagIdDatapointsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/:tagId/datapoints/patch',
    putTagsTagIdDatapointsPatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tagId/groups',
    getTagsTagIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tagId/groups',
    deleteTagsTagIdGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tagId/groups/count',
    getTagsTagIdGroupsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/:tagId/groups/patch',
    putTagsTagIdGroupsPatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/:tagId/name',
    putTagsTagIdNameHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
