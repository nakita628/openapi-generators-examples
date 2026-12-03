import { Hono } from 'hono'
import {
  getEpisodesHandler,
  getEpisodesIdHandler,
  getEpisodesIdNextSiblingHandler,
  getEpisodesIdPreviousSiblingHandler,
} from '../routes'

export const episodesHandler = new Hono()
  .get(
    '/episodes',
    getEpisodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:id',
    getEpisodesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:id/next_sibling',
    getEpisodesIdNextSiblingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:id/previous_sibling',
    getEpisodesIdPreviousSiblingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
