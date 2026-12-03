import { Hono } from 'hono'
import { getSingerInfoHandler } from '../routes'

export const singerInfoHandler = new Hono().get(
  '/singer_info',
  getSingerInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
