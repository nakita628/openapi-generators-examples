import { Hono } from 'hono'
import {
  getTeamsPageNumHandler,
  getTeamsPageNumKeysHandler,
  getTeamsPageNumSimpleHandler,
  getTeamsYearPageNumHandler,
  getTeamsYearPageNumKeysHandler,
  getTeamsYearPageNumSimpleHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams/:page_num',
    getTeamsPageNumHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:page_num/keys',
    getTeamsPageNumKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:page_num/simple',
    getTeamsPageNumSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:year/:page_num',
    getTeamsYearPageNumHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:year/:page_num/keys',
    getTeamsYearPageNumKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:year/:page_num/simple',
    getTeamsYearPageNumSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
