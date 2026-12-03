import { Hono } from 'hono'
import { getUsersHandler, getUsersUserIDHandler } from '../routes'

export const usersHandler = new Hono()
  .get(
    '/Users',
    getUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:UserID',
    getUsersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
