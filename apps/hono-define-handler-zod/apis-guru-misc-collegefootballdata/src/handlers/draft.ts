import { Hono } from 'hono'
import { getDraftPicksHandler, getDraftPositionsHandler, getDraftTeamsHandler } from '../routes'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    getDraftPicksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/draft/positions',
    getDraftPositionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/draft/teams',
    getDraftTeamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
