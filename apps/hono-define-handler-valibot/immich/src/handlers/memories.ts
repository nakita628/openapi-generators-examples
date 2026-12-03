import { Hono } from 'hono'
import {
  getMemoriesHandler,
  postMemoriesHandler,
  getMemoriesStatisticsHandler,
  getMemoriesIdHandler,
  putMemoriesIdHandler,
  deleteMemoriesIdHandler,
  putMemoriesIdAssetsHandler,
  deleteMemoriesIdAssetsHandler,
} from '../routes'

export const memoriesHandler = new Hono()
  .get(
    '/memories',
    getMemoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/memories',
    postMemoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/memories/statistics',
    getMemoriesStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/memories/:id',
    getMemoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/memories/:id',
    putMemoriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/memories/:id',
    deleteMemoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/memories/:id/assets',
    putMemoriesIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/memories/:id/assets',
    deleteMemoriesIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
