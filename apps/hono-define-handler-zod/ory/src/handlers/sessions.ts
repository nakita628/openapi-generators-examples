import { Hono } from 'hono'
import {
  getSessionsHandler,
  deleteSessionsHandler,
  getSessionsTokenExchangeHandler,
  getSessionsWhoamiHandler,
  deleteSessionsIdHandler,
} from '../routes'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    getSessionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sessions',
    deleteSessionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sessions/token-exchange',
    getSessionsTokenExchangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sessions/whoami',
    getSessionsWhoamiHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sessions/:id',
    deleteSessionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
