import { Hono } from 'hono'
import {
  getLibrariesHandler,
  postLibrariesHandler,
  getLibrariesIdHandler,
  putLibrariesIdHandler,
  deleteLibrariesIdHandler,
  postLibrariesIdScanHandler,
  getLibrariesIdStatisticsHandler,
  postLibrariesIdValidateHandler,
} from '../routes'

export const librariesHandler = new Hono()
  .get(
    '/libraries',
    getLibrariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/libraries',
    postLibrariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/libraries/:id',
    getLibrariesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/libraries/:id',
    putLibrariesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/libraries/:id',
    deleteLibrariesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/libraries/:id/scan',
    postLibrariesIdScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/libraries/:id/statistics',
    getLibrariesIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/libraries/:id/validate',
    postLibrariesIdValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
