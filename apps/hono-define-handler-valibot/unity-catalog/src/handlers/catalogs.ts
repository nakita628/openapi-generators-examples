import { Hono } from 'hono'
import {
  getCatalogsHandler,
  postCatalogsHandler,
  getCatalogsNameHandler,
  deleteCatalogsNameHandler,
  patchCatalogsNameHandler,
} from '../routes'

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    getCatalogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs',
    postCatalogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:name',
    getCatalogsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/:name',
    deleteCatalogsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/catalogs/:name',
    patchCatalogsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
