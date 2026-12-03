import { Hono } from 'hono'
import {
  getFoldersHandler,
  postFoldersHandler,
  getFoldersIdHandler,
  putFoldersIdHandler,
  deleteFoldersIdHandler,
} from '../routes'

export const foldersHandler = new Hono()
  .get(
    '/folders',
    getFoldersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders',
    postFoldersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:id',
    getFoldersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:id',
    putFoldersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:id',
    deleteFoldersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
