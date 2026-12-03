import { Hono } from 'hono'
import { getProgrammesPidHandler, getProgrammesPidEpisodesHandler } from '../routes'

export const programmesHandler = new Hono()
  .get(
    '/programmes/:pid',
    getProgrammesPidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/programmes/:pid/episodes',
    getProgrammesPidEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
