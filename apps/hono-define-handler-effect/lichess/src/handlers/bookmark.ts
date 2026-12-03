import { Hono } from 'hono'
import { postBookmarkGameIdHandler } from '../routes'

export const bookmarkHandler = new Hono().post(
  '/bookmark/:gameId',
  postBookmarkGameIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
