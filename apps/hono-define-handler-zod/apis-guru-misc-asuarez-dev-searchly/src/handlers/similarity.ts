import { Hono } from 'hono'
import { postSimilarityByContentHandler, getSimilarityBySongHandler } from '../routes'

export const similarityHandler = new Hono()
  .post(
    '/similarity/by_content',
    postSimilarityByContentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/similarity/by_song',
    getSimilarityBySongHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
