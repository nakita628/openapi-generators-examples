import { Hono } from 'hono'
import {
  getVersionsHandler,
  postVersionsHandler,
  deleteVersionsHandler,
  patchVersionsHandler,
  getVersionsIdHandler,
  deleteVersionsIdHandler,
  patchVersionsIdHandler,
  postVersionsIdSaveHandler,
  getVersionsIdCompareHandler,
  postVersionsIdPromoteHandler,
} from '../routes'

export const versionsHandler = new Hono()
  .get(
    '/versions',
    getVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/versions',
    postVersionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/versions',
    deleteVersionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/versions',
    patchVersionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/versions/:id',
    getVersionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/versions/:id',
    deleteVersionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/versions/:id',
    patchVersionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/versions/:id/save',
    postVersionsIdSaveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/versions/:id/compare',
    getVersionsIdCompareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/versions/:id/promote',
    postVersionsIdPromoteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
