import { Hono } from 'hono'
import { postSearchClubsHandler } from '../routes'

export const searchClubsHandler = new Hono().post(
  '/search_clubs',
  postSearchClubsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
