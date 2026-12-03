import { Hono } from 'hono'
import {
  getFoldersHandler,
  postFoldersHandler,
  deleteFoldersHandler,
  patchFoldersHandler,
  getFoldersIdHandler,
  deleteFoldersIdHandler,
  patchFoldersIdHandler,
} from '../routes'

export const foldersHandler = new Hono()
  .get(
    '/folders',
    getFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders',
    postFoldersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders',
    deleteFoldersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/folders',
    patchFoldersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:id',
    getFoldersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:id',
    deleteFoldersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/folders/:id',
    patchFoldersIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
