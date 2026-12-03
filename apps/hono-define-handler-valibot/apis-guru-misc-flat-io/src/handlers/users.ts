import { Hono } from 'hono'
import { getUsersUserHandler, getUsersUserLikesHandler, getUsersUserScoresHandler } from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/:user',
    getUsersUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user/likes',
    getUsersUserLikesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user/scores',
    getUsersUserScoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
