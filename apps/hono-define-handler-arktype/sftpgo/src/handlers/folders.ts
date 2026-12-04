import { Hono } from 'hono'
import {
  getFoldersHandler,
  postFoldersHandler,
  getFoldersNameHandler,
  putFoldersNameHandler,
  deleteFoldersNameHandler,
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
  .get(
    '/folders/:name',
    getFoldersNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:name',
    putFoldersNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:name',
    deleteFoldersNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
