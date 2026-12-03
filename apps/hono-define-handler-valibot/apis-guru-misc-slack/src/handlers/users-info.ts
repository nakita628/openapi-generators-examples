import { Hono } from 'hono'
import { getUsersInfoHandler } from '../routes'

export const usersInfoHandler = new Hono().get(
  '/users.info',
  getUsersInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
