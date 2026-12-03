import { Hono } from 'hono'
import { getGameExportGameIdHandler } from '../routes'

export const gameHandler = new Hono().get(
  '/game/export/:gameId',
  getGameExportGameIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
