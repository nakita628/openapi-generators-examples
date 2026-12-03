import { Hono } from 'hono'
import { postGetClubHandler } from '../routes'

export const getClubHandler = new Hono().post(
  '/get_club',
  postGetClubHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
