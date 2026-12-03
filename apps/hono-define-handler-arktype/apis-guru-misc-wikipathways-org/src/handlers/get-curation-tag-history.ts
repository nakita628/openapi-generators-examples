import { Hono } from 'hono'
import { getGetCurationTagHistoryHandler } from '../routes'

export const getCurationTagHistoryHandler = new Hono().get(
  '/getCurationTagHistory',
  getGetCurationTagHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
