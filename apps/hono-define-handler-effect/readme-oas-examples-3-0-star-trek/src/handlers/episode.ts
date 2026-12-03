import { Hono } from 'hono'
import { getEpisodeHandler, getEpisodeSearchHandler, postEpisodeSearchHandler } from '../routes'

export const episodeHandler = new Hono()
  .get(
    '/episode',
    getEpisodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episode/search',
    getEpisodeSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/episode/search',
    postEpisodeSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
