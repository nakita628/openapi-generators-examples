import { Hono } from 'hono'
import {
  getStopwordsHandler,
  getStopwordsSetIdHandler,
  putStopwordsSetIdHandler,
  deleteStopwordsSetIdHandler,
} from '../routes'

export const stopwordsHandler = new Hono()
  .get(
    '/stopwords',
    getStopwordsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stopwords/:setId',
    getStopwordsSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stopwords/:setId',
    putStopwordsSetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stopwords/:setId',
    deleteStopwordsSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
