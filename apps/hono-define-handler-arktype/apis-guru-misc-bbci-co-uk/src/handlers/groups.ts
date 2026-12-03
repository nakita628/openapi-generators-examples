import { Hono } from 'hono'
import { getGroupsPopularEpisodesHandler, getGroupsPidEpisodesHandler } from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups/popular/episodes',
    getGroupsPopularEpisodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:pid/episodes',
    getGroupsPidEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
