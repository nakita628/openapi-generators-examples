import { Hono } from 'hono'
import {
  getExportsIndexHandler,
  postExportsIndexHandler,
  getExportsIdIndexHandler,
  putExportsIdIndexHandler,
  deleteExportsIdIndexHandler,
  patchExportsIdIndexHandler,
} from '../routes'

export const exportsHandler = new Hono()
  .get(
    '/exports/',
    getExportsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/',
    postExportsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/exports/:id/',
    getExportsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/exports/:id/',
    putExportsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/exports/:id/',
    deleteExportsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/exports/:id/',
    patchExportsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
