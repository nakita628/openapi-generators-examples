import { Hono } from 'hono'
import { postUserHerokuKeyHandler } from '../routes'

export const userHandler = new Hono().post(
  '/user/heroku-key',
  postUserHerokuKeyHandler(async (c) => { throw new Error('Not implemented') }),
)
