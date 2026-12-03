import { Hono } from 'hono'
import {
  getSearchBoardsHandler,
  getSearchPartnerPinsHandler,
  getSearchPinsHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/boards',
    getSearchBoardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/partner/pins',
    getSearchPartnerPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/pins',
    getSearchPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
