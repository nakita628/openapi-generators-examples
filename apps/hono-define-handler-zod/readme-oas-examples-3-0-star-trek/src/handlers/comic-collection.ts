import { Hono } from 'hono'
import {
  getComicCollectionHandler,
  getComicCollectionSearchHandler,
  postComicCollectionSearchHandler,
} from '../routes'

export const comicCollectionHandler = new Hono()
  .get(
    '/comicCollection',
    getComicCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comicCollection/search',
    getComicCollectionSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comicCollection/search',
    postComicCollectionSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
