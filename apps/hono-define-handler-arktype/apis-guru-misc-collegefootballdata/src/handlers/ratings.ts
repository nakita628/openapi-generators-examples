import { Hono } from 'hono'
import {
  getRatingsEloHandler,
  getRatingsSpHandler,
  getRatingsSpConferencesHandler,
  getRatingsSrsHandler,
} from '../routes'

export const ratingsHandler = new Hono()
  .get(
    '/ratings/elo',
    getRatingsEloHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ratings/sp',
    getRatingsSpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ratings/sp/conferences',
    getRatingsSpConferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ratings/srs',
    getRatingsSrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
