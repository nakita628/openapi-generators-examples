import { Hono } from 'hono'
import { getMastersHandler, getMastersPgnGameIdHandler } from '../routes'

export const mastersHandler = new Hono()
  .get(
    '/masters',
    getMastersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masters/pgn/:gameId',
    getMastersPgnGameIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
